(function () {
  var root = document.getElementById("upstream-dec");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var noiseInput = document.getElementById("ud-noise");
  var noiseVal = document.getElementById("ud-noise-val");
  var modeInput = document.getElementById("ud-mode");
  var modeVal = document.getElementById("ud-mode-val");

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

    var spike = parseFloat(noiseInput.value) / 100;
    var upstream = parseInt(modeInput.value, 10) === 1;
    noiseVal.textContent = noiseInput.value + "%";
    modeVal.textContent = upstream ? "Upstream pre-commitment" : "Live mid-effort voting";

    var padL = 50, padR = 24, padT = 38, padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    // Net perceived motivation over progress x in [0, 1]
    // True payoff grows at end; pain peaks around x = 0.52
    function feltNet(x) {
      var reward = 0.35 + 0.65 * Math.pow(x, 2.2);
      var pain = spike * 1.15 * Math.exp(-Math.pow((x - 0.52) / 0.18, 2));
      return reward - pain;
    }

    var minY = -0.8, maxY = 1.1;
    function xOf(x) { return padL + x * pw; }
    function yOf(v) { return padT + ph - ((v - minY) / (maxY - minY)) * ph; }

    // Zero quit line
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(padL, yOf(0));
    ctx.lineTo(w - padR, yOf(0));
    ctx.strokeStyle = "#888";
    ctx.stroke();
    ctx.setLineDash([]);

    // Axes
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Find first quit point where feltNet < 0
    var quitX = null;
    ctx.beginPath();
    for (var i = 0; i <= 120; i++) {
      var xi = i / 120;
      var vi = feltNet(xi);
      if (quitX === null && vi < 0) quitX = xi;
      if (i === 0) ctx.moveTo(xOf(xi), yOf(vi));
      else ctx.lineTo(xOf(xi), yOf(vi));
    }
    var failed = !upstream && quitX !== null;
    ctx.strokeStyle = failed ? "#8f2d2d" : "#2d6a4f";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    if (failed) {
      ctx.beginPath();
      ctx.arc(xOf(quitX), yOf(0), 6, 0, Math.PI * 2);
      ctx.fillStyle = "#8f2d2d";
      ctx.fill();
      ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillStyle = "#8f2d2d";
      ctx.textAlign = "left";
      ctx.fillText("Quits here (" + Math.round(quitX * 100) + "%)", xOf(quitX) + 8, yOf(0) - 8);
    }

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = failed ? "#8f2d2d" : "#2d6a4f";
    ctx.textAlign = "left";
    ctx.fillText(
      failed ? "Aborted mid-effort when temporary pain crossed zero" : "Completed: rode through the trough to the payoff",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Progress from start (0%) to completion (100%)", padL + pw / 2, h - 12);
  }

  noiseInput.addEventListener("input", draw);
  modeInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
