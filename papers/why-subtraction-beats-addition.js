(function () {
  "use strict";
  var fig = document.getElementById("subtract-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inFric = document.getElementById("sub-friction");
  var inGains = document.getElementById("sub-gains");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var fric = +inFric.value;   // chronic friction size 1..10
    var nGains = +inGains.value; // number of new pleasures per year 0..6
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";

    var DAYS = 365;
    var PHI = 0.72;        // non-adapting floor share of chronic friction
    var LAM_PLUS = 0.09;   // fast decay of pleasures (half-life ~8 days)
    var GAIN_SIZE = 5.5;   // initial spike of each pleasure

    // Chronic friction floor (always active in "add pleasures" path; removed at day 15 in "subtract" path)
    var drag = -PHI * fric;
    var addCurve = new Array(DAYS + 1);
    var subCurve = new Array(DAYS + 1);
    var addSum = 0, subSum = 0;

    // Schedule nGains evenly spaced pleasures across the year
    var gainDays = [];
    for (var g = 0; g < nGains; g++) {
      gainDays.push(Math.round((g + 0.5) * (DAYS / nGains)));
    }

    for (var day = 0; day <= DAYS; day++) {
      var boost = 0;
      for (var k = 0; k < gainDays.length; k++) {
        if (day >= gainDays[k]) {
          boost += GAIN_SIZE * Math.exp(-LAM_PLUS * (day - gainDays[k]));
        }
      }
      addCurve[day] = drag + boost;
      subCurve[day] = day < 15 ? drag : 0; // friction removed cleanly on day 15
      addSum += addCurve[day];
      subSum += subCurve[day];
    }

    var L = compact ? 30 : 38, R = W - 12, T = 26, B = H - 24;
    var yMin = -8.5, yMax = 5.5;
    function X(day) { return L + (R - L) * (day / DAYS); }
    function Y(v) { return B - (B - T) * ((v - yMin) / (yMax - yMin)); }

    // Top legend
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textBaseline = "middle";
    var ly = 11;
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(L, ly); ctx.lineTo(L + 16, ly); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = "left";
    ctx.fillText("Remove friction", L + 21, ly);

    var leg2 = L + (compact ? 116 : 138);
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(leg2, ly); ctx.lineTo(leg2 + 16, ly); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillText("Add " + nGains + (nGains === 1 ? " pleasure" : " pleasures"), leg2 + 21, ly);

    // Axes and neutral baseline (0)
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    ctx.strokeStyle = col; ctx.globalAlpha = 0.28; ctx.setLineDash([2, 3]);
    ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Shaded gap between subtract and add
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.1;
    ctx.beginPath();
    ctx.moveTo(X(0), Y(subCurve[0]));
    for (var s1 = 1; s1 <= DAYS; s1++) ctx.lineTo(X(s1), Y(subCurve[s1]));
    for (var s2 = DAYS; s2 >= 0; s2--) ctx.lineTo(X(s2), Y(addCurve[s2]));
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // Draw "Add pleasures" curve (dashed orange)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.8; ctx.setLineDash([5, 3]);
    ctx.beginPath();
    for (var i = 0; i <= DAYS; i++) {
      var vy = Math.max(yMin, Math.min(yMax, addCurve[i]));
      if (i === 0) ctx.moveTo(X(i), Y(vy));
      else ctx.lineTo(X(i), Y(vy));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw "Remove friction" curve (solid green)
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var j = 0; j <= DAYS; j++) {
      if (j === 0) ctx.moveTo(X(j), Y(subCurve[j]));
      else ctx.lineTo(X(j), Y(subCurve[j]));
    }
    ctx.stroke();

    // Axis ticks
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("0", L - 5, Y(0));
    ctx.fillText("−" + Math.abs(Math.round(drag)), L - 5, Y(drag));
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Month 1", L, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("Month 12", R, B + 6);
    ctx.globalAlpha = 1;

    var avgAdd = addSum / (DAYS + 1);
    var avgSub = subSum / (DAYS + 1);
    var lift = avgSub - avgAdd;
    out.textContent = "chronic drag floor: " + drag.toFixed(1) + " · 12-month average: removing friction = " +
      avgSub.toFixed(2) + " vs. adding " + nGains + (nGains === 1 ? " pleasure" : " pleasures") +
      " = " + avgAdd.toFixed(2) + " (subtraction leads by +" + lift.toFixed(2) + "/day)";
  }

  inFric.addEventListener("input", draw);
  inGains.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
