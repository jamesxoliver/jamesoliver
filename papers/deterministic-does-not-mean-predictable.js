(function () {
  "use strict";
  var fig = document.getElementById("chaos-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inPrec = document.getElementById("chaos-prec");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var digits = +inPrec.value; // 1..8
    var eps = Math.pow(10, -digits);
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var okCol = dark ? "#67c287" : "#1f7a44";

    var R_MAP = 3.95;
    var STEPS = 42;
    var a = [0.371], bArr = [0.371 + eps];
    var divergeAt = null;
    for (var t = 0; t < STEPS; t++) {
      var na = R_MAP * a[t] * (1 - a[t]);
      var nb = R_MAP * bArr[t] * (1 - bArr[t]);
      a.push(na);
      bArr.push(nb);
      if (divergeAt === null && Math.abs(na - nb) > 0.1) divergeAt = t + 1;
    }

    var L = compact ? 30 : 38, R = W - 12, T = 26, B = H - 24;
    function X(k) { return L + (R - L) * (k / STEPS); }
    function Y(v) { return B - (B - T) * v; }

    // Legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 14, ly); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Run A", L + 18, ly);

    var l2 = L + 68;
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(l2, ly); ctx.lineTo(l2 + 14, ly); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillText("Run B (+10⁻" + digits + ")", l2 + 18, ly);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Shade predictable zone [0, divergeAt]
    var hStep = divergeAt !== null ? divergeAt : STEPS;
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.08;
    ctx.fillRect(L, T, X(hStep) - L, B - T);
    ctx.globalAlpha = 1;

    // Divergence marker line
    if (divergeAt !== null) {
      var dx = X(divergeAt);
      ctx.strokeStyle = okCol; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(dx, T); ctx.lineTo(dx, B); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = okCol;
      ctx.textAlign = dx > R - 70 ? "right" : "left";
      ctx.textBaseline = "top";
      ctx.fillText("horizon t=" + divergeAt, dx + (dx > R - 70 ? -5 : 5), T + 2);
    }

    // Run A
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var i = 0; i <= STEPS; i++) {
      if (i === 0) ctx.moveTo(X(i), Y(a[i])); else ctx.lineTo(X(i), Y(a[i]));
    }
    ctx.stroke();

    // Run B
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.9; ctx.setLineDash([5, 3]);
    ctx.beginPath();
    for (var j = 0; j <= STEPS; j++) {
      if (j === 0) ctx.moveTo(X(j), Y(bArr[j])); else ctx.lineTo(X(j), Y(bArr[j]));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("1", L - 5, T); ctx.fillText("0", L - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("t=0", L, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("t=" + STEPS, R, B + 6);
    ctx.globalAlpha = 1;

    out.textContent = "initial gap δ₀ = 10⁻" + digits + " (precision " + Math.pow(10, digits).toLocaleString("en-US") +
      "×) · trajectories split at step " + (divergeAt !== null ? divergeAt : ">" + STEPS) +
      " · each 10× jump in precision adds only ~4 steps";
  }

  inPrec.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
