(function () {
  var root = document.getElementById("turbine-steps");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var select = document.getElementById("ts-plant");

  var plants = {
    hydro: {
      title: "Hydroelectric dam (no heat step)",
      steps: [
        { name: "1. Falling water", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Water turbine", keep: 0.92, color: "#2d6a4f" },
        { name: "3. Generator + grid", keep: 0.96, color: "#2d6a4f" }
      ],
      note: "Skips boiling water entirely: ~88% of potential energy reaches the grid."
    },
    wind: {
      title: "Wind turbine (Betz aerodynamic ceiling = 59.3%)",
      steps: [
        { name: "1. Wind kinetic flux", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Rotor blades", keep: 0.45, color: "#b85c2c" },
        { name: "3. Gearbox + generator", keep: 0.90, color: "#2d6a4f" }
      ],
      note: "Cannot stop the air completely without blocking the wind behind it (Betz limit)."
    },
    ccgt: {
      title: "Combined-cycle natural gas (two-stage heat recovery)",
      steps: [
        { name: "1. Chemical fuel", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Gas + steam turbines", keep: 0.62, color: "#b85c2c" },
        { name: "3. Generator + grid", keep: 0.97, color: "#2d6a4f" }
      ],
      note: "Captures hot gas exhaust to run a second steam turbine, lifting net efficiency to ~60%."
    },
    coal: {
      title: "Coal steam plant (Carnot thermal bottleneck)",
      steps: [
        { name: "1. Coal chemical energy", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Boiler (heat)", keep: 0.88, color: "#c98b2c" },
        { name: "3. Steam turbine (Carnot)", keep: 0.42, color: "#8f2d2d" },
        { name: "4. Generator + grid", keep: 0.96, color: "#2d6a4f" }
      ],
      note: "Most of the coal's energy leaves as waste heat in the cooling tower (~35% net)."
    },
    nuclear: {
      title: "Nuclear steam plant (Carnot thermal bottleneck)",
      steps: [
        { name: "1. Fission thermal energy", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Steam generator", keep: 0.97, color: "#c98b2c" },
        { name: "3. Steam turbine (Carnot)", keep: 0.36, color: "#8f2d2d" },
        { name: "4. Generator + grid", keep: 0.96, color: "#2d6a4f" }
      ],
      note: "Lower steam temperature than coal caps turbine efficiency around ~33% net."
    },
    solar: {
      title: "Solar PV (direct photon-to-electron, no turbine)",
      steps: [
        { name: "1. Incident sunlight", keep: 1.0, color: "#2b5c8f" },
        { name: "2. Silicon junction", keep: 0.23, color: "#b85c2c" },
        { name: "3. Inverter + grid", keep: 0.96, color: "#2d6a4f" }
      ],
      note: "Deletes the turbine completely; Shockley-Queisser bandgap sets the ~22% panel yield."
    }
  };

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 310;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var p = plants[select.value] || plants.coal;

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(p.title, 16, 14);

    var padL = 178;
    var padR = 72;
    var barMaxW = Math.max(120, w - padL - padR);
    var startY = 48;
    var rowH = 40;
    var gap = 16;
    var rem = 100;

    for (var i = 0; i < p.steps.length; i++) {
      var st = p.steps[i];
      rem = rem * st.keep;
      var y = startY + i * (rowH + gap);
      var bw = Math.max(4, (rem / 100) * barMaxW);

      // Track
      ctx.fillStyle = "#efefef";
      ctx.fillRect(padL, y, barMaxW, rowH);

      // Remaining energy bar
      ctx.fillStyle = st.color;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(padL, y, bw, rowH);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect(padL, y, bw, rowH);

      // Step name
      ctx.fillStyle = "#1a1a1a";
      ctx.font = "13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(st.name, padL - 12, y + rowH / 2);

      // Value
      ctx.textAlign = "left";
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(rem.toFixed(0) + " units", padL + barMaxW + 10, y + rowH / 2);
    }

    ctx.fillStyle = "#555";
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(p.note, w / 2, h - 12);
  }

  select.addEventListener("change", draw);
  window.addEventListener("resize", draw);
  draw();
})();
