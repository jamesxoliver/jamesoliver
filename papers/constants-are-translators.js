(function () {
  var root = document.getElementById("const-trans");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var stepsInput = document.getElementById("ct-steps");
  var stepsVal = document.getElementById("ct-steps-val");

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

    var n = parseInt(stepsInput.value, 10);
    stepsVal.textContent = n;

    // Left panel: inscribed n-gon approximating pi
    var lcx = w * 0.26;
    var lcy = h * 0.54;
    var rad = 74;

    ctx.beginPath();
    ctx.arc(lcx, lcy, rad, 0, Math.PI * 2);
    ctx.strokeStyle = "#cccccc";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    for (var i = 0; i <= n; i++) {
      var ang = (i / n) * Math.PI * 2 - Math.PI / 2;
      var px = lcx + Math.cos(ang) * rad;
      var py = lcy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    var piEst = n * Math.sin(Math.PI / n);
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "center";
    ctx.fillText("Line -> Circle: pi", lcx, 24);
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#2b5c8f";
    ctx.fillText("n=" + n + " edges -> " + piEst.toFixed(4) + " (pi = 3.1416)", lcx, h - 18);

    // Divider
    ctx.strokeStyle = "#e5e5e5";
    ctx.beginPath();
    ctx.moveTo(w * 0.52, 16);
    ctx.lineTo(w * 0.52, h - 16);
    ctx.stroke();

    // Right panel: (1 + 1/n)^n converging to e
    var rx0 = w * 0.58;
    var rw = w * 0.37;
    var ry0 = 46;
    var rh = h - 94;

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx0, ry0);
    ctx.lineTo(rx0, ry0 + rh);
    ctx.lineTo(rx0 + rw, ry0 + rh);
    ctx.stroke();

    // e asymptote line
    var eVal = Math.E;
    var yE = ry0 + rh - ((eVal - 2) / 0.85) * rh;
    ctx.beginPath();
    ctx.setLineDash([4, 3]);
    ctx.moveTo(rx0, yE);
    ctx.lineTo(rx0 + rw, yE);
    ctx.strokeStyle = "#888";
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    for (var k = 1; k <= 60; k++) {
      var v = Math.pow(1 + 1 / k, k);
      var xk = rx0 + ((k - 1) / 59) * rw;
      var yk = ry0 + rh - ((v - 2) / 0.85) * rh;
      if (k === 1) ctx.moveTo(xk, yk);
      else ctx.lineTo(xk, yk);
    }
    ctx.strokeStyle = "#2d6a4f";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    var curE = Math.pow(1 + 1 / n, n);
    var dotX = rx0 + ((n - 1) / 59) * rw;
    var dotY = ry0 + rh - ((curE - 2) / 0.85) * rh;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#2d6a4f";
    ctx.fill();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "center";
    ctx.fillText("Discrete -> Continuous: e", rx0 + rw / 2, 24);
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#2d6a4f";
    ctx.fillText("(1+1/" + n + ")^" + n + " = " + curE.toFixed(4) + " (e = 2.7183)", rx0 + rw / 2, h - 18);
  }

  stepsInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
