(function () {
  var root = document.getElementById("clarity-vec");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var fInput = document.getElementById("cv-force");
  var fVal = document.getElementById("cv-force-val");
  var aInput = document.getElementById("cv-angle");
  var aVal = document.getElementById("cv-angle-val");

  function drawArrow(x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.4), y2 - head * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.4), y2 - head * Math.sin(ang + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 295;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var F = parseFloat(fInput.value);
    var deg = parseFloat(aInput.value);
    var rad = (deg * Math.PI) / 180;
    fVal.textContent = F;
    aVal.textContent = deg;

    var useful = F * Math.cos(rad);
    var ox = w * 0.44;
    var oy = h * 0.72;
    var scale = 1.65;

    // True constraint axis
    ctx.strokeStyle = "#ccc";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(40, oy);
    ctx.lineTo(w - 30, oy);
    ctx.stroke();

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "right";
    ctx.fillText("True binding constraint ->", w - 32, oy + 16);

    // Force vector
    var fx = ox + F * scale * Math.cos(rad);
    var fy = oy - F * scale * Math.sin(rad);
    drawArrow(ox, oy, fx, fy, "#2b5c8f", 2.6);

    // Dashed drop line
    ctx.beginPath();
    ctx.setLineDash([4, 3]);
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx, oy);
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // Useful work projection
    if (Math.abs(useful) > 2) {
      drawArrow(ox, oy, ox + useful * scale, oy, useful >= 0 ? "#2d6a4f" : "#8f2d2d", 3.4);
    }

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = useful > 0 ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(
      "Force F = " + F + "   Alignment = " + deg + " deg   Useful work F cos(theta) = " + useful.toFixed(1),
      16,
      20
    );
  }

  fInput.addEventListener("input", draw);
  aInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
