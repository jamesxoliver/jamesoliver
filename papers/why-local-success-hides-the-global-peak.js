(function () {
  var root = document.getElementById("local-peak");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var expInput = document.getElementById("lp-explore");
  var expVal = document.getElementById("lp-explore-val");

  function heightAt(x) {
    // x in [0, 1]: local peak around 0.28 (height ~58), valley at 0.50 (~22), global peak at 0.78 (~95)
    var p1 = 56 * Math.exp(-Math.pow((x - 0.28) / 0.14, 2));
    var p2 = 94 * Math.exp(-Math.pow((x - 0.78) / 0.16, 2));
    return 6 + p1 + p2;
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

    var explore = parseFloat(expInput.value) / 100;
    expVal.textContent = expInput.value + "%";

    var padL = 36, padR = 24, padT = 38, padB = 36;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    function xOf(x) { return padL + x * pw; }
    function yOf(v) { return padT + ph - (v / 110) * ph; }

    // Landscape fill
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(0));
    for (var i = 0; i <= 160; i++) {
      var xi = i / 160;
      ctx.lineTo(xOf(xi), yOf(heightAt(xi)));
    }
    ctx.lineTo(xOf(1), yOf(0));
    ctx.closePath();
    ctx.fillStyle = "rgba(43, 92, 143, 0.12)";
    ctx.fill();

    // Landscape curve
    ctx.beginPath();
    for (var j = 0; j <= 160; j++) {
      var xj = j / 160;
      if (j === 0) ctx.moveTo(xOf(xj), yOf(heightAt(xj)));
      else ctx.lineTo(xOf(xj), yOf(heightAt(xj)));
    }
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Peak labels
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Local peak (62)", xOf(0.28), yOf(heightAt(0.28)) - 12);
    ctx.fillText("Global peak (100)", xOf(0.78), yOf(heightAt(0.78)) - 12);

    // Reachable position: valley depth is ~40 below local peak, so explore >= 0.45 crosses it
    var crossed = explore >= 0.45;
    var agentX = crossed ? 0.78 : 0.28;
    var agentY = heightAt(agentX);

    // Show exploration span bar around local peak
    var span = explore * 0.36;
    ctx.strokeStyle = crossed ? "#2d6a4f" : "#b85c2c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xOf(Math.max(0.05, 0.28 - span)), yOf(heightAt(0.28)) + 8);
    ctx.lineTo(xOf(Math.min(0.95, 0.28 + span)), yOf(heightAt(0.28)) + 8);
    ctx.stroke();

    // Agent dot
    ctx.beginPath();
    ctx.arc(xOf(agentX), yOf(agentY), 7, 0, Math.PI * 2);
    ctx.fillStyle = crossed ? "#2d6a4f" : "#8f2d2d";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = crossed ? "#2d6a4f" : "#8f2d2d";
    ctx.textAlign = "left";
    ctx.fillText(
      crossed ? "Escaped valley: found global peak (score 100)" : "Trapped on local peak (score 62): exploration too small to cross valley",
      padL,
      20
    );
  }

  expInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
