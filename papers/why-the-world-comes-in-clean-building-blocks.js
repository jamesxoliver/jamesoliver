(function () {
  var root = document.getElementById("gap-units");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var gapInput = document.getElementById("gu-gap");
  var gapVal = document.getElementById("gu-gap-val");
  var tempInput = document.getElementById("gu-temp");
  var tempVal = document.getElementById("gu-temp-val");

  var t = 0;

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

    var gap = parseFloat(gapInput.value);
    var kT = parseFloat(tempInput.value);
    gapVal.textContent = gap.toFixed(1);
    tempVal.textContent = kT.toFixed(1);

    var ratio = gap / kT;
    var excite = Math.exp(-ratio); // Boltzmann factor

    // Left: energy well diagram
    var leftW = w * 0.44;
    var wellX = leftW * 0.5;
    var baseY = h - 46;
    var scaleY = 10;
    var topY = Math.max(44, baseY - gap * scaleY);
    var noiseH = Math.min(baseY - 36, kT * scaleY);

    // Thermal noise haze
    ctx.fillStyle = "rgba(184, 58, 45, 0.16)";
    ctx.fillRect(24, baseY - noiseH, leftW - 40, noiseH);
    ctx.strokeStyle = "#b83a2d";
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(24, baseY - noiseH);
    ctx.lineTo(leftW - 16, baseY - noiseH);
    ctx.stroke();
    ctx.setLineDash([]);

    // Potential well
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wellX - 70, topY);
    ctx.lineTo(wellX - 38, topY);
    ctx.lineTo(wellX - 38, baseY);
    ctx.lineTo(wellX + 38, baseY);
    ctx.lineTo(wellX + 38, topY);
    ctx.lineTo(wellX + 70, topY);
    ctx.stroke();

    // Gap bracket label
    ctx.fillStyle = "#1a1a1a";
    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Gap = " + gap.toFixed(1), wellX + 46, (topY + baseY) / 2);
    ctx.fillStyle = "#b83a2d";
    ctx.fillText("kT = " + kT.toFixed(1), 28, baseY - noiseH - 6);

    // Right: composite particles inside a unit
    var rx = w * 0.72;
    var ry = h * 0.52;
    var jitter = excite * 34;

    if (excite < 0.08) {
      // Clean frozen unit shell
      ctx.beginPath();
      ctx.arc(rx, ry, 52, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(45, 106, 79, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "#2d6a4f";
      ctx.lineWidth = 2.2;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(rx, ry, 52 + jitter * 0.7, 0, Math.PI * 2);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(184, 58, 45, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 5 internal constituents
    for (var i = 0; i < 5; i++) {
      var ang = (i / 5) * Math.PI * 2 + t * (0.4 + excite * 3.5);
      var rad = 18 + jitter * (0.5 + 0.5 * Math.sin(t * 4 + i * 2.1));
      var px = rx + Math.cos(ang) * rad;
      var py = ry + Math.sin(ang) * rad;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = excite < 0.08 ? "#2d6a4f" : "#b83a2d";
      ctx.fill();
    }

    // Header readout
    var state = excite < 0.05 ? "Clean unit (interior frozen out)" : (excite < 0.25 ? "Leaking (occasional excitations)" : "Melted (abstraction broken)");
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = excite < 0.05 ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(state, 16, 22);

    ctx.fillStyle = "#444";
    ctx.textAlign = "right";
    ctx.fillText("Excitation prob e^(-gap/kT): " + (excite * 100).toFixed(2) + "%", w - 16, 22);

    t += 0.03;
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();
