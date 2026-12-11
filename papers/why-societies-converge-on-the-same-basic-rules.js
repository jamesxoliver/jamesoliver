(function () {
  "use strict";
  var fig = document.getElementById("coop-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inDelta = document.getElementById("coop-delta");
  var inTempt = document.getElementById("coop-tempt");

  var R_PAY = 3, P_PAY = 1;

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var delta = +inDelta.value / 100; // 0.10..0.95
    var Tpay = +inTempt.value;        // 4..10
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var thresh = (Tpay - R_PAY) / (Tpay - P_PAY);
    var coopWins = delta > thresh;

    // --- LEFT: Phase map of T (4..10) vs delta (0..1) ---
    var split = Math.round(W * 0.56);
    var L1 = compact ? 32 : 40, R1 = split - (compact ? 12 : 18);
    var T = 24, B = H - 24;
    function X1(t) { return L1 + (R1 - L1) * ((t - 4) / 6); }
    function Y1(dl) { return B - (B - T) * dl; }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Where cooperation holds", L1, 5);

    // Fill cooperation region (above threshold curve)
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.moveTo(X1(4), T);
    ctx.lineTo(X1(10), T);
    for (var tv = 10; tv >= 4; tv -= 0.1) {
      ctx.lineTo(X1(tv), Y1((tv - R_PAY) / (tv - P_PAY)));
    }
    ctx.closePath(); ctx.fill();

    // Fill defection region (below threshold curve)
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(X1(4), B);
    for (var tv2 = 4; tv2 <= 10; tv2 += 0.1) {
      ctx.lineTo(X1(tv2), Y1((tv2 - R_PAY) / (tv2 - P_PAY)));
    }
    ctx.lineTo(X1(10), B);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // Boundary curve
    ctx.strokeStyle = col; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var tv3 = 4; tv3 <= 10; tv3 += 0.1) {
      var bx = X1(tv3), by = Y1((tv3 - R_PAY) / (tv3 - P_PAY));
      if (tv3 === 4) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
    }
    ctx.stroke();

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, T); ctx.lineTo(L1, B); ctx.lineTo(R1, B); ctx.stroke();

    // Region labels
    ctx.fillStyle = okCol; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("cooperate", L1 + 6, T + 5);
    ctx.fillStyle = warnCol; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText("cheat", R1 - 6, B - 5);

    // Current point
    var px = X1(Tpay), py = Y1(delta);
    ctx.fillStyle = coopWins ? okCol : warnCol;
    ctx.beginPath(); ctx.arc(px, py, 5, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = dark ? "#111" : "#fff"; ctx.lineWidth = 1.5; ctx.stroke();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("1", L1 - 5, T); ctx.fillText("0", L1 - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("T=4", L1, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("T=10", R1, B + 6);
    ctx.globalAlpha = 1;

    // --- RIGHT: Expected discounted payoff comparison ---
    // Expected value: Cooperate = R / (1 - delta); Cheat once then retaliated = T + delta * P / (1 - delta)
    var valCoop = R_PAY / (1 - delta);
    var valCheat = Tpay + (delta * P_PAY) / (1 - delta);
    var maxVal = Math.max(valCoop, valCheat, 10);

    var L2 = split + (compact ? 14 : 22), R2 = W - (compact ? 12 : 18);
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Expected payoff", L2, 5);

    var barW = Math.min(44, (R2 - L2 - 18) / 2);
    var gap = Math.min(20, (R2 - L2 - 2 * barW) / 2);
    var xC = L2 + ((R2 - L2) - (2 * barW + gap)) / 2;
    var xD = xC + barW + gap;
    var hC = ((B - T - 12) * valCoop) / maxVal;
    var hD = ((B - T - 12) * valCheat) / maxVal;

    ctx.fillStyle = okCol; ctx.globalAlpha = coopWins ? 0.9 : 0.4;
    ctx.fillRect(xC, B - hC, barW, hC);
    ctx.fillStyle = warnCol; ctx.globalAlpha = coopWins ? 0.4 : 0.9;
    ctx.fillRect(xD, B - hD, barW, hD);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, B); ctx.lineTo(R2, B); ctx.stroke();

    ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    ctx.fillText(valCoop.toFixed(1), xC + barW / 2, B - hC - 3);
    ctx.fillText(valCheat.toFixed(1), xD + barW / 2, B - hD - 3);
    ctx.globalAlpha = 0.78; ctx.textBaseline = "top";
    ctx.fillText("honest", xC + barW / 2, B + 6);
    ctx.fillText("cheat", xD + barW / 2, B + 6);
    ctx.globalAlpha = 1;

    out.textContent = "δ = " + delta.toFixed(2) + " vs. threshold (T−R)/(T−P) = " + thresh.toFixed(2) +
      " · " + (coopWins ? "cooperation wins (" + valCoop.toFixed(1) + " vs " + valCheat.toFixed(1) + ")"
                        : "cheating wins (" + valCheat.toFixed(1) + " vs " + valCoop.toFixed(1) + ")");
  }

  inDelta.addEventListener("input", draw);
  inTempt.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
