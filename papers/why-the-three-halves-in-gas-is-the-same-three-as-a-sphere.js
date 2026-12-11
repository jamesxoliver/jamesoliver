(function () {
  var root = document.getElementById("radial-scale");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var dimInput = document.getElementById("rs-dim");
  var dimVal = document.getElementById("rs-dim-val");
  var alphaInput = document.getElementById("rs-alpha");
  var alphaVal = document.getElementById("rs-alpha-val");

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

    var d = parseInt(dimInput.value, 10);
    var a = parseFloat(alphaInput.value);
    dimVal.textContent = d;
    alphaVal.textContent = a.toFixed(1);

    var exp = d / a;

    var padL = 56;
    var padR = 24;
    var padT = 40;
    var padB = 42;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    // Plot Omega(E) = (E/E_max)^(d/a) for E in [0, 2] normalized so E=1 -> 1
    var maxY = Math.pow(2, exp);
    var capY = Math.max(4, maxY);

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Reference linear curve E^1
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    for (var i = 0; i <= 100; i++) {
      var e = (i / 100) * 2;
      var x = padL + (e / 2) * pw;
      var y = padT + ph - (e / capY) * ph;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#999";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // Active curve E^(d/a)
    ctx.beginPath();
    for (var j = 0; j <= 120; j++) {
      var ej = (j / 120) * 2;
      var val = Math.pow(ej, exp);
      var xj = padL + (ej / 2) * pw;
      var yj = padT + ph - (val / capY) * ph;
      if (j === 0) ctx.moveTo(xj, yj);
      else ctx.lineTo(xj, yj);
    }
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Label physical match
    var match = "General scaling E^(" + exp.toFixed(2) + ")";
    if (d === 3 && a === 2) match = "3D ideal monatomic gas: U = (3/2) N kT";
    else if (d === 3 && a === 1) match = "3D photon / ultra-relativistic gas: U = 3 N kT";
    else if (d === 2 && a === 2) match = "2D surface gas: U = (2/2) N kT = N kT";
    else if (d === 1 && a === 2) match = "1D wire gas: U = (1/2) N kT";

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText("d / alpha = " + d + " / " + a.toFixed(1) + " = " + exp.toFixed(2) + "   (" + match + ")", padL, 20);

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Energy E (doubling E multiplies accessible volume by " + Math.pow(2, exp).toFixed(2) + "x)", padL + pw / 2, h - 12);
  }

  dimInput.addEventListener("input", draw);
  alphaInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
