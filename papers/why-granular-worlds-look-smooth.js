(function () {
  "use strict";
  var fig = document.getElementById("avg-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inN = document.getElementById("avg-n");

  // Deterministic unit-variance pseudo-random noise table for 80 x-points
  var PTS = 80;
  var NOISE = [];
  var seed = 424242;
  function rand() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  }
  for (var i = 0; i <= PTS; i++) {
    // Box-Muller Gaussian sample
    var u1 = Math.max(1e-6, rand()), u2 = rand();
    NOISE.push(Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2));
  }

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    // Map slider 0..40 to N = 10^(val/10) from 1 to 10,000
    var logN = +inN.value / 10;
    var N = Math.round(Math.pow(10, logN));
    var relNoise = 1 / Math.sqrt(N); // 1.0 down to 0.01
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var split = Math.round(W * 0.58);
    var T = 26, B = H - 24;

    // --- LEFT: Underlying smooth wave + noisy N-averaged discrete signal ---
    var L1 = compact ? 12 : 18, R1 = split - (compact ? 10 : 16);
    var midY = (T + B) / 2;
    var ampY = (B - T) * 0.28;
    function X1(idx) { return L1 + (R1 - L1) * (idx / PTS); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Signal averaged over N = " + N.toLocaleString("en-US"), L1, 5);

    ctx.strokeStyle = col; ctx.globalAlpha = 0.2; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, midY); ctx.lineTo(R1, midY); ctx.stroke();

    // True underlying curve (dashed green)
    ctx.strokeStyle = okCol; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    for (var j = 0; j <= PTS; j++) {
      var yTrue = midY - Math.sin((j / PTS) * 2 * Math.PI) * ampY;
      if (j === 0) ctx.moveTo(X1(j), yTrue); else ctx.lineTo(X1(j), yTrue);
    }
    ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Observed N-averaged curve (blue)
    ctx.save();
    ctx.beginPath(); ctx.rect(L1, T, R1 - L1, B - T); ctx.clip();
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var k = 0; k <= PTS; k++) {
      var sig = Math.sin((k / PTS) * 2 * Math.PI);
      var obs = sig + NOISE[k] * 0.65 * relNoise;
      var yObs = midY - obs * ampY;
      if (k === 0) ctx.moveTo(X1(k), yObs); else ctx.lineTo(X1(k), yObs);
    }
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(N >= 1000 ? "indistinguishable from smooth" : "discrete grain visible", (L1 + R1) / 2, B + 6);
    ctx.globalAlpha = 1;

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: Relative noise 1/sqrt(N) on log-N axis ---
    var L2 = split + (compact ? 26 : 34), R2 = W - 12;
    function X2(ln) { return L2 + (R2 - L2) * (ln / 4); }
    function Y2(r) { return B - (B - T) * r; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Relative noise 1/√N", L2, 5);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, T); ctx.lineTo(L2, B); ctx.lineTo(R2, B); ctx.stroke();

    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var m = 0; m <= 80; m++) {
      var ln = (m / 80) * 4;
      var rVal = Math.pow(10, -ln / 2);
      if (m === 0) ctx.moveTo(X2(ln), Y2(rVal)); else ctx.lineTo(X2(ln), Y2(rVal));
    }
    ctx.stroke();

    ctx.fillStyle = warnCol;
    ctx.beginPath(); ctx.arc(X2(logN), Y2(relNoise), 4.5, 0, 2 * Math.PI); ctx.fill();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("100%", L2 - 5, T); ctx.fillText("0%", L2 - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("1", L2, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("10,000", R2, B + 6);
    ctx.globalAlpha = 1;

    out.textContent = "N = " + N.toLocaleString("en-US") + " samples · relative fluctuation 1/√N = " +
      (relNoise * 100).toFixed(relNoise < 0.05 ? 2 : 1) + "%";
  }

  inN.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
