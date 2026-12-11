(function () {
  var root = document.getElementById("bio-memory");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var scaleInput = document.getElementById("bm-scale");
  var scaleVal = document.getElementById("bm-scale-val");

  var layers = [
    {
      name: "Conscious thought",
      twin: "CPU cache / RAM",
      speed: "Seconds to hours",
      cost: "High metabolic cost",
      minP: 0,
      maxP: 34,
      color: "#8f2d2d"
    },
    {
      name: "Habits / immune memory",
      twin: "Solid-state disk",
      speed: "Weeks to years",
      cost: "Moderate cost",
      minP: 34,
      maxP: 68,
      color: "#b85c2c"
    },
    {
      name: "DNA / instincts",
      twin: "ROM / firmware",
      speed: "Generations to millennia",
      cost: "Near-zero runtime cost",
      minP: 68,
      maxP: 100,
      color: "#2d6a4f"
    }
  ];

  function labelForPos(p) {
    if (p < 12) return "Seconds (a new sentence or sudden obstacle)";
    if (p < 25) return "Minutes to hours (solving an unfamiliar problem)";
    if (p < 34) return "Days (short-term context)";
    if (p < 50) return "Weeks to months (learning a skill or fighting a virus)";
    if (p < 68) return "Years (language, social norms, motor habits)";
    if (p < 85) return "Centuries to millennia (climate, diet, local ecology)";
    return "Millions of years (gravity, oxygen, cell chemistry)";
  }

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

    var p = parseFloat(scaleInput.value);
    scaleVal.textContent = labelForPos(p);

    var padL = 20;
    var padR = 20;
    var boxW = w - padL - padR;
    var startY = 22;
    var rowH = 62;
    var gap = 14;

    for (var i = 0; i < layers.length; i++) {
      var L = layers[i];
      var active = (p >= L.minP && (p < L.maxP || (i === 2 && p === 100)));
      var y = startY + i * (rowH + gap);

      ctx.fillStyle = active ? L.color : "#f4f4f4";
      ctx.globalAlpha = active ? 0.9 : 1;
      ctx.fillRect(padL, y, boxW, rowH);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = active ? "#1a1a1a" : "#cccccc";
      ctx.lineWidth = active ? 1.8 : 1;
      ctx.strokeRect(padL, y, boxW, rowH);

      ctx.fillStyle = active ? "#ffffff" : "#1a1a1a";
      ctx.font = "600 14px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(L.name + "  [" + L.twin + "]", padL + 14, y + 12);

      ctx.fillStyle = active ? "rgba(255,255,255,0.92)" : "#555";
      ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("Update speed: " + L.speed + "    |    " + L.cost, padL + 14, y + 36);

      if (active) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText("ACTIVE LAYER", padL + boxW - 14, y + 24);
      }
    }

    // Bottom timescale axis
    var ay = h - 24;
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, ay);
    ctx.lineTo(w - padR, ay);
    ctx.stroke();

    var mx = padL + (p / 100) * boxW;
    ctx.beginPath();
    ctx.arc(mx, ay, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1a1a";
    ctx.fill();

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "left";
    ctx.fillText("Fast / expensive", padL, ay + 14);
    ctx.textAlign = "right";
    ctx.fillText("Slow / permanent", w - padR, ay + 14);
  }

  scaleInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
