(function () {
  var root = document.getElementById("denom-truth");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var mixInput = document.getElementById("dt-mix");
  var mixVal = document.getElementById("dt-mix-val");

  function drawBar(x, y, maxW, h, pct, color, label) {
    ctx.fillStyle = "#efefef";
    ctx.fillRect(x, y, maxW, h);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.88;
    ctx.fillRect(x, y, maxW * pct, h);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, maxW * pct, h);

    ctx.fillStyle = "#1a1a1a";
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x - 10, y + h / 2);

    ctx.textAlign = "left";
    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(Math.round(pct * 100) + "%", x + maxW + 8, y + h / 2);
  }

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 305;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var sevA = parseFloat(mixInput.value) / 100; // share of A patients who are severe
    var sevB = 1 - sevA; // complementary share for B
    mixVal.textContent = mixInput.value + "%";

    var mildRateA = 0.90, mildRateB = 0.85;
    var sevRateA = 0.50, sevRateB = 0.40;

    var poolA = (1 - sevA) * mildRateA + sevA * sevRateA;
    var poolB = (1 - sevB) * mildRateB + sevB * sevRateB;

    var padL = 148;
    var padR = 54;
    var barW = Math.max(120, w - padL - padR);

    var reversed = poolB > poolA;
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = reversed ? "#8f2d2d" : "#2d6a4f";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      reversed ? "PARADOX: A wins every subgroup, yet B wins the pooled average!" : "Consistent: A wins every subgroup and the pooled average",
      16,
      12
    );

    // Mild subgroup
    drawBar(padL, 46, barW, 24, mildRateA, "#2d6a4f", "Mild: Treatment A");
    drawBar(padL, 76, barW, 24, mildRateB, "#2b5c8f", "Mild: Treatment B");

    // Severe subgroup
    drawBar(padL, 122, barW, 24, sevRateA, "#2d6a4f", "Severe: Treatment A");
    drawBar(padL, 152, barW, 24, sevRateB, "#2b5c8f", "Severe: Treatment B");

    // Divider
    ctx.strokeStyle = "#ccc";
    ctx.beginPath();
    ctx.moveTo(16, 194);
    ctx.lineTo(w - 16, 194);
    ctx.stroke();

    // Pooled
    drawBar(padL, 210, barW, 28, poolA, "#2d6a4f", "Pooled: Treatment A");
    drawBar(padL, 246, barW, 28, poolB, "#2b5c8f", "Pooled: Treatment B");
  }

  mixInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
