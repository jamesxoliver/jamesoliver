(function () {
  var root = document.getElementById("same-mech");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var locSelect = document.getElementById("sm-loc");
  var doseInput = document.getElementById("sm-dose");
  var doseVal = document.getElementById("sm-dose-val");

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 275;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var loc = locSelect.value;
    var dose = parseFloat(doseInput.value) / 100;
    doseVal.textContent = doseInput.value + "%";

    var pipeTop = 105;
    var pipeBot = 185;
    var pipeH = pipeBot - pipeTop;

    // Pipe walls
    ctx.fillStyle = "rgba(184, 58, 45, 0.14)";
    ctx.fillRect(28, pipeTop, w - 56, pipeH);

    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2.5;
    if (loc === "skin") {
      // Breach in top wall
      var bx1 = w * 0.44, bx2 = w * 0.56;
      ctx.beginPath();
      ctx.moveTo(28, pipeTop); ctx.lineTo(bx1, pipeTop);
      ctx.moveTo(bx2, pipeTop); ctx.lineTo(w - 28, pipeTop);
      ctx.moveTo(28, pipeBot); ctx.lineTo(w - 28, pipeBot);
      ctx.stroke();

      // Clot plugging the breach
      var plugW = (bx2 - bx1) * dose;
      ctx.fillStyle = "#2d6a4f";
      ctx.fillRect((bx1 + bx2) / 2 - plugW / 2, pipeTop - 10, plugW, 20);
      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect((bx1 + bx2) / 2 - plugW / 2, pipeTop - 10, plugW, 20);

      // Leak drops if under-clotted
      if (dose < 0.85) {
        ctx.fillStyle = "#b83a2d";
        for (var i = 0; i < Math.ceil((1 - dose) * 5); i++) {
          ctx.beginPath();
          ctx.arc((bx1 + bx2) / 2 + (i - 1.5) * 10, pipeTop - 24 - i * 8, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      var sealed = Math.round(dose * 100);
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillStyle = "#2d6a4f";
      ctx.textAlign = "left";
      ctx.fillText("At skin breach: clot seals " + sealed + "% of leak  (flow preserved: 100%)", 28, 26);
    } else {
      // Intact artery walls
      ctx.beginPath();
      ctx.moveTo(28, pipeTop); ctx.lineTo(w - 28, pipeTop);
      ctx.moveTo(28, pipeBot); ctx.lineTo(w - 28, pipeBot);
      ctx.stroke();

      // Clot blocking lumen
      var blockH = pipeH * dose;
      ctx.fillStyle = "#8f2d2d";
      ctx.fillRect(w * 0.44, pipeBot - blockH, w * 0.12, blockH);
      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect(w * 0.44, pipeBot - blockH, w * 0.12, blockH);

      var flowRem = Math.round((1 - dose) * 100);
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillStyle = "#8f2d2d";
      ctx.textAlign = "left";
      ctx.fillText("Inside intact artery: same clot leaves only " + flowRem + "% flow  (occlusion)", 28, 26);
    }

    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Identical fibrinogen -> fibrin cascade. Outcome flips solely with boundary geometry.", w / 2, h - 16);
  }

  locSelect.addEventListener("change", draw);
  doseInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
