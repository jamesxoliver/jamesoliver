(function () {
  var root = document.getElementById("res-closure");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var ratioInput = document.getElementById("rc-ratio");
  var ratioVal = document.getElementById("rc-ratio-val");

  function nearestSimple(r) {
    var simples = [
      { v: 1.0, lbl: "1:1 unison" },
      { v: 1.25, lbl: "5:4 major third" },
      { v: 1.333, lbl: "4:3 fourth" },
      { v: 1.5, lbl: "3:2 fifth / Pluto-Neptune" },
      { v: 2.0, lbl: "2:1 octave / Io-Europa" }
    ];
    for (var i = 0; i < simples.length; i++) {
      if (Math.abs(r - simples[i].v) < 0.015) return simples[i].lbl;
    }
    return "non-closing / complex";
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

    var r = parseFloat(ratioInput.value);
    var lbl = nearestSimple(r);
    ratioVal.textContent = r.toFixed(2) + " (" + lbl + ")";

    var isLocked = lbl !== "non-closing / complex";
    var cx = w / 2;
    var cy = h * 0.54;
    var rx = Math.min(200, w * 0.36);
    var ry = 104;

    ctx.beginPath();
    var maxT = Math.PI * 2 * 12;
    var steps = 1600;
    for (var i = 0; i <= steps; i++) {
      var t = (i / steps) * maxT;
      var x = cx + rx * Math.sin(t);
      var y = cy + ry * Math.sin(r * t + Math.PI / 4);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isLocked ? "#2d6a4f" : "rgba(143, 45, 45, 0.55)";
    ctx.lineWidth = isLocked ? 2.2 : 1.1;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = isLocked ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(isLocked ? "Closed resonant orbit: " + lbl : "Open trajectory: never closes cleanly", 16, 22);
  }

  ratioInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
