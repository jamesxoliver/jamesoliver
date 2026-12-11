(function () {
  var root = document.getElementById("ignition-fig");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var rInput = document.getElementById("ig-r");
  var rVal = document.getElementById("ig-r-val");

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

    var R = parseFloat(rInput.value);
    rVal.textContent = R.toFixed(2);

    var steps = 16;
    var cap = 100;
    var vals = [10];
    for (var i = 1; i <= steps; i++) {
      var prev = vals[i - 1];
      // Logistic saturation at fuel cap
      var next = prev * R * (1 - prev / (cap * 1.15));
      vals.push(Math.max(0, Math.min(cap, next)));
    }

    var padL = 50;
    var padR = 24;
    var padT = 38;
    var padB = 40;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    // Axes
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Spark baseline y=10
    var y10 = padT + ph - (10 / cap) * ph;
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(padL, y10);
    ctx.lineTo(w - padR, y10);
    ctx.strokeStyle = "#aaa";
    ctx.stroke();
    ctx.setLineDash([]);

    // Curve
    ctx.beginPath();
    for (var j = 0; j <= steps; j++) {
      var x = padL + (j / steps) * pw;
      var y = padT + ph - (vals[j] / cap) * ph;
      if (j === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    var ignited = R > 1.0;
    ctx.strokeStyle = ignited ? "#b83a2d" : "#2b5c8f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    for (var k = 0; k <= steps; k++) {
      var xk = padL + (k / steps) * pw;
      var yk = padT + ph - (vals[k] / cap) * ph;
      ctx.beginPath();
      ctx.arc(xk, yk, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = ignited ? "#b83a2d" : "#2b5c8f";
      ctx.fill();
    }

    var msg = R < 1 ? "Sub-critical (R < 1): spark fizzles out" : (R === 1 ? "Critical (R = 1): barely holds steady" : "Ignited (R > 1): self-sustaining cascade");
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = ignited ? "#b83a2d" : "#2b5c8f";
    ctx.textAlign = "left";
    ctx.fillText(msg, padL, 20);

    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.fillText("Cycle number (starting from initial spark = 10)", padL + pw / 2, h - 12);
  }

  rInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
