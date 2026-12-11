(function () {
  var root = document.getElementById("synth-collapse");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var rateInput = document.getElementById("sc-rate");
  var rateVal = document.getElementById("sc-rate-val");
  var startInput = document.getElementById("sc-start");
  var startVal = document.getElementById("sc-start-val");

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

    var k = parseFloat(rateInput.value) / 100;
    var s0Pct = parseFloat(startInput.value) / 100;
    rateVal.textContent = rateInput.value + "%";
    startVal.textContent = startInput.value + "%";

    var A0 = 100 * (1 - s0Pct);
    var S0 = 100 * s0Pct;
    var L = 12; // linear human addition per year
    var maxT = 10;

    function authShare(t) {
      var A = A0 + L * t;
      var S = S0 * Math.exp(k * t);
      return A / (A + S);
    }

    var padL = 52, padR = 24, padT = 38, padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    function xOf(t) { return padL + (t / maxT) * pw; }
    function yOf(f) { return padT + ph - f * ph; }

    // 50% crossing line
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(padL, yOf(0.5));
    ctx.lineTo(w - padR, yOf(0.5));
    ctx.strokeStyle = "#999";
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Fill authentic area
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(0));
    var crossT = null;
    for (var i = 0; i <= 120; i++) {
      var ti = (i / 120) * maxT;
      var fi = authShare(ti);
      if (crossT === null && fi < 0.5) crossT = ti;
      ctx.lineTo(xOf(ti), yOf(fi));
    }
    ctx.lineTo(xOf(maxT), yOf(0));
    ctx.closePath();
    ctx.fillStyle = "rgba(45, 106, 79, 0.16)";
    ctx.fill();

    // Curve
    ctx.beginPath();
    for (var j = 0; j <= 120; j++) {
      var tj = (j / 120) * maxT;
      var fj = authShare(tj);
      if (j === 0) ctx.moveTo(xOf(tj), yOf(fj));
      else ctx.lineTo(xOf(tj), yOf(fj));
    }
    ctx.strokeStyle = "#2d6a4f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    var endPct = (authShare(maxT) * 100).toFixed(1);
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(
      "Authentic share drops below 50% in " + (crossT ? crossT.toFixed(1) + " yrs" : ">10 yrs") + "   (year 10: " + endPct + "%)",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Years elapsed (linear human output vs exponential synthetic output)", padL + pw / 2, h - 12);
  }

  rateInput.addEventListener("input", draw);
  startInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
