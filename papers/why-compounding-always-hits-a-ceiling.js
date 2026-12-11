(function () {
  "use strict";
  var fig = document.getElementById("comp-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inR = document.getElementById("comp-r");
  var inK = document.getElementById("comp-k");
  var inVol = document.getElementById("comp-vol");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var r = +inR.value / 100;
    var K = +inK.value;
    var x = +inVol.value / 100;
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var STEPS = 24;
    var N0 = 5;
    var expPts = [N0], logPts = [N0], volPts = [N0];
    var vVal = N0;
    for (var t = 1; t <= STEPS; t++) {
      expPts.push(N0 * Math.pow(1 + r, t));
      logPts.push(K / (1 + ((K - N0) / N0) * Math.exp(-r * t)));
      var stepRate = r + (t % 2 === 1 ? x : -x);
      vVal = Math.max(0.01, vVal * Math.max(0.05, 1 + stepRate));
      volPts.push(vVal);
    }

    var yMax = Math.max(K * 1.25, 120);
    var L = compact ? 34 : 42, R = W - 12, T = 26, B = H - 24;
    function X(t) { return L + (R - L) * (t / STEPS); }
    function Y(v) { return B - (B - T) * Math.min(1, v / yMax); }

    // Top legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = blueCol; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 14, ly); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Exponential", L + 18, ly);

    var l2 = L + (compact ? 86 : 104);
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(l2, ly); ctx.lineTo(l2 + 14, ly); ctx.stroke();
    ctx.fillText("Logistic (K)", l2 + 18, ly);

    var l3 = l2 + (compact ? 82 : 102);
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(l3, ly); ctx.lineTo(l3 + 14, ly); ctx.stroke();
    ctx.fillText("Volatile (±x)", l3 + 18, ly);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Ceiling K dashed line
    ctx.strokeStyle = okCol; ctx.globalAlpha = 0.4; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(L, Y(K)); ctx.lineTo(R, Y(K)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Clip curves to chart rect
    ctx.save();
    ctx.beginPath(); ctx.rect(L, T, R - L, B - T); ctx.clip();

    // Unconstrained exponential (dashed blue)
    ctx.strokeStyle = blueCol; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (var i = 0; i <= STEPS; i++) {
      var ey = B - (B - T) * (expPts[i] / yMax);
      if (i === 0) ctx.moveTo(X(i), ey); else ctx.lineTo(X(i), ey);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Logistic curve (solid green)
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var j = 0; j <= STEPS; j++) {
      if (j === 0) ctx.moveTo(X(j), Y(logPts[j])); else ctx.lineTo(X(j), Y(logPts[j]));
    }
    ctx.stroke();

    // Volatile compounding (solid orange)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var k = 0; k <= STEPS; k++) {
      var vy = B - (B - T) * (volPts[k] / yMax);
      if (k === 0) ctx.moveTo(X(k), vy); else ctx.lineTo(X(k), vy);
    }
    ctx.stroke();
    ctx.restore();

    // Axis ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("0", L - 5, B);
    ctx.fillText("K=" + K, L - 5, Y(K));
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("t=0", L, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("t=" + STEPS, R, B + 6);
    ctx.globalAlpha = 1;

    var gmRate = Math.sqrt(Math.max(0.01, (1 + r + x) * Math.max(0.05, 1 + r - x))) - 1;
    out.textContent = "after " + STEPS + " steps from 5: exponential = " + Math.round(expPts[STEPS]).toLocaleString("en-US") +
      " · logistic = " + logPts[STEPS].toFixed(1) + " (ceiling " + K + ") · volatile = " +
      volPts[STEPS].toFixed(1) + " (effective rate " + (gmRate * 100).toFixed(1) + "% vs " + Math.round(r * 100) + "% average)";
  }

  inR.addEventListener("input", draw);
  inK.addEventListener("input", draw);
  inVol.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
