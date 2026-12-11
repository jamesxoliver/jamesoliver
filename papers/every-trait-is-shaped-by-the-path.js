(function () {
  var root = document.getElementById("trait-path");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var lightInput = document.getElementById("tp-light");
  var lightVal = document.getElementById("tp-light-val");
  var turbInput = document.getElementById("tp-clarity");
  var turbVal = document.getElementById("tp-clarity-val");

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

    var light = parseFloat(lightInput.value) / 100;
    var turb = parseFloat(turbInput.value) / 100;
    lightVal.textContent = lightInput.value + "%";
    turbVal.textContent = turbInput.value + "%";

    // Useful visual signal scales with light * clarity
    var visRaw = Math.max(0.02, light * (1 - 0.85 * turb));
    // Acoustic / sonar dominates when light is low or turbidity is high
    var acRaw = 0.18 + 0.55 * (1 - light) + 0.45 * turb;
    // Chemical / tactile / pressure rises sharply in dark + turbid environments
    var chemRaw = 0.12 + 0.35 * (1 - light) + 0.55 * turb;
    // Thermal / infrared strongest in dark clear air
    var irRaw = 0.05 + 0.45 * (1 - light) * (1 - 0.7 * turb);

    var sum = visRaw + acRaw + chemRaw + irRaw;
    var alloc = [
      { label: "Vision (400-700 nm)", val: visRaw / sum, color: "#2d6a4f" },
      { label: "Hearing / Sonar", val: acRaw / sum, color: "#2b5c8f" },
      { label: "Smell / Touch / Pressure", val: chemRaw / sum, color: "#b85c2c" },
      { label: "Infrared / Thermal", val: irRaw / sum, color: "#8f2d2d" }
    ];

    // Pick closest real-world ecological match
    var niche = "";
    if (light >= 0.65 && turb <= 0.35) {
      niche = "Sunlit open air: eagles, primates (vision dominates)";
    } else if (light >= 0.4 && turb > 0.35) {
      niche = "Murky water / dense canopy: river fish, dolphins (sonar + lateral line)";
    } else if (light < 0.4 && turb <= 0.4) {
      niche = "Nocturnal clear air: bats, owls, pit vipers (sonar + infrared)";
    } else {
      niche = "Pitch-dark cave / muddy depths: blind cavefish, star-nosed mole (vision shed)";
    }

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText("Matched niche: " + niche, 16, 26);

    var padL = 185;
    var padR = 56;
    var barMaxW = Math.max(120, w - padL - padR);
    var startY = 56;
    var rowH = 38;
    var gap = 16;

    for (var i = 0; i < alloc.length; i++) {
      var item = alloc[i];
      var y = startY + i * (rowH + gap);
      var bw = Math.max(4, item.val * barMaxW);

      // Background track
      ctx.fillStyle = "#efefef";
      ctx.fillRect(padL, y, barMaxW, rowH);

      // Value bar
      ctx.fillStyle = item.color;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(padL, y, bw, rowH);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect(padL, y, bw, rowH);

      // Label
      ctx.fillStyle = "#1a1a1a";
      ctx.font = "13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(item.label, padL - 12, y + rowH / 2);

      // Percent
      ctx.textAlign = "left";
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(Math.round(item.val * 100) + "%", padL + barMaxW + 10, y + rowH / 2);
    }

    ctx.fillStyle = "#555";
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Fixed 100% metabolic sensory budget allocated by signal return per calorie.", w / 2, h - 14);
  }

  lightInput.addEventListener("input", draw);
  turbInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
