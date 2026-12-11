(function () {
  "use strict";
  var fig = document.getElementById("oxygen-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selTopo = document.getElementById("oxy-topo");
  var btnReset = document.getElementById("oxy-reset");

  var nodes = [], edges = [], knocked = {};

  function buildGraph(topo) {
    knocked = {};
    if (topo === "tree") {
      nodes = [
        { id: "src", tier: 0, x: 0.10, y: 0.50, label: "Refinery" },
        { id: "h1",  tier: 1, x: 0.36, y: 0.28, label: "Hub A" },
        { id: "h2",  tier: 1, x: 0.36, y: 0.72, label: "Hub B" },
        { id: "u1",  tier: 2, x: 0.82, y: 0.14, label: "U1" },
        { id: "u2",  tier: 2, x: 0.82, y: 0.28, label: "U2" },
        { id: "u3",  tier: 2, x: 0.82, y: 0.42, label: "U3" },
        { id: "u4",  tier: 2, x: 0.82, y: 0.58, label: "U4" },
        { id: "u5",  tier: 2, x: 0.82, y: 0.72, label: "U5" },
        { id: "u6",  tier: 2, x: 0.82, y: 0.86, label: "U6" }
      ];
      edges = [
        ["src", "h1"], ["src", "h2"],
        ["h1", "u1"], ["h1", "u2"], ["h1", "u3"],
        ["h2", "u4"], ["h2", "u5"], ["h2", "u6"]
      ];
    } else {
      nodes = [
        { id: "s1", tier: 0, x: 0.12, y: 0.26, label: "Src 1" },
        { id: "s2", tier: 0, x: 0.12, y: 0.74, label: "Src 2" },
        { id: "h1", tier: 1, x: 0.44, y: 0.22, label: "Node A" },
        { id: "h2", tier: 1, x: 0.44, y: 0.50, label: "Node B" },
        { id: "h3", tier: 1, x: 0.44, y: 0.78, label: "Node C" },
        { id: "u1", tier: 2, x: 0.82, y: 0.14, label: "U1" },
        { id: "u2", tier: 2, x: 0.82, y: 0.28, label: "U2" },
        { id: "u3", tier: 2, x: 0.82, y: 0.42, label: "U3" },
        { id: "u4", tier: 2, x: 0.82, y: 0.58, label: "U4" },
        { id: "u5", tier: 2, x: 0.82, y: 0.72, label: "U5" },
        { id: "u6", tier: 2, x: 0.82, y: 0.86, label: "U6" }
      ];
      edges = [
        ["s1", "h1"], ["s1", "h2"], ["s2", "h2"], ["s2", "h3"],
        ["h1", "h2"], ["h2", "h3"],
        ["h1", "u1"], ["h1", "u2"], ["h2", "u2"], ["h2", "u3"],
        ["h2", "u4"], ["h2", "u5"], ["h3", "u5"], ["h3", "u6"],
        ["h1", "u3"], ["h3", "u4"]
      ];
    }
  }

  function computeSupplied() {
    var adj = {};
    nodes.forEach(function (n) { adj[n.id] = []; });
    edges.forEach(function (e) {
      if (!knocked[e[0]] && !knocked[e[1]]) {
        adj[e[0]].push(e[1]);
        if (selTopo.value === "mesh") adj[e[1]].push(e[0]);
      }
    });
    var visited = {}, q = [];
    nodes.forEach(function (n) {
      if (n.tier === 0 && !knocked[n.id]) { visited[n.id] = true; q.push(n.id); }
    });
    while (q.length) {
      var cur = q.shift();
      adj[cur].forEach(function (nb) {
        if (!visited[nb]) { visited[nb] = true; q.push(nb); }
      });
    }
    return visited;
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

    var compact = W < 420;
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    var supplied = computeSupplied();
    var map = {};
    nodes.forEach(function (n) {
      map[n.id] = { x: n.x * W, y: n.y * H, node: n };
    });

    // Draw edges
    edges.forEach(function (e) {
      var a = map[e[0]], b2 = map[e[1]];
      var live = supplied[e[0]] && supplied[e[1]];
      ctx.strokeStyle = live ? okCol : col;
      ctx.globalAlpha = live ? 0.65 : 0.16;
      ctx.lineWidth = live ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Draw nodes
    var rad = compact ? 11 : 14;
    ctx.font = (compact ? "9px" : "10px") + " sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    nodes.forEach(function (n) {
      var p = map[n.id];
      var isDead = !!knocked[n.id];
      var isLive = !!supplied[n.id];
      var c = isDead ? warnCol : (isLive ? (n.tier === 0 ? blueCol : okCol) : col);

      ctx.fillStyle = dark ? "#111" : "#fff";
      ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = c; ctx.globalAlpha = isDead ? 0.25 : (isLive ? 0.2 : 0.08);
      ctx.fill();
      ctx.globalAlpha = isDead || isLive ? 1 : 0.4;
      ctx.strokeStyle = c; ctx.lineWidth = isDead ? 2.2 : 1.6;
      ctx.stroke();

      ctx.fillStyle = isDead ? warnCol : col;
      ctx.fillText(isDead ? "✕" : n.label, p.x, p.y);
      ctx.globalAlpha = 1;
    });

    var unitsTotal = 6, unitsAlive = 0, strikes = Object.keys(knocked).length;
    nodes.forEach(function (n) { if (n.tier === 2 && supplied[n.id]) unitsAlive++; });
    var offline = unitsTotal - unitsAlive;
    var pct = Math.round((unitsAlive / unitsTotal) * 100);
    out.textContent = "strikes: " + strikes + " · frontline units supplied: " + unitsAlive + " of " +
      unitsTotal + " (" + pct + "%)" +
      (strikes > 0 ? " · leverage: " + (offline / strikes).toFixed(1) + " units cut per strike" : " · click any node to cut it");
  }

  cv.style.cursor = "pointer";
  cv.addEventListener("click", function (e) {
    var b = cv.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
    var best = null, bestD = 24;
    nodes.forEach(function (n) {
      var dist = Math.hypot(mx - n.x * b.width, my - n.y * b.height);
      if (dist < bestD) { bestD = dist; best = n.id; }
    });
    if (best) {
      if (knocked[best]) delete knocked[best];
      else knocked[best] = true;
      draw();
    }
  });

  selTopo.addEventListener("change", function () { buildGraph(selTopo.value); draw(); });
  if (btnReset) btnReset.addEventListener("click", function () { knocked = {}; draw(); });
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  buildGraph(selTopo.value);
  draw();
})();
