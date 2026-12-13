(function () {
  var root = document.getElementById("boundary-grad");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var widthInput = document.getElementById("bg-width");
  var widthVal = document.getElementById("bg-width-val");
  var zoomInput = document.getElementById("bg-zoom");
  var zoomVal = document.getElementById("bg-zoom-val");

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

    var width = parseFloat(widthInput.value); // 0.02 to 0.50
    var zoom = parseFloat(zoomInput.value);   // 1 to 30
    widthVal.textContent = width.toFixed(2) + (width <= 0.06 ? " (balloon-sharp)" : (width >= 0.30 ? " (atmosphere-gradual)" : " (intermediate)"));
    zoomVal.textContent = Math.round(zoom) + "x";

    // Effective apparent width in viewport coordinates = width * zoom
    var halfSpan = 2.0 / zoom;
    var gradEnergy = 1.0 / width; // proportional to (delta phi)^2 / w

    var padL = 44, padR = 24;
    var pw = w - padL - padR;

    // 1. Visual cross-section strip at top (y = 34 to 86)
    var stripY = 36;
    var stripH = 48;
    var cols = Math.min(320, Math.floor(pw));
    var colW = pw / cols;
    for (var c = 0; c < cols; c++) {
      var u = (c + 0.5) / cols; // 0 to 1
      var x = -halfSpan + u * (2 * halfSpan);
      var density = 1 / (1 + Math.exp(x / width)); // 1 on left (inside), 0 on right (outside)
      // Blend from deep slate-blue (#2b5c8f) to light background (#f7f7f7)
      var r = Math.round(247 - density * (247 - 43));
      var g = Math.round(247 - density * (247 - 92));
      var b = Math.round(247 - density * (247 - 143));
      ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
      ctx.fillRect(padL + c * colW, stripY, colW + 0.6, stripH);
    }
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, stripY, pw, stripH);

    ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText("INSIDE", padL + 8, stripY + 28);
    ctx.fillStyle = "#444";
    ctx.textAlign = "right";
    ctx.fillText("OUTSIDE", padL + pw - 8, stripY + 28);

    // 2. Field density curve phi(x) below (y = 108 to 264)
    var plotT = 108;
    var plotH = 154;

    ctx.strokeStyle = "#e6e6e6";
    ctx.beginPath();
    ctx.moveTo(padL + pw / 2, plotT);
    ctx.lineTo(padL + pw / 2, plotT + plotH);
    ctx.stroke();

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, plotT);
    ctx.lineTo(padL, plotT + plotH);
    ctx.lineTo(padL + pw, plotT + plotH);
    ctx.stroke();

    // Draw transition width bracket [-w, +w] if visible
    var xLeft = padL + ((-width + halfSpan) / (2 * halfSpan)) * pw;
    var xRight = padL + ((width + halfSpan) / (2 * halfSpan)) * pw;
    var clL = Math.max(padL, Math.min(padL + pw, xLeft));
    var clR = Math.max(padL, Math.min(padL + pw, xRight));
    ctx.fillStyle = "rgba(184, 92, 44, 0.14)";
    ctx.fillRect(clL, plotT, Math.max(1, clR - clL), plotH);

    // Sigmoid curve
    ctx.beginPath();
    var steps = 200;
    for (var i = 0; i <= steps; i++) {
      var ui = i / steps;
      var xi = -halfSpan + ui * (2 * halfSpan);
      var phi = 1 / (1 + Math.exp(xi / width));
      var px = padL + ui * pw;
      var py = plotT + plotH - phi * (plotH - 8) - 4;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Header readout
    var ratio = (width * zoom) / 2.0; // apparent width as fraction of viewport
    var look = ratio < 0.04 ? "Looks like a sharp line (unresolved gradient)" : (ratio < 0.18 ? "Transition zone visible" : "Fully resolved smooth slope");
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = ratio < 0.04 ? "#8f2d2d" : "#2d6a4f";
    ctx.textAlign = "left";
    ctx.fillText(look, padL, 20);

    ctx.fillStyle = "#444";
    ctx.textAlign = "right";
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Interface energy ~ 1/w = " + gradEnergy.toFixed(1), w - padR, 20);

    // Bottom axis label
    ctx.fillStyle = "#555";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Field of view: [-" + halfSpan.toFixed(2) + ", +" + halfSpan.toFixed(2) + "]   (orange band = physical transition width 2w)", padL + pw / 2, h - 14);
  }

  widthInput.addEventListener("input", draw);
  zoomInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
