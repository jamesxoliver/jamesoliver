(function () {
  var root = document.getElementById("lossless-rec");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var rateInput = document.getElementById("lr-rate");
  var rateVal = document.getElementById("lr-rate-val");
  var leakInput = document.getElementById("lr-leak");
  var leakVal = document.getElementById("lr-leak-val");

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

    var r = parseFloat(rateInput.value) / 100;
    var leak = parseFloat(leakInput.value) / 100;
    rateVal.textContent = rateInput.value + "%";
    leakVal.textContent = leakInput.value + "%";

    var steps = 24;
    var K = 18;
    var ideal = [1];
    var phys = [1];
    for (var i = 1; i <= steps; i++) {
      ideal.push(ideal[i - 1] * (1 + r));
      var pPrev = phys[i - 1];
      var pNext = pPrev + r * pPrev * (1 - pPrev / K) - leak * pPrev;
      phys.push(Math.max(0.05, pNext));
    }

    var maxY = Math.max(25, ideal[steps]);
    var padL = 54, padR = 24, padT = 38, padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    function xOf(s) { return padL + (s / steps) * pw; }
    function yOf(v) { return padT + ph - (Math.min(v, maxY) / maxY) * ph; }

    // Axes
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Physical capacity dashed line
    if (K < maxY) {
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(padL, yOf(K));
      ctx.lineTo(w - padR, yOf(K));
      ctx.strokeStyle = "#aaa";
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Ideal lossless ledger curve
    ctx.beginPath();
    for (var j = 0; j <= steps; j++) {
      if (j === 0) ctx.moveTo(xOf(j), yOf(ideal[j]));
      else ctx.lineTo(xOf(j), yOf(ideal[j]));
    }
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Physical leaky curve
    ctx.beginPath();
    for (var k = 0; k <= steps; k++) {
      if (k === 0) ctx.moveTo(xOf(k), yOf(phys[k]));
      else ctx.lineTo(xOf(k), yOf(phys[k]));
    }
    ctx.strokeStyle = "#8f2d2d";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText(
      "Cycle 24 -> Abstract ledger: " + ideal[steps].toFixed(1) + "x   |   Physical system: " + phys[steps].toFixed(1) + "x",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Recursion cycles (n = 0 to 24)", padL + pw / 2, h - 12);
  }

  rateInput.addEventListener("input", draw);
  leakInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
