(function () {
  "use strict";
  var fig = document.getElementById("ca-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selRule = document.getElementById("ca-rule");
  var inSteps = document.getElementById("ca-steps");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function stepRow(row, rule) {
    var n = row.length, next = new Uint8Array(n);
    for (var i = 0; i < n; i++) {
      var l = i > 0 ? row[i - 1] : 0;
      var c = row[i];
      var r = i < n - 1 ? row[i + 1] : 0;
      var pat = (l << 2) | (c << 1) | r;
      next[i] = (rule >> pat) & 1;
    }
    return next;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var rule = +selRule.value;
    var steps = +inSteps.value;
    var accent = dark ? "#7ea2ff" : "#2f62cf";
    var compact = W < 420;

    // --- TOP STRIP: The 8-bit rule table ---
    var stripH = compact ? 38 : 44;
    var padX = compact ? 8 : 14;
    var slotW = (W - 2 * padX) / 8;
    var box = Math.max(5, Math.min(compact ? 7 : 10, Math.floor((slotW - 8) / 3)));

    for (var p = 7; p >= 0; p--) {
      var idx = 7 - p;
      var cx = padX + idx * slotW + slotW / 2;
      var topY = 8;
      // 3 input cells
      for (var bit = 2; bit >= 0; bit--) {
        var bx = cx + (1 - bit) * (box + 1) - box / 2;
        var on = (p >> bit) & 1;
        ctx.fillStyle = on ? col : (dark ? "#111" : "#fff");
        ctx.fillRect(bx, topY, box, box);
        ctx.strokeStyle = col; ctx.lineWidth = 0.8;
        ctx.strokeRect(bx, topY, box, box);
      }
      // 1 output cell below center
      var outBit = (rule >> p) & 1;
      var oy = topY + box + 4;
      ctx.fillStyle = outBit ? accent : (dark ? "#111" : "#fff");
      ctx.fillRect(cx - box / 2, oy, box, box);
      ctx.strokeStyle = outBit ? accent : col; ctx.lineWidth = 0.9;
      ctx.strokeRect(cx - box / 2, oy, box, box);
    }

    // Divider line
    ctx.strokeStyle = col; ctx.globalAlpha = 0.2; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padX, stripH); ctx.lineTo(W - padX, stripH); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- BOTTOM: Unfolding automaton grid ---
    var gridT = stripH + 6, gridB = H - 8;
    var gridH = gridB - gridT, gridW = W - 2 * padX;
    var cols = 2 * steps + 1;
    var cell = Math.min(gridW / cols, gridH / steps);
    var totalW = cols * cell, totalH = steps * cell;
    var x0 = (W - totalW) / 2;
    var y0 = gridT + (gridH - totalH) / 2;

    var row = new Uint8Array(cols);
    if (rule === 184) {
      // Deterministic traffic seed so Rule 184 shows jam/free-flow waves
      var seed = 1337;
      for (var k = 0; k < cols; k++) {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        row[k] = (seed % 100) < 48 ? 1 : 0;
      }
    } else {
      row[steps] = 1;
    }

    var activeCells = 0;
    ctx.fillStyle = col;
    for (var r = 0; r < steps; r++) {
      for (var c = 0; c < cols; c++) {
        if (row[c]) {
          activeCells++;
          ctx.fillRect(x0 + c * cell, y0 + r * cell, Math.max(1, cell - 0.2), Math.max(1, cell - 0.2));
        }
      }
      row = stepRow(row, rule);
    }

    var bin = rule.toString(2);
    while (bin.length < 8) bin = "0" + bin;
    var totalGrid = steps * cols;
    out.textContent = "Rule " + rule + " (" + bin + ", 8 bits fixed) · " + steps +
      " steps · " + totalGrid.toLocaleString("en-US") + " cells computed (" +
      activeCells.toLocaleString("en-US") + " active)";
  }

  selRule.addEventListener("change", draw);
  inSteps.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
