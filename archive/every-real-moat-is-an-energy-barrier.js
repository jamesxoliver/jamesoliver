(function () {
  var root = document.getElementById("moat-barrier");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var gapInput = document.getElementById("mb-gap");
  var gapVal = document.getElementById("mb-gap-val");
  var wallInput = document.getElementById("mb-wall");
  var wallVal = document.getElementById("mb-wall-val");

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

    var dV = parseFloat(gapInput.value);
    var wall = parseFloat(wallInput.value);
    gapVal.textContent = dV;
    wallVal.textContent = wall;

    var switches = dV > wall;
    var padL = 36, padR = 24, padT = 44, padB = 34;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    // Potential curve: incumbent valley at x=0.22 (y=55), barrier at x=0.50 (y=55+wall*0.6), challenger valley at x=0.78 (y=55-dV*0.42)
    function pot(x) {
      var base = 55;
      var bump = (wall * 0.65) * Math.exp(-Math.pow((x - 0.5) / 0.12, 2));
      var drop = (dV * 0.42) / (1 + Math.exp(-(x - 0.52) * 14));
      return base + bump - drop;
    }

    function xOf(x) { return padL + x * pw; }
    function yOf(v) { return padT + ph - (v / 130) * ph; }

    ctx.beginPath();
    for (var i = 0; i <= 140; i++) {
      var xi = i / 140;
      if (i === 0) ctx.moveTo(xOf(xi), yOf(pot(xi)));
      else ctx.lineTo(xOf(xi), yOf(pot(xi)));
    }
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Customer dot
    var cx = switches ? 0.78 : 0.22;
    ctx.beginPath();
    ctx.arc(xOf(cx), yOf(pot(cx)) - 7, 7, 0, Math.PI * 2);
    ctx.fillStyle = switches ? "#2d6a4f" : "#8f2d2d";
    ctx.fill();

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Incumbent", xOf(0.22), h - 12);
    ctx.fillText("Switching barrier (E_switch)", xOf(0.50), yOf(pot(0.50)) - 10);
    ctx.fillText("Challenger (-dV better)", xOf(0.78), h - 12);

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = switches ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(
      switches ? "Customer switches: gain (" + dV + ") clears barrier (" + wall + ")" : "Customer stays locked in: barrier (" + wall + ") beats gain (" + dV + ")",
      padL,
      20
    );
  }

  gapInput.addEventListener("input", draw);
  wallInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
