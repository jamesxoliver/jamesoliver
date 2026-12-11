(function () {
  var root = document.getElementById("log-time");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var ageInput = document.getElementById("lt-age");
  var ageVal = document.getElementById("lt-age-val");
  var spanInput = document.getElementById("lt-span");
  var spanVal = document.getElementById("lt-span-val");

  function harmonicFrom3(n) {
    var sum = 0;
    for (var k = 3; k <= n; k++) sum += 1 / k;
    return sum;
  }

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 270;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var span = parseInt(spanInput.value, 10);
    var age = Math.min(span, parseInt(ageInput.value, 10));
    if (parseInt(ageInput.value, 10) > span) ageInput.value = span;
    ageVal.textContent = age;
    spanVal.textContent = span;

    var padL = 24;
    var padR = 24;
    var barW = w - padL - padR;
    var barH = 38;

    var calFrac = age / span;
    var totalH = harmonicFrom3(span);
    var curH = harmonicFrom3(age);
    var subFrac = totalH > 0 ? curH / totalH : 0;

    // Find perceived midpoint age
    var midAge = 3;
    for (var a = 3; a <= span; a++) {
      if (harmonicFrom3(a) >= totalH * 0.5) {
        midAge = a;
        break;
      }
    }

    // Calendar bar
    var y1 = 56;
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("Calendar life elapsed: " + Math.round(calFrac * 100) + "%  (age " + age + " of " + span + ")", padL, y1 - 8);

    ctx.fillStyle = "#efefef";
    ctx.fillRect(padL, y1, barW, barH);
    ctx.fillStyle = "#2b5c8f";
    ctx.globalAlpha = 0.85;
    ctx.fillRect(padL, y1, barW * calFrac, barH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, y1, barW, barH);

    // Calendar halfway tick
    var calMidX = padL + barW * 0.5;
    ctx.beginPath();
    ctx.moveTo(calMidX, y1);
    ctx.lineTo(calMidX, y1 + barH);
    ctx.strokeStyle = "#1a1a1a";
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Subjective bar
    var y2 = 152;
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("Perceived life elapsed: " + Math.round(subFrac * 100) + "%  (perceived halfway mark: age " + midAge + ")", padL, y2 - 8);

    ctx.fillStyle = "#efefef";
    ctx.fillRect(padL, y2, barW, barH);
    ctx.fillStyle = "#8f2d2d";
    ctx.globalAlpha = 0.85;
    ctx.fillRect(padL, y2, barW * subFrac, barH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, y2, barW, barH);

    // Decade tick marks on subjective bar
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    var marks = [5, 10, 20, 40, span];
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (m > span) continue;
      var mx = padL + (harmonicFrom3(m) / totalH) * barW;
      ctx.beginPath();
      ctx.moveTo(mx, y2 + barH);
      ctx.lineTo(mx, y2 + barH + 5);
      ctx.strokeStyle = "#666";
      ctx.stroke();
      ctx.fillText("age " + m, mx, y2 + barH + 8);
    }

    // Footer metric
    ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#444";
    ctx.textAlign = "center";
    ctx.fillText("At age " + age + ", one new year is " + (100 / age).toFixed(1) + "% of your life so far (vs 20.0% at age 5).", w / 2, h - 18);
  }

  ageInput.addEventListener("input", draw);
  spanInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
