(function () {
  "use strict";
  var fig = document.getElementById("flow-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selMode = document.getElementById("flow-mode");
  var inSpare = document.getElementById("flow-spare");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var mode = selMode.value; // "vault" or "conduit"
    var spare = +inSpare.value; // spare capacity per ring node (5..60)
    var compact = W < 440;

    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    // Center failed node: Vault = huge radius (assets=500), tiny flow=12; Conduit = small radius (assets=60), huge flow=180
    var isConduit = mode === "conduit";
    var centerFlow = isConduit ? 180 : 12;
    var centerR = isConduit ? (compact ? 11 : 14) : (compact ? 24 : 30);

    // 6 surrounding counterparty banks with varying spare capacity multipliers
    var mults = [0.8, 1.0, 0.9, 1.1, 0.85, 1.05];
    var reroutePerNode = centerFlow / 6; // 30 for conduit, 2 for vault
    var failed = [false, false, false, false, false, false];

    // Simulate 2-wave cascade: if reroute > spare*mult, node fails and dumps extra load (25) to adjacent nodes
    for (var i = 0; i < 6; i++) {
      if (reroutePerNode > spare * mults[i]) failed[i] = true;
    }
    var extra = [0, 0, 0, 0, 0, 0];
    for (var i2 = 0; i2 < 6; i2++) {
      if (failed[i2]) {
        extra[(i2 + 5) % 6] += 18;
        extra[(i2 + 1) % 6] += 18;
      }
    }
    for (var i3 = 0; i3 < 6; i3++) {
      if (reroutePerNode + extra[i3] > spare * mults[i3]) failed[i3] = true;
    }

    var failedCount = failed.filter(Boolean).length;
    var cx = W * 0.36, cy = H * 0.52;
    var ringR = Math.min(H * 0.35, W * 0.24);
    var nodeR = compact ? 10 : 13;

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(isConduit ? "Clearing conduit fails (high flow)" : "Quiet vault fails (high assets)", compact ? 10 : 16, 5);

    // Draw ring edges and spokes
    var pts = [];
    for (var k = 0; k < 6; k++) {
      var ang = (k / 6) * 2 * Math.PI - Math.PI / 2;
      pts.push({ x: cx + Math.cos(ang) * ringR, y: cy + Math.sin(ang) * ringR });
    }
    // Outer ring connections
    for (var k2 = 0; k2 < 6; k2++) {
      var nxt = (k2 + 1) % 6;
      ctx.strokeStyle = (failed[k2] || failed[nxt]) ? warnCol : col;
      ctx.globalAlpha = (failed[k2] || failed[nxt]) ? 0.5 : 0.2;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(pts[k2].x, pts[k2].y); ctx.lineTo(pts[nxt].x, pts[nxt].y); ctx.stroke();
    }
    // Spokes from failed center
    for (var k3 = 0; k3 < 6; k3++) {
      ctx.strokeStyle = failed[k3] ? warnCol : blueCol;
      ctx.globalAlpha = isConduit ? 0.8 : 0.35;
      ctx.lineWidth = isConduit ? 2.6 : 1;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(pts[k3].x, pts[k3].y); ctx.stroke();
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Draw surrounding nodes
    for (var k4 = 0; k4 < 6; k4++) {
      var cNode = failed[k4] ? warnCol : okCol;
      ctx.fillStyle = cNode; ctx.globalAlpha = 0.22;
      ctx.beginPath(); ctx.arc(pts[k4].x, pts[k4].y, nodeR, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = cNode; ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Draw failed center node
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.28;
    ctx.beginPath(); ctx.arc(cx, cy, centerR, 0, 2 * Math.PI); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.fillStyle = warnCol; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "bold " + (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillText("✕", cx, cy + 0.5);

    // --- RIGHT PANEL: Load vs. Spare Capacity meter ---
    var L2 = Math.round(W * 0.68), R2 = W - (compact ? 12 : 18);
    var T2 = 28, B2 = H - 24;
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Rerouted load", L2, 5);

    var maxLoad = 45;
    var barW = Math.min(46, (R2 - L2) * 0.45);
    var bx = L2 + ((R2 - L2) - barW) / 2;
    var barH = B2 - T2;
    var loadH = barH * Math.min(1, reroutePerNode / maxLoad);
    var capY = B2 - barH * Math.min(1, spare / maxLoad);

    ctx.fillStyle = failedCount > 0 ? warnCol : okCol; ctx.globalAlpha = 0.8;
    ctx.fillRect(bx, B2 - loadH, barW, loadH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(bx, T2, barW, barH);

    // Spare capacity horizontal threshold line
    ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.setLineDash([3, 2]);
    ctx.beginPath(); ctx.moveTo(bx - 8, capY); ctx.lineTo(bx + barW + 8, capY); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = failedCount > 0 ? warnCol : okCol;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(failedCount + " of 6 frozen", bx + barW / 2, B2 + 6);

    out.textContent = (isConduit ? "small clearing conduit ($60B assets, $180B/day flow)" : "large quiet vault ($500B assets, $12B/day flow)") +
      " · rerouted load/neighbor: $" + reroutePerNode.toFixed(0) + "B vs. $" + spare +
      "B spare capacity · " + (failedCount === 0 ? "absorbed cleanly (0 cascades)" : failedCount + " of 6 counterparties frozen");
  }

  selMode.addEventListener("change", draw);
  inSpare.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
