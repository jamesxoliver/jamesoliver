(function () {
  var root = document.getElementById("corr-indep");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var shockInput = document.getElementById("ci-shock");
  var shockVal = document.getElementById("ci-shock-val");

  // Deterministic pseudo-random independent samples
  var pts = [];
  var seed = 42;
  function randn() {
    var u = 0, v = 0;
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    u = (seed + 1) / 4294967297;
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    v = (seed + 1) / 4294967297;
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  for (var i = 0; i < 140; i++) {
    pts.push({ ea: randn(), eb: randn(), s: randn() });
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

    var beta = (parseFloat(shockInput.value) / 100) * 3.0;
    shockVal.textContent = shockInput.value + "%";

    var xs = [], ys = [];
    var mx = 0, my = 0;
    for (var i = 0; i < pts.length; i++) {
      var x = pts[i].ea + beta * pts[i].s;
      var y = pts[i].eb + beta * pts[i].s;
      xs.push(x); ys.push(y);
      mx += x; my += y;
    }
    mx /= pts.length; my /= pts.length;

    var num = 0, dx2 = 0, dy2 = 0;
    for (var j = 0; j < pts.length; j++) {
      var dx = xs[j] - mx, dy = ys[j] - my;
      num += dx * dy; dx2 += dx * dx; dy2 += dy * dy;
    }
    var corr = num / Math.sqrt(dx2 * dy2);

    var padL = 48, padR = 24, padT = 38, padB = 38;
    var pw = w - padL - padR;
    var ph = h - padT - padB;
    var lim = 7.5;

    function xOf(v) { return padL + ((v + lim) / (2 * lim)) * pw; }
    function yOf(v) { return padT + ph - ((v + lim) / (2 * lim)) * ph; }

    // Crosshairs
    ctx.strokeStyle = "#e2e2e2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(xOf(0), padT); ctx.lineTo(xOf(0), padT + ph);
    ctx.moveTo(padL, yOf(0)); ctx.lineTo(padL + pw, yOf(0));
    ctx.stroke();

    ctx.strokeStyle = "#1a1a1a";
    ctx.strokeRect(padL, padT, pw, ph);

    for (var k = 0; k < pts.length; k++) {
      var px = xOf(Math.max(-lim, Math.min(lim, xs[k])));
      var py = yOf(Math.max(-lim, Math.min(lim, ys[k])));
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = corr > 0.6 ? "rgba(143,45,45,0.75)" : "rgba(43,92,143,0.72)";
      ctx.fill();
    }

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = corr > 0.6 ? "#8f2d2d" : "#2b5c8f";
    ctx.textAlign = "left";
    ctx.fillText("Measured correlation r = " + corr.toFixed(2) + (corr > 0.6 ? "  (diversification collapsed)" : "  (appears uncorrelated)"), padL, 20);

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Asset A return vs Asset B return", padL + pw / 2, h - 10);
  }

  shockInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
