(function () {
  "use strict";
  var fig = document.getElementById("uncert-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inDx = document.getElementById("uncert-dx");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    // Map slider 15..100 to sigma_x in [0.35, 2.6]
    var dx = 0.35 + ((+inDx.value - 15) / 85) * 2.25;
    var dk = 0.5 / dx; // exact Gaussian minimum uncertainty: dx * dk = 1/2
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var split = Math.round(W * 0.5);
    var T = 26, B = H - 24;

    // --- LEFT: Spatial wave packet psi(x) = exp(-x^2 / (4 dx^2)) * cos(k0 x) ---
    var L1 = compact ? 12 : 18, R1 = split - (compact ? 10 : 16);
    var midY = (T + B) / 2;
    var ampY = (B - T) * 0.42;
    var xRange = 6.5;
    var k0 = 4.2;

    function X1(x) { return L1 + (R1 - L1) * ((x + xRange) / (2 * xRange)); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Wave in space ψ(x)", L1, 5);

    // Zero axis
    ctx.strokeStyle = col; ctx.globalAlpha = 0.22; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, midY); ctx.lineTo(R1, midY); ctx.stroke();

    // Shaded +/- dx band
    ctx.fillStyle = blueCol; ctx.globalAlpha = 0.12;
    ctx.fillRect(X1(-dx), T, X1(dx) - X1(-dx), B - T);
    ctx.globalAlpha = 1;

    // Envelope dashed
    ctx.strokeStyle = blueCol; ctx.globalAlpha = 0.4; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath();
    for (var i = 0; i <= 140; i++) {
      var x = -xRange + (i / 140) * 2 * xRange;
      var env = Math.exp(-(x * x) / (4 * dx * dx));
      if (i === 0) ctx.moveTo(X1(x), midY - env * ampY);
      else ctx.lineTo(X1(x), midY - env * ampY);
    }
    ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Oscillating wave packet
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var j = 0; j <= 200; j++) {
      var x2 = -xRange + (j / 200) * 2 * xRange;
      var env2 = Math.exp(-(x2 * x2) / (4 * dx * dx));
      var y2 = midY - env2 * Math.cos(k0 * x2) * ampY;
      if (j === 0) ctx.moveTo(X1(x2), y2); else ctx.lineTo(X1(x2), y2);
    }
    ctx.stroke();

    ctx.fillStyle = blueCol; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("Δx = " + dx.toFixed(2), (L1 + R1) / 2, B + 6);

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: Frequency / momentum spectrum |psi_tilde(k)|^2 centered at k0 ---
    var L2 = split + (compact ? 10 : 16), R2 = W - (compact ? 12 : 18);
    var kRange = 4.0;
    function X2(dkVal) { return L2 + (R2 - L2) * ((dkVal + kRange) / (2 * kRange)); }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Frequency spread |ψ̃(k)|²", L2, 5);

    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, B); ctx.lineTo(R2, B); ctx.stroke();

    // Shaded +/- dk band
    var kLeft = Math.max(L2, X2(-dk)), kRight = Math.min(R2, X2(dk));
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.14;
    ctx.fillRect(kLeft, T, kRight - kLeft, B - T);
    ctx.globalAlpha = 1;

    // Spectrum curve (normalized height for visual clarity)
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.moveTo(L2, B);
    for (var m = 0; m <= 140; m++) {
      var kv = -kRange + (m / 140) * 2 * kRange;
      var spec = Math.exp(-(kv * kv) / (2 * dk * dk));
      ctx.lineTo(X2(kv), B - spec * (B - T - 8));
    }
    ctx.lineTo(R2, B); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var m2 = 0; m2 <= 140; m2++) {
      var kv2 = -kRange + (m2 / 140) * 2 * kRange;
      var spec2 = Math.exp(-(kv2 * kv2) / (2 * dk * dk));
      var sy = B - spec2 * (B - T - 8);
      if (m2 === 0) ctx.moveTo(X2(kv2), sy); else ctx.lineTo(X2(kv2), sy);
    }
    ctx.stroke();

    ctx.fillStyle = warnCol; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("Δk = " + dk.toFixed(2), (L2 + R2) / 2, B + 6);

    out.textContent = "spatial width Δx = " + dx.toFixed(2) + " · frequency spread Δk = " +
      dk.toFixed(2) + " · product Δx · Δk = " + (dx * dk).toFixed(2) + " (minimum 1/2)";
  }

  inDx.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
