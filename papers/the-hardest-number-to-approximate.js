(function () {
  "use strict";
  var fig = document.getElementById("phi-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selPreset = document.getElementById("phi-preset");
  var inAngle = document.getElementById("phi-angle");

  var GOLDEN = 360 / Math.pow((1 + Math.sqrt(5)) / 2, 2); // 137.507764...
  var SEEDS = 280;

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  // Find closest simple fraction p/q (q <= 13) to angle/360
  function nearestFraction(deg) {
    var f = deg / 360;
    var bestP = 1, bestQ = 3, bestErr = Infinity;
    for (var q = 2; q <= 13; q++) {
      var p = Math.round(f * q);
      if (p <= 0 || p >= q) continue;
      var err = Math.abs(f - p / q);
      if (err < bestErr) { bestErr = err; bestP = p; bestQ = q; }
    }
    return { p: bestP, q: bestQ, err: bestErr };
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var deg = +inAngle.value;
    // Snap cleanly to exact golden angle when slider sits at 137.5
    if (Math.abs(deg - 137.5) < 0.02) deg = GOLDEN;
    var rad = (deg * Math.PI) / 180;
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    var cx = W * 0.34, cy = H * 0.52;
    var maxR = Math.min(H * 0.43, W * 0.30);

    // Faint outer disc boundary
    ctx.strokeStyle = col; ctx.globalAlpha = 0.18; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, maxR + 3, 0, 2 * Math.PI); ctx.stroke();
    ctx.globalAlpha = 1;

    // Draw seeds
    var isGolden = Math.abs(deg - GOLDEN) < 0.08;
    var seedR = Math.max(1.8, Math.min(3.1, maxR / 36));
    for (var n = 1; n <= SEEDS; n++) {
      var r = maxR * Math.sqrt(n / SEEDS);
      var a = n * rad;
      var x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      var t = n / SEEDS;
      ctx.fillStyle = isGolden ? okCol : (t < 0.5 ? blueCol : warnCol);
      ctx.globalAlpha = 0.5 + 0.48 * t;
      ctx.beginPath(); ctx.arc(x, y, seedR, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // --- RIGHT PANEL: Angular gap histogram / packing uniformity readout ---
    var L2 = Math.round(W * 0.68), R2 = W - (compact ? 10 : 16);
    var T2 = 24, B2 = H - 24;
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Angular spread", L2, 6);

    // Measure angular coverage in 36 bins (10 degrees each)
    var BINS = 36;
    var bins = new Array(BINS);
    for (var k = 0; k < BINS; k++) bins[k] = 0;
    for (var n2 = 1; n2 <= SEEDS; n2++) {
      var ang = ((n2 * deg) % 360 + 360) % 360;
      bins[Math.floor((ang / 360) * BINS) % BINS]++;
    }
    var emptyBins = 0, maxBin = 1;
    for (var k2 = 0; k2 < BINS; k2++) {
      if (bins[k2] === 0) emptyBins++;
      if (bins[k2] > maxBin) maxBin = bins[k2];
    }

    var bw = (R2 - L2) / BINS;
    for (var k3 = 0; k3 < BINS; k3++) {
      var bh = (bins[k3] / Math.max(maxBin, 14)) * (B2 - T2);
      ctx.fillStyle = isGolden ? okCol : warnCol;
      ctx.globalAlpha = 0.78;
      ctx.fillRect(L2 + k3 * bw, B2 - bh, Math.max(1, bw - 0.6), bh);
    }
    ctx.globalAlpha = 1;

    // Ideal uniform line (SEEDS / BINS)
    var idealY = B2 - ((SEEDS / BINS) / Math.max(maxBin, 14)) * (B2 - T2);
    ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(L2, idealY); ctx.lineTo(R2, idealY); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    ctx.strokeStyle = col; ctx.globalAlpha = 0.3; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, B2); ctx.lineTo(R2, B2); ctx.stroke();
    ctx.globalAlpha = 0.72;
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("0°", L2, B2 + 6);
    ctx.textAlign = "right";
    ctx.fillText("360°", R2, B2 + 6);
    ctx.globalAlpha = 1;

    var nf = nearestFraction(deg);
    var status = isGolden
      ? "golden angle (360°/φ²): zero empty wedges, uniform spiral packing"
      : (emptyBins > 0
        ? "collapses near " + nf.p + "/" + nf.q + " turn (" + emptyBins + " of 36 angular wedges empty)"
        : "drifts toward " + nf.p + "/" + nf.q + " spokes (max bin " + maxBin + " vs ideal " + Math.round(SEEDS / BINS) + ")");
    out.textContent = "turn angle: " + deg.toFixed(deg === GOLDEN ? 3 : 1) + "° · " + status;
  }

  selPreset.addEventListener("change", function () {
    inAngle.value = String(Math.round(+selPreset.value * 10) / 10);
    draw();
  });
  inAngle.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
