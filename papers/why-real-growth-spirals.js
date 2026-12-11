(function () {
  var root = document.getElementById("helix-growth");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var aInput = document.getElementById("hg-a");
  var aVal = document.getElementById("hg-a-val");
  var bInput = document.getElementById("hg-b");
  var bVal = document.getElementById("hg-b-val");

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

    var a = parseFloat(aInput.value);
    var b = parseFloat(bInput.value);
    aVal.textContent = a.toFixed(2);
    bVal.textContent = b.toFixed(1);

    var maxT = 10;
    var maxR = Math.max(1.2, Math.exp(Math.max(0, a) * maxT));

    // Left: spiral in complex plane
    var cx = w * 0.25;
    var cy = h * 0.54;
    var rad = Math.min(95, w * 0.18);

    ctx.strokeStyle = "#e6e6e6";
    ctx.beginPath();
    ctx.moveTo(cx - rad, cy); ctx.lineTo(cx + rad, cy);
    ctx.moveTo(cx, cy - rad); ctx.lineTo(cx, cy + rad);
    ctx.stroke();

    ctx.beginPath();
    for (var i = 0; i <= 300; i++) {
      var t = (i / 300) * maxT;
      var r = Math.exp(a * t) / maxR * rad;
      var x = cx + r * Math.cos(b * t);
      var y = cy - r * Math.sin(b * t);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = a >= 0 ? "#2d6a4f" : "#8f2d2d";
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Right: side projection Re(z(t)) = e^(at) cos(bt)
    var rx0 = w * 0.52;
    var rw = w * 0.44;
    var rcy = h * 0.54;
    var amp = 92;

    ctx.strokeStyle = "#e0e0e0";
    ctx.beginPath();
    ctx.moveTo(rx0, rcy); ctx.lineTo(rx0 + rw, rcy);
    ctx.stroke();

    // Envelope +/- e^(at)
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#999";
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      for (var j = 0; j <= 120; j++) {
        var tj = (j / 120) * maxT;
        var ej = (Math.exp(a * tj) / maxR) * amp * s;
        var xj = rx0 + (tj / maxT) * rw;
        if (j === 0) ctx.moveTo(xj, rcy - ej);
        else ctx.lineTo(xj, rcy - ej);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.beginPath();
    for (var k = 0; k <= 300; k++) {
      var tk = (k / 300) * maxT;
      var val = (Math.exp(a * tk) / maxR) * Math.cos(b * tk) * amp;
      var xk = rx0 + (tk / maxT) * rw;
      if (k === 0) ctx.moveTo(xk, rcy - val);
      else ctx.lineTo(xk, rcy - val);
    }
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "center";
    ctx.fillText("Spiral: e^((a + bi)t)", cx, 22);
    ctx.fillText("Side view: e^(at) cos(bt)", rx0 + rw / 2, 22);
  }

  aInput.addEventListener("input", draw);
  bInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
