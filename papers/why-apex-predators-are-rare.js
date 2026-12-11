(function () {
  var root = document.getElementById("trophic-pyramid");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var effInput = document.getElementById("tp-eff");
  var effVal = document.getElementById("tp-eff-val");
  var baseInput = document.getElementById("tp-base");
  var baseVal = document.getElementById("tp-base-val");

  var tiers = [
    { name: "5. Apex predators", color: "#8f2d2d" },
    { name: "4. Large predators", color: "#b85c2c" },
    { name: "3. Small predators", color: "#c98b2c" },
    { name: "2. Herbivores", color: "#6b8e3e" },
    { name: "1. Plants / algae", color: "#2d6a4f" }
  ];

  function fmt(n) {
    if (n >= 1000) return Math.round(n).toLocaleString();
    if (n >= 10) return n.toFixed(1);
    return n.toFixed(2);
  }

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 320;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var eta = parseFloat(effInput.value) / 100;
    var e0 = parseFloat(baseInput.value);
    effVal.textContent = effInput.value + "%";
    baseVal.textContent = Math.round(e0).toLocaleString();

    var padL = 16;
    var padR = 16;
    var padT = 24;
    var rowH = 48;
    var gap = 8;
    var maxBarW = w - padL - padR;
    var cx = w / 2;

    // Log-compressed width so all 5 tiers remain visible while accurately showing collapse
    var maxLog = Math.log10(200000 + 1);
    var apexMinViable = 5;

    for (var i = 0; i < tiers.length; i++) {
      var level = 4 - i; // 4 = apex, 0 = plants
      var energy = e0 * Math.pow(eta, level);
      var y = padT + i * (rowH + gap);

      var frac = energy > 0 ? Math.max(0.03, Math.log10(energy + 1) / maxLog) : 0.02;
      var barW = Math.min(maxBarW, Math.max(24, frac * maxBarW));
      var x = cx - barW / 2;

      var viable = !(level === 4 && energy < apexMinViable);
      ctx.fillStyle = viable ? tiers[i].color : "#b5b5b5";
      ctx.globalAlpha = viable ? 0.88 : 0.55;
      ctx.fillRect(x, y, barW, rowH);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, barW, rowH);

      // Label text
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textBaseline = "middle";
      var label = tiers[i].name + "  (" + fmt(energy) + " units)";
      if (!viable) label += "  [below viable floor]";

      var textW = ctx.measureText(label).width;
      if (textW + 16 < barW) {
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(label, cx, y + rowH / 2);
      } else {
        ctx.fillStyle = "#1a1a1a";
        ctx.textAlign = "left";
        var tx = x + barW + 10;
        if (tx + textW > w - 8) {
          ctx.textAlign = "center";
          ctx.fillText(label, cx, y - 9);
        } else {
          ctx.fillText(label, tx, y + rowH / 2);
        }
      }
    }

    // Bottom note
    ctx.fillStyle = "#555";
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Bar widths use log scale so tier 5 stays visible; actual energy drops by " + Math.round(1 / eta) + "x per tier.", cx, h - 10);
  }

  effInput.addEventListener("input", draw);
  baseInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
