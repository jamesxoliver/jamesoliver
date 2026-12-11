(function () {
  "use strict";
  var fig = document.getElementById("wave-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inAngle = document.getElementById("wave-angle");
  var btnToggle = document.getElementById("wave-toggle");

  var spinning = false, visible = true, lastTime = null;

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var deg = +inAngle.value;
    var th = (deg * Math.PI) / 180;
    var c = Math.cos(th), s = Math.sin(th);
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var okCol = dark ? "#67c287" : "#1f7a44";

    var cy = H * 0.52;
    var R = Math.min(H * 0.34, W * 0.16);
    var cx = Math.max(R + 18, W * 0.22);

    // --- LEFT: Unit circle ---
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("Unit circle e^(iθ)", cx, 5);

    // Axes
    ctx.strokeStyle = col; ctx.globalAlpha = 0.22; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - R - 10, cy); ctx.lineTo(cx + R + 10, cy);
    ctx.moveTo(cx, cy - R - 10); ctx.lineTo(cx, cy + R + 10);
    ctx.stroke();

    // Circle outline
    ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
    ctx.globalAlpha = 1;

    var px = cx + c * R, py = cy - s * R;

    // Angle arc
    if (th > 0.02) {
      ctx.strokeStyle = blueCol; ctx.globalAlpha = 0.4; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.24, 0, -th, true); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Position vector z (blue)
    ctx.strokeStyle = blueCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

    // Perpendicular velocity vector i*z = (-sin, cos) in orange, scaled to 0.55*R so it stays inside canvas
    var vLen = R * 0.52;
    var vx = px - s * vLen, vy = py - c * vLen;
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(vx, vy); ctx.stroke();

    // Arrowhead on velocity vector
    var angV = Math.atan2(vy - py, vx - px);
    ctx.fillStyle = warnCol;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx - 7 * Math.cos(angV - 0.42), vy - 7 * Math.sin(angV - 0.42));
    ctx.lineTo(vx - 7 * Math.cos(angV + 0.42), vy - 7 * Math.sin(angV + 0.42));
    ctx.closePath(); ctx.fill();

    // Right-angle marker at (px, py)
    var sq = 6;
    var rx = -c * sq, ry = s * sq;   // inward along radius
    var tx = -s * sq, ty = -c * sq;  // along velocity
    ctx.strokeStyle = col; ctx.globalAlpha = 0.5; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px + rx, py + ry);
    ctx.lineTo(px + rx + tx, py + ry + ty);
    ctx.lineTo(px + tx, py + ty);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Point dot
    ctx.fillStyle = blueCol;
    ctx.beginPath(); ctx.arc(px, py, 4, 0, 2 * Math.PI); ctx.fill();

    // --- RIGHT: Sine wave unrolling from 0 to 2π ---
    var L2 = cx + R + (compact ? 22 : 34), R2 = W - (compact ? 12 : 18);
    var waveW = R2 - L2;
    function Xw(a) { return L2 + waveW * (a / (2 * Math.PI)); }
    function Yw(v) { return cy - v * R; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Side view: sin θ", L2, 5);

    // Wave axes
    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L2, cy); ctx.lineTo(R2, cy);
    ctx.moveTo(L2, cy - R - 8); ctx.lineTo(L2, cy + R + 8);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Full sine wave ghost
    ctx.strokeStyle = okCol; ctx.globalAlpha = 0.25; ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (var i = 0; i <= 120; i++) {
      var a = (i / 120) * 2 * Math.PI;
      if (i === 0) ctx.moveTo(Xw(a), Yw(Math.sin(a)));
      else ctx.lineTo(Xw(a), Yw(Math.sin(a)));
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Active traced sine wave up to th
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    var steps = Math.max(2, Math.round((th / (2 * Math.PI)) * 120));
    for (var j = 0; j <= steps; j++) {
      var a2 = (j / steps) * th;
      if (j === 0) ctx.moveTo(Xw(a2), Yw(Math.sin(a2)));
      else ctx.lineTo(Xw(a2), Yw(Math.sin(a2)));
    }
    ctx.stroke();

    // Horizontal projection dashed line from circle point to wave point
    var wx = Xw(th), wy = Yw(s);
    ctx.strokeStyle = okCol; ctx.globalAlpha = 0.6; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(wx, wy); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Wave dot
    ctx.fillStyle = okCol;
    ctx.beginPath(); ctx.arc(wx, wy, 4.5, 0, 2 * Math.PI); ctx.fill();

    // Bottom labels
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textBaseline = "top";
    ctx.textAlign = "left"; ctx.fillText("0", L2, cy + R + 8);
    ctx.textAlign = "center"; ctx.fillText("π", Xw(Math.PI), cy + R + 8);
    ctx.textAlign = "right"; ctx.fillText("2π", R2, cy + R + 8);
    ctx.globalAlpha = 1;

    var cStr = (c >= 0 ? "" : "−") + Math.abs(c).toFixed(2);
    var sStr = (s >= 0 ? "+" : "−") + " " + Math.abs(s).toFixed(2) + "i";
    out.textContent = "θ = " + Math.round(deg) + "° (" + (th / Math.PI).toFixed(2) + "π rad) · z = " +
      cStr + " " + sStr + " · height sin θ = " + s.toFixed(2) + ", velocity cos θ = " + c.toFixed(2);
  }

  function tick(now) {
    if (!spinning) { lastTime = null; return; }
    if (visible && !document.hidden) {
      if (lastTime !== null) {
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        var next = (+inAngle.value + dt * 60) % 360;
        inAngle.value = String(Math.round(next));
        draw();
      }
      lastTime = now;
    } else {
      lastTime = null;
    }
    requestAnimationFrame(tick);
  }

  if (btnToggle) {
    btnToggle.addEventListener("click", function () {
      spinning = !spinning;
      btnToggle.textContent = spinning ? "Pause" : "Spin";
      if (spinning) { lastTime = null; requestAnimationFrame(tick); }
    });
  }
  inAngle.addEventListener("input", function () {
    if (spinning) { spinning = false; if (btnToggle) btnToggle.textContent = "Spin"; }
    draw();
  });
  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(cv);
  }
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
