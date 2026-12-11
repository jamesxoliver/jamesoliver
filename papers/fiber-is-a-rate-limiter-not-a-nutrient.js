(function () {
  var root = document.getElementById("fiber-rate");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var fiberInput = document.getElementById("fr-fiber");
  var fiberVal = document.getElementById("fr-fiber-val");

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

    var f = parseFloat(fiberInput.value) / 100;
    fiberVal.textContent = fiberInput.value + "%";

    // Gamma-like pulse with constant total area = 1: rate(t) = (t / tau^2) * exp(-t / tau)
    // Peak value = 1 / (e * tau). Higher fiber -> larger tau -> lower peak, same total sugar.
    var tau = 0.22 + f * 0.95; // hours
    var rMax = 0.72; // processing ceiling

    var padL = 52;
    var padR = 24;
    var padT = 36;
    var padB = 42;
    var pw = w - padL - padR;
    var ph = h - padT - padB;
    var maxT = 4.5; // hours
    var maxRate = 1.8;

    function xOf(t) { return padL + (t / maxT) * pw; }
    function yOf(r) { return padT + ph - (Math.min(r, maxRate) / maxRate) * ph; }

    // Overflow fill above rMax
    ctx.beginPath();
    var hasOverflow = false;
    var steps = 200;
    for (var i = 0; i <= steps; i++) {
      var ti = (i / steps) * maxT;
      var ri = (ti / (tau * tau)) * Math.exp(-ti / tau);
      var xi = xOf(ti);
      if (ri > rMax) {
        if (!hasOverflow) {
          ctx.moveTo(xi, yOf(rMax));
          hasOverflow = true;
        }
        ctx.lineTo(xi, yOf(ri));
      } else if (hasOverflow) {
        ctx.lineTo(xi, yOf(rMax));
        hasOverflow = false;
      }
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(184, 58, 45, 0.25)";
    ctx.fill();

    // Curve
    ctx.beginPath();
    for (var j = 0; j <= steps; j++) {
      var tj = (j / steps) * maxT;
      var rj = (tj / (tau * tau)) * Math.exp(-tj / tau);
      var xj = xOf(tj);
      var yj = yOf(rj);
      if (j === 0) ctx.moveTo(xj, yj);
      else ctx.lineTo(xj, yj);
    }
    var peak = 1 / (Math.E * tau);
    ctx.strokeStyle = peak > rMax ? "#8f2d2d" : "#2d6a4f";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Processing ceiling line
    ctx.beginPath();
    ctx.setLineDash([5, 4]);
    ctx.moveTo(padL, yOf(rMax));
    ctx.lineTo(w - padR, yOf(rMax));
    ctx.strokeStyle = "#444";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#444";
    ctx.textAlign = "right";
    ctx.fillText("Liver processing capacity (R_max)", w - padR - 4, yOf(rMax) - 6);

    // Axes
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = peak > rMax ? "#8f2d2d" : "#2d6a4f";
    ctx.textAlign = "left";
    ctx.fillText(
      peak > rMax ? "Overload: glucose arrives faster than clearance" : "Matched: arrival stays within clearance capacity",
      padL,
      20
    );

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Hours after meal (identical total sugar = 100% area under every curve)", padL + pw / 2, h - 12);
  }

  fiberInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
