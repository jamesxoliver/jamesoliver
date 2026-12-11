(function () {
  "use strict";
  var fig = document.getElementById("asym-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inP = document.getElementById("asym-p");
  var inMult = document.getElementById("asym-mult");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var p = +inP.value / 100;     // 0.01 .. 0.50
    var mult = +inMult.value;     // 2 .. 100 (R / C)
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var pStar = 1 / (1 + mult);
    var evPerDollar = p * mult - (1 - p); // EV per $1 risked
    var positive = evPerDollar > 0;

    var split = Math.round(W * 0.58);
    var T = 26, B = H - 24;

    // --- LEFT: Breakeven curve p*(mult) = 1/(1+mult) for mult in [2..100], p in [0..0.50] ---
    var L1 = compact ? 34 : 42, R1 = split - (compact ? 12 : 18);
    function X1(m) { return L1 + (R1 - L1) * ((m - 2) / 98); }
    function Y1(pv) { return B - (B - T) * Math.min(1, pv / 0.50); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Breakeven p* = 1 / (1 + R/C)", L1, 5);

    // Fill positive EV zone (above curve)
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(X1(2), T); ctx.lineTo(X1(100), T);
    for (var m = 100; m >= 2; m -= 1) ctx.lineTo(X1(m), Y1(1 / (1 + m)));
    ctx.closePath(); ctx.fill();

    // Fill negative EV zone (below curve)
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(X1(2), B);
    for (var m2 = 2; m2 <= 100; m2 += 1) ctx.lineTo(X1(m2), Y1(1 / (1 + m2)));
    ctx.lineTo(X1(100), B);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // Breakeven curve stroke
    ctx.strokeStyle = col; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var m3 = 2; m3 <= 100; m3 += 1) {
      var bx = X1(m3), by = Y1(1 / (1 + m3));
      if (m3 === 2) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
    }
    ctx.stroke();

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, T); ctx.lineTo(L1, B); ctx.lineTo(R1, B); ctx.stroke();

    // Zone labels
    ctx.fillStyle = okCol; ctx.textAlign = "right"; ctx.textBaseline = "top";
    ctx.fillText("EV > 0 (take shot)", R1 - 6, T + 5);
    ctx.fillStyle = warnCol; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
    ctx.fillText("EV < 0", L1 + 6, B - 5);

    // Current point
    ctx.fillStyle = positive ? okCol : warnCol;
    ctx.beginPath(); ctx.arc(X1(mult), Y1(p), 5, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = dark ? "#111" : "#fff"; ctx.lineWidth = 1.5; ctx.stroke();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("50%", L1 - 5, T); ctx.fillText("0%", L1 - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("2×", L1, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("100×", R1, B + 6);
    ctx.globalAlpha = 1;

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: EV per $1 risked bar ---
    var L2 = split + (compact ? 12 : 20), R2 = W - (compact ? 12 : 18);
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("EV per $1 risked", L2, 5);

    var zeroY = B - (B - T) * 0.22;
    ctx.strokeStyle = col; ctx.globalAlpha = 0.4; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, zeroY); ctx.lineTo(R2, zeroY); ctx.stroke();
    ctx.globalAlpha = 1;

    var barW = Math.min(54, (R2 - L2) * 0.45);
    var bx2 = L2 + ((R2 - L2) - barW) / 2;
    var maxPos = 15;
    if (positive) {
      var bh = Math.min(zeroY - T - 14, (zeroY - T - 14) * (evPerDollar / maxPos));
      ctx.fillStyle = okCol; ctx.globalAlpha = 0.85;
      ctx.fillRect(bx2, zeroY - Math.max(3, bh), barW, Math.max(3, bh));
      ctx.globalAlpha = 1;
      ctx.fillStyle = okCol; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.font = "bold " + (compact ? "11px" : "12px") + " sans-serif";
      ctx.fillText("+$" + evPerDollar.toFixed(2), bx2 + barW / 2, zeroY - Math.max(3, bh) - 4);
    } else {
      var bh2 = Math.min(B - zeroY - 4, (B - zeroY - 4) * Math.abs(evPerDollar));
      ctx.fillStyle = warnCol; ctx.globalAlpha = 0.85;
      ctx.fillRect(bx2, zeroY, barW, Math.max(3, bh2));
      ctx.globalAlpha = 1;
      ctx.fillStyle = warnCol; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.font = "bold " + (compact ? "11px" : "12px") + " sans-serif";
      ctx.fillText("−$" + Math.abs(evPerDollar).toFixed(2), bx2 + barW / 2, zeroY - 4);
    }

    out.textContent = "p = " + Math.round(p * 100) + "% chance at " + mult + "× upside (breakeven p* = " +
      (pStar * 100).toFixed(1) + "%) · expected value: " +
      (positive ? "+$" + evPerDollar.toFixed(2) : "−$" + Math.abs(evPerDollar).toFixed(2)) +
      " per $1 risked (" + (positive ? "positive despite " + Math.round((1 - p) * 100) + "% failure rate" : "pass") + ")";
  }

  inP.addEventListener("input", draw);
  inMult.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
