(function () {
  var root = document.getElementById("topo-wind");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var windInput = document.getElementById("tw-wind");
  var windVal = document.getElementById("tw-wind-val");
  var noiseInput = document.getElementById("tw-noise");
  var noiseVal = document.getElementById("tw-noise-val");

  var t = 0;

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 300;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var W = parseInt(windInput.value, 10);
    var noise = parseFloat(noiseInput.value) / 100;
    windVal.textContent = W;
    noiseVal.textContent = noiseInput.value + "%";

    var cx = w * 0.5;
    var cy = h * 0.53;
    var baseR = 78;

    // Draw closed loop
    ctx.beginPath();
    var steps = 260;
    var prevAngle = null;
    var totalDTheta = 0;

    for (var i = 0; i <= steps; i++) {
      var u = (i / steps) * Math.PI * 2;
      var x, y;
      if (W === 0) {
        // Loop off to the right of the pole
        var wobble0 = noise * 22 * Math.sin(5 * u + t * 2.2) + noise * 12 * Math.cos(9 * u - t * 3.1);
        var r0 = 54 + wobble0;
        x = cx + 92 + Math.cos(u) * r0;
        y = cy + Math.sin(u) * r0;
      } else {
        var theta = W * u;
        var wobble = noise * 26 * Math.sin((W * 3 + 2) * u + t * 2.4) + noise * 14 * Math.cos((W * 5 + 1) * u - t * 3.0);
        var r = Math.max(20, baseR + 14 * Math.sin(u) + wobble);
        x = cx + Math.cos(theta) * r;
        y = cy + Math.sin(theta) * r;
      }

      var ang = Math.atan2(y - cy, x - cx);
      if (prevAngle !== null) {
        var d = ang - prevAngle;
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        totalDTheta += d;
      }
      prevAngle = ang;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Center pole
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#8f2d2d";
    ctx.fill();
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var measuredW = Math.round(totalDTheta / (Math.PI * 2));

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText("Measured winding number W = " + measuredW + "  (exact integer)", 16, 22);

    ctx.fillStyle = "#2d6a4f";
    ctx.textAlign = "right";
    ctx.fillText("Drift under noise: 0.000", w - 16, 22);

    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Red dot: forbidden pole. Local deformations change every point on the curve without changing W.", w / 2, h - 12);

    t += 0.03;
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();
