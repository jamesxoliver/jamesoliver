(function () {
  "use strict";
  var fig = document.getElementById("invsq-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selDim = document.getElementById("invsq-dim");
  var inR = document.getElementById("invsq-r");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var dim = +selDim.value; // 3 or 2
    var r = +inR.value;      // 1..5
    var compact = W < 440;

    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var okCol = dark ? "#67c287" : "#1f7a44";

    var split = Math.round(W * 0.56);

    // --- LEFT: Source radiating fixed cone onto r×r grid (3D) or r bar (2D) ---
    var sx = compact ? 16 : 24, sy = H * 0.52;
    var maxSpanX = split - sx - (compact ? 24 : 36);
    var px = sx + (r / 5) * maxSpanX;
    var maxHalfH = Math.min(H * 0.36, 62);
    var halfH = (r / 5) * maxHalfH;
    var unitHalf = (1 / 5) * maxHalfH;

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(dim === 3 ? "Same rays over r² area" : "Same rays over r length", sx, 5);

    // Rays from source
    ctx.strokeStyle = warnCol; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.1;
    for (var k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(px, sy + (k / 2) * halfH);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Reference r=1 patch
    var x1 = sx + (1 / 5) * maxSpanX;
    ctx.strokeStyle = col; ctx.globalAlpha = 0.4; ctx.lineWidth = 1.2;
    if (dim === 3) {
      ctx.strokeRect(x1 - unitHalf * 0.35, sy - unitHalf, unitHalf * 0.7, unitHalf * 2);
    } else {
      ctx.beginPath(); ctx.moveTo(x1, sy - unitHalf); ctx.lineTo(x1, sy + unitHalf); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Active patch at distance r (3D: perspective grid of r×r; 2D: vertical segment divided into r parts)
    var intensity = dim === 3 ? 1 / (r * r) : 1 / r;
    var cells = Math.max(1, Math.round(r));
    if (dim === 3) {
      var pw = Math.max(8, halfH * 0.7);
      var ph = halfH * 2;
      var gx = px - pw / 2, gy = sy - halfH;
      ctx.fillStyle = warnCol; ctx.globalAlpha = Math.max(0.08, 0.55 * intensity);
      ctx.fillRect(gx, gy, pw, ph);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = warnCol; ctx.lineWidth = 1.5;
      ctx.strokeRect(gx, gy, pw, ph);
      ctx.lineWidth = 0.8; ctx.globalAlpha = 0.55;
      for (var c = 1; c < cells; c++) {
        ctx.beginPath();
        ctx.moveTo(gx + (pw * c) / cells, gy); ctx.lineTo(gx + (pw * c) / cells, gy + ph);
        ctx.moveTo(gx, gy + (ph * c) / cells); ctx.lineTo(gx + pw, gy + (ph * c) / cells);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.strokeStyle = warnCol; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(px, sy - halfH); ctx.lineTo(px, sy + halfH); ctx.stroke();
      ctx.strokeStyle = dark ? "#111" : "#fff"; ctx.lineWidth = 1;
      for (var c2 = 1; c2 < cells; c2++) {
        var ty = sy - halfH + (2 * halfH * c2) / cells;
        ctx.beginPath(); ctx.moveTo(px - 3, ty); ctx.lineTo(px + 3, ty); ctx.stroke();
      }
    }

    // Source dot
    ctx.fillStyle = warnCol;
    ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, 2 * Math.PI); ctx.fill();

    // Distance label
    ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("r = " + r.toFixed(1), px, Math.min(H - 15, sy + halfH + 6));
    ctx.globalAlpha = 1;

    // --- RIGHT: Intensity curve I(r) ---
    var L2 = split + (compact ? 22 : 30), R2 = W - 12, T2 = 24, B2 = H - 24;
    function X2(rv) { return L2 + (R2 - L2) * ((rv - 1) / 4); }
    function Y2(iv) { return B2 - (B2 - T2) * iv; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Intensity I(r)", L2, 5);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, T2); ctx.lineTo(L2, B2); ctx.lineTo(R2, B2); ctx.stroke();

    // Ghost comparison curve (other dimension)
    ctx.strokeStyle = blueCol; ctx.globalAlpha = 0.3; ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    for (var i = 0; i <= 80; i++) {
      var rv = 1 + (i / 80) * 4;
      var iv = dim === 3 ? 1 / rv : 1 / (rv * rv);
      if (i === 0) ctx.moveTo(X2(rv), Y2(iv)); else ctx.lineTo(X2(rv), Y2(iv));
    }
    ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Active curve
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var j = 0; j <= 80; j++) {
      var rv2 = 1 + (j / 80) * 4;
      var iv2 = dim === 3 ? 1 / (rv2 * rv2) : 1 / rv2;
      if (j === 0) ctx.moveTo(X2(rv2), Y2(iv2)); else ctx.lineTo(X2(rv2), Y2(iv2));
    }
    ctx.stroke();

    // Current dot
    ctx.fillStyle = warnCol;
    ctx.beginPath(); ctx.arc(X2(r), Y2(intensity), 4.5, 0, 2 * Math.PI); ctx.fill();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("1", L2 - 5, T2); ctx.fillText("0", L2 - 5, B2);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("r=1", L2, B2 + 6);
    ctx.textAlign = "right";
    ctx.fillText("r=5", R2, B2 + 6);
    ctx.globalAlpha = 1;

    var areaFactor = dim === 3 ? r * r : r;
    out.textContent = (dim === 3 ? "3D space (1/r²)" : "2D surface (1/r)") +
      " · distance r = " + r.toFixed(1) + " · boundary grows " + areaFactor.toFixed(2) +
      "× · intensity = " + (intensity * 100).toFixed(1) + "% of value at r = 1";
  }

  selDim.addEventListener("change", draw);
  inR.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
