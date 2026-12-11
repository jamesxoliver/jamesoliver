(function () {
  "use strict";
  var fig = document.getElementById("burn-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inBudget = document.getElementById("burn-budget");
  var inCost = document.getElementById("burn-cost");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var budgetRatio = +inBudget.value; // B_A / B_B (10..100)
    var costRatio = +inCost.value;     // c_A / c_B (5..150)
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    // Normalize small force endurance T_B = 10 years; superpower endurance T_A = 10 * (budgetRatio / costRatio)
    var tSmall = 10;
    var tSuper = 10 * (budgetRatio / costRatio);
    var maxT = Math.min(25, Math.max(12, tSuper * 1.15));

    var L = compact ? 36 : 44, R = W - 14, T = 26, B = H - 24;
    function X(t) { return L + (R - L) * Math.min(1, t / maxT); }
    function Y(frac) { return B - (B - T) * Math.max(0, Math.min(1, frac)); }

    // Legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 14, ly); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Superpower (" + budgetRatio + "× budget)", L + 18, ly);

    var l2 = L + (compact ? 154 : 185);
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(l2, ly); ctx.lineTo(l2 + 14, ly); ctx.stroke();
    ctx.fillText("Small force (1×)", l2 + 18, ly);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Small force remaining budget line: 1 -> 0 at tSmall
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(1));
    ctx.lineTo(X(tSmall), Y(0));
    ctx.stroke();

    // Superpower remaining budget line: 1 -> 0 at tSuper
    var superCol = tSuper < tSmall ? warnCol : blueCol;
    ctx.strokeStyle = superCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(1));
    if (tSuper <= maxT) {
      ctx.lineTo(X(tSuper), Y(0));
    } else {
      ctx.lineTo(X(maxT), Y(1 - maxT / tSuper));
    }
    ctx.stroke();

    // Exhaustion dot for whichever hits 0 first
    var loserT = Math.min(tSuper, tSmall);
    ctx.fillStyle = tSuper < tSmall ? warnCol : okCol;
    ctx.beginPath(); ctx.arc(X(loserT), Y(0), 4.5, 0, 2 * Math.PI); ctx.fill();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("100%", L - 5, T);
    ctx.fillText("0%", L - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Year 0", L, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("Year " + Math.round(maxT), R, B + 6);
    ctx.globalAlpha = 1;

    var winner = tSuper < tSmall
      ? "small force outlasts superpower (" + tSuper.toFixed(1) + " yrs vs " + tSmall.toFixed(1) + " yrs)"
      : (tSuper > tSmall
        ? "superpower outlasts small force (" + tSuper.toFixed(1) + " yrs vs " + tSmall.toFixed(1) + " yrs)"
        : "exact tie at " + tSmall.toFixed(1) + " yrs");
    out.textContent = "budget ratio " + budgetRatio + ":1 vs. cost-per-effect ratio " + costRatio +
      ":1 · " + winner;
  }

  inBudget.addEventListener("input", draw);
  inCost.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
