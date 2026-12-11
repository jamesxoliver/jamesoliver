(function () {
  "use strict";
  var fig = document.getElementById("arrow-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inT = document.getElementById("arrow-t");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function lerpColor(t, dark) {
    // 0 = cold blue, 1 = hot orange
    var r1 = dark ? 126 : 47,  g1 = dark ? 162 : 98,  b1 = dark ? 255 : 207;
    var r2 = dark ? 255 : 200, g2 = dark ? 138 : 75,  b2 = dark ? 76  : 28;
    var r = Math.round(r1 + (r2 - r1) * t);
    var g = Math.round(g1 + (g2 - g1) * t);
    var b = Math.round(b1 + (b2 - b1) * t);
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var t = +inT.value / 100; // 0..1
    var compact = W < 440;
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    // Exponential decay of temperature difference: hot starts 100 C, cold starts 0 C, eq = 50 C
    var frac = Math.exp(-4.2 * t);
    var tHot = 50 + 50 * frac;
    var tCold = 50 - 50 * frac;
    var dT = tHot - tCold; // 100 -> ~1.5
    // Carnot efficiency eta = 1 - T_cold/T_hot (in Kelvin: 273+T)
    var carnot = 1 - (273 + tCold) / (273 + tHot);
    var clockSpeed = frac; // proportional to available heat flow

    var split = Math.round(W * 0.50);
    var T = 26, B = H - 24;

    // --- LEFT: Two thermal chambers + clock dial powered by the gradient ---
    var L1 = compact ? 12 : 18, R1 = split - (compact ? 10 : 16);
    var boxW = (R1 - L1 - 24) / 2;
    var boxH = Math.min(72, (B - T) * 0.62);
    var boxY = T + ((B - T) - boxH) / 2;

    // Left chamber (hot -> warm)
    ctx.fillStyle = lerpColor(tHot / 100, dark); ctx.globalAlpha = 0.25;
    ctx.fillRect(L1, boxY, boxW, boxH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = lerpColor(tHot / 100, dark); ctx.lineWidth = 1.6;
    ctx.strokeRect(L1, boxY, boxW, boxH);

    // Right chamber (cold -> warm)
    var rx2 = L1 + boxW + 24;
    ctx.fillStyle = lerpColor(tCold / 100, dark); ctx.globalAlpha = 0.25;
    ctx.fillRect(rx2, boxY, boxW, boxH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = lerpColor(tCold / 100, dark); ctx.lineWidth = 1.6;
    ctx.strokeRect(rx2, boxY, boxW, boxH);

    // Temperature readouts inside chambers
    ctx.font = "bold " + (compact ? "11px" : "12px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(Math.round(tHot) + "°C", L1 + boxW / 2, boxY + boxH / 2);
    ctx.fillText(Math.round(tCold) + "°C", rx2 + boxW / 2, boxY + boxH / 2);

    // Clock dial in the bridge between chambers
    var clkX = L1 + boxW + 12, clkY = boxY + boxH / 2, clkR = 13;
    ctx.fillStyle = dark ? "#111" : "#fff";
    ctx.beginPath(); ctx.arc(clkX, clkY, clkR, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = clockSpeed > 0.05 ? okCol : col;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Clock hand advances as integral of clockSpeed dt ~ (1 - exp(-4.2 t))
    var handAng = -Math.PI / 2 + (1 - frac) * 4.5 * Math.PI;
    ctx.strokeStyle = clockSpeed > 0.05 ? okCol : col; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(clkX, clkY);
    ctx.lineTo(clkX + Math.cos(handAng) * (clkR - 3.5), clkY + Math.sin(handAng) * (clkR - 3.5));
    ctx.stroke();

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Gradient drives the clock", L1, 5);
    ctx.textAlign = "center"; ctx.globalAlpha = 0.78;
    ctx.fillText(clockSpeed > 0.05 ? "clock ticking (" + Math.round(clockSpeed * 100) + "% rate)" : "equilibrium: clock stopped", (L1 + R1) / 2, B + 6);
    ctx.globalAlpha = 1;

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: Gradient ΔT falling vs. Entropy rising ---
    var L2 = split + (compact ? 24 : 32), R2 = W - 12;
    function X2(v) { return L2 + (R2 - L2) * v; }
    function Y2(v) { return B - (B - T) * v; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Gradient ΔT vs. entropy", L2, 5);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, T); ctx.lineTo(L2, B); ctx.lineTo(R2, B); ctx.stroke();

    // Gradient curve (orange)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var u = i / 100, gVal = Math.exp(-4.2 * u);
      if (i === 0) ctx.moveTo(X2(u), Y2(gVal)); else ctx.lineTo(X2(u), Y2(gVal));
    }
    ctx.stroke();

    // Entropy curve (green dashed: 1 - exp(-4.2 u))
    ctx.strokeStyle = okCol; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    for (var j = 0; j <= 100; j++) {
      var u2 = j / 100, sVal = 1 - Math.exp(-4.2 * u2);
      if (j === 0) ctx.moveTo(X2(u2), Y2(sVal)); else ctx.lineTo(X2(u2), Y2(sVal));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Current marker
    var cx = X2(t);
    ctx.strokeStyle = col; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, T); ctx.lineTo(cx, B); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = warnCol;
    ctx.beginPath(); ctx.arc(cx, Y2(frac), 4, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = okCol;
    ctx.beginPath(); ctx.arc(cx, Y2(1 - frac), 4, 0, 2 * Math.PI); ctx.fill();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Start", L2, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("Equilibrium", R2, B + 6);
    ctx.globalAlpha = 1;

    out.textContent = "hot: " + tHot.toFixed(1) + "°C, cold: " + tCold.toFixed(1) + "°C (ΔT = " +
      dT.toFixed(1) + "°C) · max engine efficiency: " + (carnot * 100).toFixed(1) +
      "% · clock power: " + Math.round(clockSpeed * 100) + "%";
  }

  inT.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
