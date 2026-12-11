(function () {
  "use strict";
  var fig = document.getElementById("noise-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inV = document.getElementById("noise-v");
  var inAlpha = document.getElementById("noise-alpha");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var v = +inV.value;
    var alpha = +inAlpha.value / 100;
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var TRUE_LINKS = 15;
    var POWER = 0.80;
    var trueHits = TRUE_LINKS * POWER; // 12

    // Left: curve of false positives vs v (10..200) against flat trueHits
    var split = Math.round(W * 0.62);
    var L1 = compact ? 34 : 44, R1 = split - (compact ? 12 : 18);
    var T = 26, B = H - 24;
    var maxFP = ((200 * 199) / 2 - TRUE_LINKS) * alpha;
    var yMax = Math.max(50, maxFP * 1.08);

    function X1(vv) { return L1 + (R1 - L1) * ((vv - 10) / 190); }
    function Y1(val) { return B - (B - T) * Math.min(1, val / yMax); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("False hits vs. variables (v)", L1, 5);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, T); ctx.lineTo(L1, B); ctx.lineTo(R1, B); ctx.stroke();

    // False positives curve
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.14;
    ctx.beginPath(); ctx.moveTo(X1(10), B);
    for (var vv = 10; vv <= 200; vv += 2) {
      var fp = Math.max(0, (vv * (vv - 1)) / 2 - TRUE_LINKS) * alpha;
      ctx.lineTo(X1(vv), Y1(fp));
    }
    ctx.lineTo(X1(200), B); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var vv2 = 10; vv2 <= 200; vv2 += 2) {
      var fp2 = Math.max(0, (vv2 * (vv2 - 1)) / 2 - TRUE_LINKS) * alpha;
      if (vv2 === 10) ctx.moveTo(X1(vv2), Y1(fp2)); else ctx.lineTo(X1(vv2), Y1(fp2));
    }
    ctx.stroke();

    // Flat true hits line
    ctx.strokeStyle = okCol; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(L1, Y1(trueHits)); ctx.lineTo(R1, Y1(trueHits)); ctx.stroke();
    ctx.setLineDash([]);

    // Current v marker
    var pairs = (v * (v - 1)) / 2;
    var curFP = Math.max(0, pairs - TRUE_LINKS) * alpha;
    var cx = X1(v), cy = Y1(curFP);
    ctx.strokeStyle = col; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, T); ctx.lineTo(cx, B); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = warnCol;
    ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 2 * Math.PI); ctx.fill();

    // Axis ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("0", L1 - 5, B);
    ctx.fillText(String(Math.round(yMax)), L1 - 5, T);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("v=10", L1, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("v=200", R1, B + 6);
    ctx.globalAlpha = 1;

    // --- RIGHT: Share of "significant" hits that are true vs. false ---
    var L2 = split + (compact ? 10 : 18), R2 = W - (compact ? 12 : 18);
    var totalSig = trueHits + curFP;
    var trueFrac = totalSig > 0 ? trueHits / totalSig : 0;
    var falseFrac = 1 - trueFrac;

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Of all \"hits\":", L2, 5);

    var barW = Math.min(54, (R2 - L2) * 0.45);
    var bx = L2 + ((R2 - L2) - barW) / 2;
    var barH = B - T;
    var falseH = barH * falseFrac;
    var trueH = barH * trueFrac;

    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.82;
    ctx.fillRect(bx, T, barW, falseH);
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.9;
    ctx.fillRect(bx, T + falseH, barW, Math.max(1.5, trueH));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(bx, T, barW, barH);

    ctx.fillStyle = warnCol; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(Math.round(falseFrac * 100) + "% noise", bx + barW / 2, B + 6);

    out.textContent = v + " variables → " + pairs.toLocaleString("en-US") + " pairs · at α = " +
      alpha.toFixed(2) + ": " + Math.round(trueHits) + " true hits vs. " + Math.round(curFP).toLocaleString("en-US") +
      " false positives (" + (falseFrac * 100).toFixed(1) + "% false discovery rate)";
  }

  inV.addEventListener("input", draw);
  inAlpha.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
