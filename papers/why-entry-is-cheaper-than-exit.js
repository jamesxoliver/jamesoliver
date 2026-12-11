(function () {
  var root = document.getElementById("entry-exit");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var timeInput = document.getElementById("ee-time");
  var timeVal = document.getElementById("ee-time-val");
  var rateInput = document.getElementById("ee-rate");
  var rateVal = document.getElementById("ee-rate-val");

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

    var yrs = parseFloat(timeInput.value);
    var rate = parseFloat(rateInput.value);
    timeVal.textContent = yrs.toFixed(1);
    rateVal.textContent = rate < 2 ? "Low" : (rate < 3.5 ? "Medium" : "High");

    var cIn = 10;
    function exitCost(t) { return cIn + rate * 4.5 * Math.pow(t, 1.35); }
    var maxCost = 550;

    var padL = 54;
    var padR = 24;
    var padT = 36;
    var padB = 42;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    function xOf(t) { return padL + (t / 10) * pw; }
    function yOf(c) { return padT + ph - (Math.min(c, maxCost) / maxCost) * ph; }

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Entry line
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(padL, yOf(cIn));
    ctx.lineTo(w - padR, yOf(cIn));
    ctx.strokeStyle = "#2d6a4f";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);

    // Exit curve
    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var ti = (i / 100) * 10;
      var px = xOf(ti);
      var py = yOf(exitCost(ti));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#8f2d2d";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Shaded asymmetry gap up to yrs
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(cIn));
    for (var j = 0; j <= 50; j++) {
      var tj = (j / 50) * yrs;
      ctx.lineTo(xOf(tj), yOf(exitCost(tj)));
    }
    ctx.lineTo(xOf(yrs), yOf(cIn));
    ctx.closePath();
    ctx.fillStyle = "rgba(143, 45, 45, 0.16)";
    ctx.fill();

    var curExit = exitCost(yrs);
    ctx.beginPath();
    ctx.arc(xOf(yrs), yOf(curExit), 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#8f2d2d";
    ctx.fill();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText("Entry: 10 units   Exit at year " + yrs.toFixed(1) + ": " + Math.round(curExit) + " units (" + (curExit / cIn).toFixed(1) + "x entry)", padL, 18);

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Years integrated", padL + pw / 2, h - 12);
  }

  timeInput.addEventListener("input", draw);
  rateInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
