(function () {
  "use strict";
  var fig = document.getElementById("cliff-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inCut = document.getElementById("cliff-cut");
  var selMode = document.getElementById("cliff-slope");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var cut = +inCut.value; // 5.7 .. 6.8
    var slopeMode = selMode.value === "slope";
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var okCol = dark ? "#67c287" : "#1f7a44";

    // Years 0..6 (today = year 4; years 4..6 dashed projection)
    // Patient A: flat at 6.2%
    // Patient B: climbing steadily from 5.1% at yr 0 -> 6.1% at yr 4 -> 6.6% at yr 6 (+0.25%/yr)
    var L = compact ? 36 : 44, R = W - 14, T = 26, B = H - 24;
    var yMin = 4.9, yMax = 7.0;
    function X(yr) { return L + (R - L) * (yr / 6); }
    function Y(v) { return B - (B - T) * ((v - yMin) / (yMax - yMin)); }

    // Legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 14, ly); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Patient A (flat 6.2%)", L + 18, ly);

    var l2 = L + (compact ? 132 : 158);
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(l2, ly); ctx.lineTo(l2 + 14, ly); ctx.stroke();
    ctx.fillText("Patient B (+0.25%/yr)", l2 + 18, ly);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Shade above cutoff
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.08;
    ctx.fillRect(L, T, R - L, Y(cut) - T);
    ctx.globalAlpha = 1;

    // Cutoff horizontal line
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(L, Y(cut)); ctx.lineTo(R, Y(cut)); ctx.stroke();
    ctx.setLineDash([]);

    // "Today" vertical line at yr 4
    ctx.strokeStyle = col; ctx.globalAlpha = 0.3; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(X(4), T); ctx.lineTo(X(4), B); ctx.stroke();
    ctx.globalAlpha = 1;

    // Patient A: solid to yr 4, dashed projection to yr 6
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(X(0), Y(6.2)); ctx.lineTo(X(4), Y(6.2)); ctx.stroke();
    ctx.setLineDash([3, 3]); ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.moveTo(X(4), Y(6.2)); ctx.lineTo(X(6), Y(6.2)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Patient B: solid to yr 4 (5.1 -> 6.1), dashed projection to yr 6 (6.6)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(X(0), Y(5.1)); ctx.lineTo(X(4), Y(6.1)); ctx.stroke();
    ctx.setLineDash([3, 3]); ctx.globalAlpha = 0.7;
    ctx.beginPath(); ctx.moveTo(X(4), Y(6.1)); ctx.lineTo(X(6), Y(6.6)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Status dots at Today (yr 4)
    var aFlag = 6.2 >= cut;
    var bFlag = 6.1 >= cut || slopeMode;
    ctx.fillStyle = aFlag ? warnCol : okCol;
    ctx.beginPath(); ctx.arc(X(4), Y(6.2), 4.5, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = bFlag ? warnCol : okCol;
    ctx.beginPath(); ctx.arc(X(4), Y(6.1), 4.5, 0, 2 * Math.PI); ctx.fill();

    // Ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(cut.toFixed(1) + "%", L - 5, Y(cut));
    ctx.fillText("5.0%", L - 5, Y(5.0));
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("Today", X(4), B + 6);
    ctx.textAlign = "left"; ctx.fillText("-4 yr", L, B + 6);
    ctx.textAlign = "right"; ctx.fillText("+2 yr", R, B + 6);
    ctx.globalAlpha = 1;

    out.textContent = "cutoff θ = " + cut.toFixed(1) + "% · Today: Patient A (6.2%, flat) = " +
      (aFlag ? "flagged" : "clear") + " · Patient B (6.1%, rising +0.25%/yr) = " +
      (bFlag ? (6.1 >= cut ? "flagged by level" : "flagged early by slope") : "missed until cliff");
  }

  inCut.addEventListener("input", draw);
  selMode.addEventListener("change", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
