(function () {
  var root = document.getElementById("loss-recovery");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var lossInput = document.getElementById("lr-loss");
  var lossVal = document.getElementById("lr-loss-val");
  var rateInput = document.getElementById("lr-rate");
  var rateVal = document.getElementById("lr-rate-val");

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 310;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var L = parseFloat(lossInput.value) / 100;
    var r = parseFloat(rateInput.value) / 100;
    lossVal.textContent = lossInput.value + "%";
    rateVal.textContent = rateInput.value + "%";

    var G = L / (1 - L);
    var years = Math.log(1 / (1 - L)) / Math.log(1 + r);

    var padL = 56;
    var padR = 24;
    var padT = 36;
    var padB = 44;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var maxG = 9.0; // 900%

    function xOf(l) { return padL + (l / 0.92) * plotW; }
    function yOf(g) { return padT + plotH - (Math.min(g, maxG) / maxG) * plotH; }

    // Grid lines
    ctx.strokeStyle = "#ebebeb";
    ctx.lineWidth = 1;
    for (var gTick = 0; gTick <= 9; gTick += 3) {
      var gy = yOf(gTick);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      ctx.fillStyle = "#666";
      ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(Math.round(gTick * 100) + "%", padL - 8, gy);
    }

    for (var lTick = 0; lTick <= 0.9; lTick += 0.25) {
      var lx = xOf(lTick);
      ctx.fillStyle = "#666";
      ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(Math.round(lTick * 100) + "%", lx, padT + plotH + 8);
    }

    // Axes
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(w - padR, padT + plotH);
    ctx.stroke();

    // 1:1 dashed symmetry line
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(xOf(0), yOf(0));
    ctx.lineTo(xOf(0.9), yOf(0.9));
    ctx.strokeStyle = "#999";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // G = L / (1 - L) curve
    ctx.beginPath();
    for (var i = 0; i <= 180; i++) {
      var li = (i / 180) * 0.9;
      var gi = li / (1 - li);
      var px = xOf(li);
      var py = yOf(gi);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#8f2d2d";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Active point
    var ax = xOf(L);
    var ay = yOf(G);
    ctx.beginPath();
    ctx.setLineDash([3, 3]);
    ctx.moveTo(ax, padT + plotH);
    ctx.lineTo(ax, ay);
    ctx.lineTo(padL, ay);
    ctx.strokeStyle = "rgba(143,45,45,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#8f2d2d";
    ctx.fill();

    // Readout
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      "Loss: " + Math.round(L * 100) + "%   Required gain: +" + Math.round(G * 100) + "%   Break-even time: " + years.toFixed(1) + " yrs",
      padL,
      10
    );

    // Axis title
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Fractional loss (L)", padL + plotW / 2, h - 14);
  }

  lossInput.addEventListener("input", draw);
  rateInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
