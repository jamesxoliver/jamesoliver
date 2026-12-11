(function () {
  "use strict";
  var fig = document.getElementById("falsify-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inConf = document.getElementById("fal-conf");
  var inMiss = document.getElementById("fal-miss");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var nConf = +inConf.value;
    var nMiss = +inMiss.value;
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var LR_CONF = 1.10;
    var LR_MISS = 1 / 12;

    // Build step-by-step Bayesian posterior sequence: nConf confirmations, then nMiss misses
    var pts = [0.5];
    var odds = 1.0;
    for (var i = 0; i < nConf; i++) {
      odds *= LR_CONF;
      pts.push(odds / (1 + odds));
    }
    var peakIdx = pts.length - 1;
    for (var j = 0; j < nMiss; j++) {
      odds *= LR_MISS;
      pts.push(odds / (1 + odds));
    }

    var totalSteps = Math.max(10, pts.length - 1);
    var L = compact ? 36 : 44, R = W - 14, T = 26, B = H - 24;
    function X(k) { return L + (R - L) * (k / totalSteps); }
    function Y(p) { return B - (B - T) * p; }

    // Legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 14, ly); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Routine confirmations", L + 18, ly);

    var l2 = L + (compact ? 142 : 168);
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(l2, ly); ctx.lineTo(l2 + 14, ly); ctx.stroke();
    ctx.fillText("Sharp counterexample", l2 + 18, ly);

    // Axes and 50% prior line
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(L, Y(0.5)); ctx.lineTo(R, Y(0.5)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Draw confirmations segment (green)
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var k1 = 0; k1 <= peakIdx; k1++) {
      if (k1 === 0) ctx.moveTo(X(k1), Y(pts[k1])); else ctx.lineTo(X(k1), Y(pts[k1]));
    }
    ctx.stroke();

    // Draw counterexamples segment (orange)
    if (nMiss > 0) {
      ctx.strokeStyle = warnCol; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (var k2 = peakIdx; k2 < pts.length; k2++) {
        if (k2 === peakIdx) ctx.moveTo(X(k2), Y(pts[k2])); else ctx.lineTo(X(k2), Y(pts[k2]));
      }
      ctx.stroke();
    }

    // End dot
    var lastP = pts[pts.length - 1];
    var endCol = nMiss > 0 ? warnCol : okCol;
    ctx.fillStyle = endCol;
    ctx.beginPath(); ctx.arc(X(pts.length - 1), Y(lastP), 4.5, 0, 2 * Math.PI); ctx.fill();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("100%", L - 5, T);
    ctx.fillText("50%", L - 5, Y(0.5));
    ctx.fillText("0%", L - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Start", L, B + 6);
    ctx.textAlign = "right";
    ctx.fillText((pts.length - 1) + " observations", R, B + 6);
    ctx.globalAlpha = 1;

    var peakP = pts[peakIdx];
    out.textContent = "after " + nConf + " confirmations: " + (peakP * 100).toFixed(1) + "%" +
      (nMiss > 0
        ? " · then " + nMiss + (nMiss === 1 ? " failed prediction" : " failed predictions") + " drops belief to " + (lastP * 100).toFixed(1) + "%"
        : " · add 1 failed prediction to see the drop");
  }

  inConf.addEventListener("input", draw);
  inMiss.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
