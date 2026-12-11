(function () {
  "use strict";
  var fig = document.getElementById("option-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inMoney = document.getElementById("opt-money");
  var inFric = document.getElementById("opt-fric");

  // Deterministic grid of 36 life options in (time/autonomy, material/location) space
  var OPTIONS = [];
  for (var i = 0; i < 6; i++) {
    for (var j = 0; j < 6; j++) {
      var x = 0.10 + (i / 5) * 0.80;
      var y = 0.10 + (j / 5) * 0.80;
      // Slight deterministic jitter so it looks organic
      var jx = (((i * 17 + j * 31) % 11) - 5) * 0.008;
      var jy = (((i * 23 + j * 13) % 11) - 5) * 0.008;
      OPTIONS.push({ x: Math.max(0.05, Math.min(0.95, x + jx)), y: Math.max(0.05, Math.min(0.95, y + jy)) });
    }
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

    var M = +inMoney.value / 100;   // 0.20 .. 1.00
    var F = +inFric.value / 100;    // 0.15 .. 0.85
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    // Feasible region:
    // 1) Budget constraint: x + y <= budgetCap, where budgetCap scales with M / (0.65 + 0.9 * F)
    // 2) Structural ceiling (infrastructure/time friction): y <= structCap = 1.08 - 0.55 * F
    var budgetCap = (M * 1.95) / (0.65 + 0.85 * F);
    var structCap = Math.max(0.25, 1.08 - 0.55 * F);

    var split = Math.round(W * 0.62);
    var L = compact ? 30 : 38, R = split - (compact ? 12 : 18);
    var T = 26, B = H - 24;
    function X(v) { return L + (R - L) * v; }
    function Y(v) { return B - (B - T) * v; }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Reachable option space D(M)", L, 5);

    // Clip to chart box
    ctx.save();
    ctx.beginPath(); ctx.rect(L, T, R - L, B - T); ctx.clip();

    // Shade feasible polygon: x in [0,1], y in [0,1], y <= structCap, x + y <= budgetCap
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0));
    var xBot = Math.min(1, budgetCap);
    ctx.lineTo(X(xBot), Y(0));
    // Move up along x=1 if budgetCap > 1
    if (budgetCap > 1) {
      var yRight = Math.min(structCap, budgetCap - 1);
      ctx.lineTo(X(1), Y(yRight));
      if (budgetCap - structCap < 1) {
        ctx.lineTo(X(Math.max(0, budgetCap - structCap)), Y(structCap));
      } else {
        ctx.lineTo(X(1), Y(structCap));
      }
    } else {
      var yTop = Math.min(structCap, budgetCap);
      ctx.lineTo(X(Math.max(0, budgetCap - yTop)), Y(yTop));
    }
    ctx.lineTo(X(0), Y(Math.min(structCap, budgetCap)));
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // Budget diagonal line x + y = budgetCap (blue)
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(budgetCap));
    ctx.lineTo(X(budgetCap), Y(0));
    ctx.stroke();

    // Structural ceiling line y = structCap (orange dashed)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(L, Y(structCap));
    ctx.lineTo(R, Y(structCap));
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw 36 option dots
    var unlocked = 0;
    OPTIONS.forEach(function (pt) {
      var ok = (pt.x + pt.y <= budgetCap + 1e-6) && (pt.y <= structCap + 1e-6);
      if (ok) unlocked++;
      ctx.fillStyle = ok ? okCol : col;
      ctx.globalAlpha = ok ? 0.9 : 0.22;
      ctx.beginPath(); ctx.arc(X(pt.x), Y(pt.y), ok ? 3.8 : 2.5, 0, 2 * Math.PI); ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.restore();

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Material / location", L, B + 6);
    ctx.globalAlpha = 1;

    // --- RIGHT PANEL: Unlocked options share ---
    var L2 = split + (compact ? 12 : 20), R2 = W - (compact ? 12 : 18);
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Options unlocked", L2, 5);

    var frac = unlocked / OPTIONS.length;
    var barW = Math.min(50, (R2 - L2) * 0.45);
    var bx = L2 + ((R2 - L2) - barW) / 2;
    var barH = B - T;
    var fillH = barH * frac;

    ctx.fillStyle = okCol; ctx.globalAlpha = 0.85;
    ctx.fillRect(bx, B - fillH, barW, fillH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(bx, T, barW, barH);

    ctx.fillStyle = okCol; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(unlocked + " / " + OPTIONS.length, bx + barW / 2, B + 6);

    out.textContent = "money = " + inMoney.value + " · local cost/friction = " + inFric.value +
      " · unlocked options: " + unlocked + " of " + OPTIONS.length + " (" + Math.round(frac * 100) + "%)";
  }

  inMoney.addEventListener("input", draw);
  inFric.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
