(function () {
  var root = document.getElementById("laws-tile");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var vcInput = document.getElementById("lt-vc");
  var vcVal = document.getElementById("lt-vc-val");
  var shInput = document.getElementById("lt-sh");
  var shVal = document.getElementById("lt-sh-val");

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

    var logVC = parseFloat(vcInput.value); // -8 to 0
    var logSH = parseFloat(shInput.value); // 0 to 12
    vcVal.textContent = logVC.toFixed(1);
    shVal.textContent = logSH.toFixed(1);

    var padL = 62;
    var padR = 24;
    var padT = 36;
    var padB = 42;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    // Boundary lines: logVC = -1.5 (v/c ~ 0.03), logSH = 2.0 (S/hbar ~ 100)
    var splitX = padL + ((-1.5 - (-8)) / 8) * pw;
    var splitY = padT + ph - (2.0 / 12) * ph;

    // 4 tiles
    // Top-left: Classical mechanics (slow, large action)
    ctx.fillStyle = "rgba(45, 106, 79, 0.14)";
    ctx.fillRect(padL, padT, splitX - padL, splitY - padT);
    // Top-right: Special relativity (fast, large action)
    ctx.fillStyle = "rgba(43, 92, 143, 0.16)";
    ctx.fillRect(splitX, padT, padL + pw - splitX, splitY - padT);
    // Bottom-left: Quantum mechanics (slow, small action)
    ctx.fillStyle = "rgba(184, 92, 44, 0.16)";
    ctx.fillRect(padL, splitY, splitX - padL, padT + ph - splitY);
    // Bottom-right: Quantum field theory (fast, small action)
    ctx.fillStyle = "rgba(143, 45, 45, 0.18)";
    ctx.fillRect(splitX, splitY, padL + pw - splitX, padT + ph - splitY);

    // Tile labels
    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#2d6a4f";
    ctx.textAlign = "center";
    ctx.fillText("Classical Mechanics", (padL + splitX) / 2, (padT + splitY) / 2);

    ctx.fillStyle = "#2b5c8f";
    ctx.fillText("Relativity", (splitX + padL + pw) / 2, (padT + splitY) / 2);

    ctx.fillStyle = "#b85c2c";
    ctx.fillText("Quantum Mechanics", (padL + splitX) / 2, (splitY + padT + ph) / 2 + 4);

    ctx.fillStyle = "#8f2d2d";
    ctx.fillText("QFT", (splitX + padL + pw) / 2, (splitY + padT + ph) / 2 + 4);

    // Dashed seam lines
    ctx.strokeStyle = "#666";
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(splitX, padT);
    ctx.lineTo(splitX, padT + ph);
    ctx.moveTo(padL, splitY);
    ctx.lineTo(padL + pw, splitY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Border box
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, padT, pw, ph);

    // Active point
    var px = padL + ((logVC + 8) / 8) * pw;
    var py = padT + ph - (logSH / 12) * ph;

    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1a1a";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Determine active tile
    var regime = "";
    if (logVC < -1.5 && logSH >= 2.0) regime = "Classical mechanics (baseballs, bridges, planets)";
    else if (logVC >= -1.5 && logSH >= 2.0) regime = "Relativity (GPS clocks, particle beams, pulsars)";
    else if (logVC < -1.5 && logSH < 2.0) regime = "Quantum mechanics (atoms, chemistry, semiconductors)";
    else regime = "Quantum field theory (colliders, pair creation)";

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.fillText("Active tile: " + regime, padL, 20);

    // Axis labels
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Speed ratio log10(v / c)", padL + pw / 2, h - 12);

    ctx.save();
    ctx.translate(18, padT + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Action ratio log10(S / hbar)", 0, 0);
    ctx.restore();
  }

  vcInput.addEventListener("input", draw);
  shInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
