(function () {
  var root = document.getElementById("temp-res");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var ageInput = document.getElementById("tr-age");
  var ageVal = document.getElementById("tr-age-val");
  var unitSelect = document.getElementById("tr-unit");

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

    var age = parseInt(ageInput.value, 10);
    var span = 80;
    var unit = unitSelect.value;
    ageVal.textContent = age;

    var cfg = {
      decades: { total: 8, cols: 8, label: "decades", spent: age / 10 },
      years: { total: 80, cols: 20, label: "years", spent: age },
      months: { total: 960, cols: 48, label: "months", spent: age * 12 },
      weeks: { total: 4160, cols: 80, label: "weeks", spent: age * 52 }
    }[unit];

    var rem = Math.max(0, Math.round(cfg.total - cfg.spent));
    var spentInt = Math.floor(cfg.spent);

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#1a1a1a";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      "Remaining: " + rem.toLocaleString() + " " + cfg.label + "  (out of " + cfg.total.toLocaleString() + ")",
      16,
      12
    );

    var padL = 16, padR = 16, padT = 40, padB = 22;
    var gw = w - padL - padR;
    var gh = h - padT - padB;
    var rows = Math.ceil(cfg.total / cfg.cols);
    var cellW = gw / cfg.cols;
    var cellH = gh / rows;
    var gap = unit === "weeks" ? 0.6 : (unit === "months" ? 1.2 : 3);

    for (var i = 0; i < cfg.total; i++) {
      var r = Math.floor(i / cfg.cols);
      var c = i % cfg.cols;
      var x = padL + c * cellW;
      var y = padT + r * cellH;
      ctx.fillStyle = i < spentInt ? "#8f2d2d" : "#d8e3dd";
      ctx.fillRect(x, y, Math.max(1, cellW - gap), Math.max(1, cellH - gap));
    }
  }

  ageInput.addEventListener("input", draw);
  unitSelect.addEventListener("change", draw);
  window.addEventListener("resize", draw);
  draw();
})();
