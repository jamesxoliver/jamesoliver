(function () {
  var root = document.getElementById("delay-arith");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var rInput = document.getElementById("da-r");
  var rVal = document.getElementById("da-r-val");
  var dInput = document.getElementById("da-d");
  var dVal = document.getElementById("da-d-val");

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

    var r = parseFloat(rInput.value) / 100;
    var d = parseFloat(dInput.value) / 100;
    rVal.textContent = rInput.value + "%";
    dVal.textContent = dInput.value + "%";

    var years = 15;
    var ratio = (1 + r) / (1 + d);
    var endVal = Math.pow(ratio, years);
    var maxY = Math.max(2.5, Math.min(8, endVal * 1.15));

    var padL = 52, padR = 24, padT = 38, padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    function xOf(t) { return padL + (t / years) * pw; }
    function yOf(v) { return padT + ph - (Math.min(v, maxY) / maxY) * ph; }

    // Baseline v = 1 (consume today)
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(padL, yOf(1));
    ctx.lineTo(w - padR, yOf(1));
    ctx.strokeStyle = "#888";
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var ti = (i / 100) * years;
      var vi = Math.pow(ratio, ti);
      if (i === 0) ctx.moveTo(xOf(ti), yOf(vi));
      else ctx.lineTo(xOf(ti), yOf(vi));
    }
    var waitWins = r > d;
    ctx.strokeStyle = waitWins ? "#2d6a4f" : "#8f2d2d";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = waitWins ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(
      waitWins ? "Wait (r > d): 15-yr present value = " + endVal.toFixed(2) + "x today" : "Consume now (r <= d): 15-yr present value = " + endVal.toFixed(2) + "x today",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Waiting horizon (0 to 15 years) vs consume-today baseline (dashed = 1.0x)", padL + pw / 2, h - 12);
  }

  rInput.addEventListener("input", draw);
  dInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
