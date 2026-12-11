// Shape figure for The Area-Energy Principle (Corollaries 2 and 4).
// One fixed volume is drawn as an oblate spheroid beside a dashed equal-volume
// sphere reference, with perpendicular exchange flux ticks scaling with surface area.
(function () {
  "use strict";
  var fig = document.getElementById("shape-figure");
  if (!fig) return;
  var canvas = fig.querySelector("canvas"), slider = fig.querySelector("input"), out = fig.querySelector("output");
  var ctx = canvas.getContext("2d");

  function axes(aspect) { var c = Math.pow(aspect, -2 / 3); return { a: aspect * c, c: c }; }
  function surfaceOverSphere(aspect) {
    if (aspect < 1.0001) return 1;
    var s = axes(aspect), e = Math.sqrt(1 - (s.c * s.c) / (s.a * s.a));
    var S = 2 * Math.PI * s.a * s.a + Math.PI * (s.c * s.c / e) * Math.log((1 + e) / (1 - e));
    return S / (4 * Math.PI);
  }
  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var aspect = Math.pow(10, slider.value / 100), s = axes(aspect), ratio = surfaceOverSphere(aspect);
    var w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var dark = isDark();
    var col = (getComputedStyle(fig).color.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).join(",");
    var fluxCol = dark ? "#ff8a4c" : "#d65a1f";
    var unit = Math.min((w / 2 - 22) / 10, (h / 2 - 22) / 1);
    var cx = w / 2, cy = h / 2;

    // Equal-volume unit sphere reference (dashed circle)
    ctx.save();
    ctx.strokeStyle = "rgba(" + col + ",0.28)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, unit, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();

    // Morphing equal-volume spheroid
    var rx = s.a * unit, ry = Math.max(s.c * unit, 1.2);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(" + col + ",0.14)"; ctx.fill();
    ctx.strokeStyle = "rgba(" + col + ",0.88)"; ctx.lineWidth = 1.4; ctx.stroke();

    // Exchange flux ticks perpendicular to the boundary (count scales with surface ratio)
    var count = Math.min(64, Math.max(8, Math.round(8 * Math.sqrt(ratio))));
    ctx.strokeStyle = fluxCol;
    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.78;
    for (var i = 0; i < count; i++) {
      var th = (i / count) * 2 * Math.PI;
      var px = cx + rx * Math.cos(th), py = cy + ry * Math.sin(th);
      // Outward normal to ellipse (cos/rx, sin/ry)
      var nx = Math.cos(th) / rx, ny = Math.sin(th) / ry;
      var nl = Math.hypot(nx, ny) || 1;
      nx /= nl; ny /= nl;
      var tick = 9;
      ctx.beginPath();
      ctx.moveTo(px + nx * 2, py + ny * 2);
      ctx.lineTo(px + nx * (2 + tick), py + ny * (2 + tick));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    var a = aspect < 10 ? aspect.toFixed(1) : Math.round(aspect);
    out.textContent = aspect < 1.0001
      ? "a sphere: the least surface this volume can have (1.00× exchange)"
      : a + " times as wide as thick: " + ratio.toFixed(ratio < 10 ? 2 : 1) + " times the surface of the equal-volume sphere";
  }

  slider.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
