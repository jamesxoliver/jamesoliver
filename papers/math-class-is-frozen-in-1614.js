(function () {
  var root = document.getElementById("log-linear");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var rateInput = document.getElementById("ll-rate");
  var rateVal = document.getElementById("ll-rate-val");
  var scaleInput = document.getElementById("ll-scale");
  var scaleVal = document.getElementById("ll-scale-val");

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

    var r = parseFloat(rateInput.value) / 100;
    var blend = parseFloat(scaleInput.value) / 100; // 0 = linear, 1 = log
    rateVal.textContent = rateInput.value + "%";
    scaleVal.textContent = blend === 0 ? "Linear" : (blend === 1 ? "Logarithmic" : Math.round(blend * 100) + "% Log");

    var steps = 20;
    var maxV = Math.pow(1 + r, steps);
    var maxLog = Math.log(maxV);

    var padL = 54, padR = 24, padT = 36, padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    ctx.beginPath();
    for (var i = 0; i <= steps; i++) {
      var val = Math.pow(1 + r, i);
      var linNorm = (val - 1) / Math.max(0.0001, maxV - 1);
      var logNorm = Math.log(val) / Math.max(0.0001, maxLog);
      var yNorm = (1 - blend) * linNorm + blend * logNorm;
      var x = padL + (i / steps) * pw;
      var y = padT + ph - yNorm * ph;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = blend > 0.5 ? "#2d6a4f" : "#8f2d2d";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText(
      "After 20 steps at +" + Math.round(r * 100) + "%: " + maxV.toFixed(1) + "x   (" + (blend > 0.8 ? "straight line in log space" : "hockey stick in linear space") + ")",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Compounding step (n = 0 to 20)", padL + pw / 2, h - 12);
  }

  rateInput.addEventListener("input", draw);
  scaleInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
