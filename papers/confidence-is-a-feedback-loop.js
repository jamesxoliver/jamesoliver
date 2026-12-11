(function () {
  "use strict";
  var fig = document.getElementById("confidence-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inStart = document.getElementById("conf-start");
  var inBias = document.getElementById("conf-bias");

  var K = 7.5; // amplification > 4 so unbiased loop is bistable
  var ALPHA = 0.55;

  function resp(c, b) {
    return 1 / (1 + Math.exp(-K * (c + b - 0.5)));
  }

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function findFixedPoints(b) {
    var fps = [];
    var steps = 400;
    var prev = resp(0, b) - 0;
    for (var i = 1; i <= steps; i++) {
      var x = i / steps;
      var cur = resp(x, b) - x;
      if (prev * cur <= 0) {
        // Bisect
        var lo = (i - 1) / steps, hi = x;
        for (var k = 0; k < 20; k++) {
          var mid = (lo + hi) / 2;
          if ((resp(lo, b) - lo) * (resp(mid, b) - mid) <= 0) hi = mid;
          else lo = mid;
        }
        var root = (lo + hi) / 2;
        var r = resp(root, b);
        var slope = K * r * (1 - r);
        fps.push({ c: root, stable: slope < 1 });
      }
      prev = cur;
    }
    return fps;
  }

  function draw() {
    var bRect = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(bRect.width * d); cv.height = Math.round(bRect.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = bRect.width, H = bRect.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var c0 = +inStart.value / 100;
    var bias = +inBias.value / 100;
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    // Left: phase / cobweb plot (square-ish); Right: trajectory over 15 interactions
    var split = Math.round(W * 0.48);
    var T = 20, B = H - 26;
    var size = Math.min(split - (compact ? 42 : 52), B - T);
    var L1 = compact ? 32 : 40, R1 = L1 + size;
    var T1 = T + Math.round(((B - T) - size) / 2), B1 = T1 + size;

    function X1(v) { return L1 + v * size; }
    function Y1(v) { return B1 - v * size; }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Room response vs. bearing", L1, 4);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, T1); ctx.lineTo(L1, B1); ctx.lineTo(R1, B1); ctx.stroke();

    // 45-degree diagonal r = c
    ctx.strokeStyle = col; ctx.globalAlpha = 0.28; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(X1(0), Y1(0)); ctx.lineTo(X1(1), Y1(1)); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // S-curve r(c, bias)
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var x = i / 100, y = resp(x, bias);
      if (i === 0) ctx.moveTo(X1(x), Y1(y));
      else ctx.lineTo(X1(x), Y1(y));
    }
    ctx.stroke();

    // Simulate trajectory
    var STEPS = 16;
    var traj = [c0];
    var c = c0;
    for (var s = 0; s < STEPS; s++) {
      c = (1 - ALPHA) * c + ALPHA * resp(c, bias);
      traj.push(c);
    }
    var endC = traj[STEPS];
    var pathCol = endC >= 0.5 ? okCol : warnCol;

    // Draw cobweb steps on phase plot
    ctx.strokeStyle = pathCol; ctx.lineWidth = 1.4; ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(X1(c0), Y1(0));
    for (var s2 = 0; s2 < STEPS; s2++) {
      var cur = traj[s2], nxt = traj[s2 + 1];
      ctx.lineTo(X1(cur), Y1(nxt));
      ctx.lineTo(X1(nxt), Y1(nxt));
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Fixed points
    var fps = findFixedPoints(bias);
    fps.forEach(function (fp) {
      ctx.beginPath(); ctx.arc(X1(fp.c), Y1(fp.c), 4.5, 0, 2 * Math.PI);
      if (fp.stable) {
        ctx.fillStyle = fp.c >= 0.5 ? okCol : warnCol;
        ctx.fill();
      } else {
        ctx.fillStyle = dark ? "#111" : "#fff";
        ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    });

    // Axis labels left
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("1", L1 - 5, T1);
    ctx.fillText("0", L1 - 5, B1);
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("bearing c", (L1 + R1) / 2, B1 + 6);
    ctx.globalAlpha = 1;

    // --- RIGHT PANEL: Bearing over 16 interactions ---
    var L2 = split + (compact ? 22 : 30), R2 = W - 12;
    function X2(t) { return L2 + (R2 - L2) * (t / STEPS); }
    function Y2(v) { return B1 - v * size; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Bearing over 16 rooms", L2, 4);

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, T1); ctx.lineTo(L2, B1); ctx.lineTo(R2, B1); ctx.stroke();

    // Attractor horizontal guides
    fps.forEach(function (fp) {
      if (!fp.stable) return;
      ctx.strokeStyle = fp.c >= 0.5 ? okCol : warnCol;
      ctx.globalAlpha = 0.35; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(L2, Y2(fp.c)); ctx.lineTo(R2, Y2(fp.c)); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    });

    // Trajectory line
    ctx.strokeStyle = pathCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var j = 0; j <= STEPS; j++) {
      if (j === 0) ctx.moveTo(X2(j), Y2(traj[j]));
      else ctx.lineTo(X2(j), Y2(traj[j]));
    }
    ctx.stroke();

    // Start & end dots
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(X2(0), Y2(c0), 3.5, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = pathCol;
    ctx.beginPath(); ctx.arc(X2(STEPS), Y2(endC), 4.5, 0, 2 * Math.PI); ctx.fill();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("0", L2, B1 + 6);
    ctx.textAlign = "right";
    ctx.fillText("16 rooms", R2, B1 + 6);
    ctx.globalAlpha = 1;

    var stableCount = fps.filter(function (f) { return f.stable; }).length;
    var stateLabel = endC >= 0.5 ? "high steady bearing" : "low steady bearing";
    var biasTxt = (bias > 0 ? "+" : "") + bias.toFixed(2);
    out.textContent = "start c₀ = " + c0.toFixed(2) + " · room bias = " + biasTxt +
      " · settles to " + endC.toFixed(2) + " (" + stateLabel + ", " +
      (stableCount === 2 ? "two attractors exist" : "only one attractor exists") + ")";
  }

  inStart.addEventListener("input", draw);
  inBias.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
