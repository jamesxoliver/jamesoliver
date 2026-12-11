(function () {
  "use strict";
  var fig = document.getElementById("symptom-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inYears = document.getElementById("sym-years");
  var inChurn = document.getElementById("sym-churn");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var n = +inYears.value;        // 1..15 years
    var churn = +inChurn.value / 100; // 0..0.40
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var DELTA = 0.94;
    var ANNUAL_MARGIN = 350;  // recurring net margin per year
    var CURE_MARGIN = 1100;   // one-time cure net margin
    function manageNPV(yrs) {
      return ANNUAL_MARGIN * (DELTA * (1 - Math.pow(DELTA, yrs))) / (1 - DELTA);
    }

    var split = Math.round(W * 0.56);
    var T = 26, B = H - 24;

    // --- LEFT: Manage NPV vs One-time Cure over 1..15 years ---
    var L1 = compact ? 36 : 46, R1 = split - (compact ? 12 : 18);
    var maxY = manageNPV(15) * 1.1;
    function X1(y) { return L1 + (R1 - L1) * ((y - 1) / 14); }
    function Y1(v) { return B - (B - T) * Math.min(1, v / maxY); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Provider NPV: manage vs. cure", L1, 5);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, T); ctx.lineTo(L1, B); ctx.lineTo(R1, B); ctx.stroke();

    // Flat one-time cure line (green dashed)
    ctx.strokeStyle = okCol; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(L1, Y1(CURE_MARGIN)); ctx.lineTo(R1, Y1(CURE_MARGIN)); ctx.stroke();
    ctx.setLineDash([]);

    // Recurring manage curve (orange)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var y = 1; y <= 15; y++) {
      var v = manageNPV(y);
      if (y === 1) ctx.moveTo(X1(y), Y1(v)); else ctx.lineTo(X1(y), Y1(v));
    }
    ctx.stroke();

    var curManage = manageNPV(n);
    ctx.fillStyle = curManage > CURE_MARGIN ? warnCol : okCol;
    ctx.beginPath(); ctx.arc(X1(n), Y1(curManage), 4.5, 0, 2 * Math.PI); ctx.fill();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("$0", L1 - 5, B);
    ctx.fillText("$" + Math.round(CURE_MARGIN / 100) / 10 + "k", L1 - 5, Y1(CURE_MARGIN));
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("1 yr", L1, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("15 yrs", R1, B + 6);
    ctx.globalAlpha = 1;

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: Share of 10-year prevention savings captured by payer under churn ---
    // Probability member is still enrolled at year 10 = (1 - churn)^10
    var keptFrac = Math.pow(1 - churn, 10);
    var L2 = split + (compact ? 14 : 22), R2 = W - (compact ? 12 : 18);
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("10-yr savings kept", L2, 5);

    var barW = Math.min(54, (R2 - L2) * 0.48);
    var bx = L2 + ((R2 - L2) - barW) / 2;
    var barH = B - T;
    var keptH = barH * keptFrac;
    var lostH = barH - keptH;

    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.25;
    ctx.fillRect(bx, T, barW, lostH);
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.88;
    ctx.fillRect(bx, T + lostH, barW, Math.max(1.5, keptH));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(bx, T, barW, barH);

    ctx.fillStyle = keptFrac >= 0.25 ? okCol : warnCol;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(Math.round(keptFrac * 100) + "% kept", bx + barW / 2, B + 6);

    var ratio = (curManage / CURE_MARGIN).toFixed(2);
    out.textContent = n + " yrs management NPV: $" + Math.round(curManage).toLocaleString("en-US") +
      " vs. $" + CURE_MARGIN.toLocaleString("en-US") + " cure (" + ratio + "×) · at " +
      Math.round(churn * 100) + "% annual churn, payer keeps only " + (keptFrac * 100).toFixed(1) +
      "% of 10-year prevention savings";
  }

  inYears.addEventListener("input", draw);
  inChurn.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
