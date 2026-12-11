(function () {
  var root = document.getElementById("envelope-fig");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var shiftInput = document.getElementById("ev-shift");
  var shiftVal = document.getElementById("ev-shift-val");
  var spreadInput = document.getElementById("ev-spread");
  var spreadVal = document.getElementById("ev-spread-val");

  function erfc(x) {
    // Abramowitz & Stegun 7.1.26 approximation
    var z = Math.abs(x);
    var t = 1 / (1 + 0.5 * z);
    var ans = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 +
      t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 +
      t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? ans : 2 - ans;
  }

  function pdf(x, mu, sig) {
    var z = (x - mu) / sig;
    return Math.exp(-0.5 * z * z) / (sig * Math.sqrt(2 * Math.PI));
  }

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

    var dMu = parseFloat(shiftInput.value);
    var sig = parseFloat(spreadInput.value);
    shiftVal.textContent = dMu.toFixed(1);
    spreadVal.textContent = sig.toFixed(2);

    var thresh = 2.326; // 1% tail (1-in-100 year) on N(0,1)
    var baseProb = 0.5 * erfc(thresh / Math.SQRT2);
    var newProb = 0.5 * erfc((thresh - dMu) / (sig * Math.SQRT2));
    var mult = newProb / baseProb;

    var padL = 28;
    var padR = 24;
    var padT = 40;
    var padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;
    var minX = -4, maxX = 6;
    var maxY = 0.44;

    function xOf(x) { return padL + ((x - minX) / (maxX - minX)) * pw; }
    function yOf(y) { return padT + ph - (y / maxY) * ph; }

    // Fill extreme tail x > thresh under shifted curve
    ctx.beginPath();
    ctx.moveTo(xOf(thresh), yOf(0));
    for (var i = 0; i <= 80; i++) {
      var xi = thresh + (i / 80) * (maxX - thresh);
      ctx.lineTo(xOf(xi), yOf(pdf(xi, dMu, sig)));
    }
    ctx.lineTo(xOf(maxX), yOf(0));
    ctx.closePath();
    ctx.fillStyle = "rgba(184, 58, 45, 0.30)";
    ctx.fill();

    // Baseline N(0,1) dashed
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    for (var j = 0; j <= 160; j++) {
      var xj = minX + (j / 160) * (maxX - minX);
      var yj = pdf(xj, 0, 1);
      if (j === 0) ctx.moveTo(xOf(xj), yOf(yj));
      else ctx.lineTo(xOf(xj), yOf(yj));
    }
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);

    // Shifted N(dMu, sig)
    ctx.beginPath();
    for (var k = 0; k <= 160; k++) {
      var xk = minX + (k / 160) * (maxX - minX);
      var yk = pdf(xk, dMu, sig);
      if (k === 0) ctx.moveTo(xOf(xk), yOf(yk));
      else ctx.lineTo(xOf(xk), yOf(yk));
    }
    ctx.strokeStyle = "#8f2d2d";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Threshold vertical line
    ctx.beginPath();
    ctx.moveTo(xOf(thresh), padT);
    ctx.lineTo(xOf(thresh), padT + ph);
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Baseline axis
    ctx.beginPath();
    ctx.moveTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.strokeStyle = "#1a1a1a";
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = mult > 3 ? "#8f2d2d" : "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText(
      "Extreme tail (>2.33 sigma): " + (newProb * 100).toFixed(1) + "%  (" + mult.toFixed(1) + "x more frequent than baseline)",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("1-in-100-yr threshold", xOf(thresh), h - 12);
  }

  shiftInput.addEventListener("input", draw);
  spreadInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
