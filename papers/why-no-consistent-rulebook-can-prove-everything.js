(function () {
  "use strict";
  var fig = document.getElementById("diag-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var btnRand = document.getElementById("diag-rand");

  var N = 6;
  // 1 = H (halts), 0 = L (loops)
  var grid = [
    [1, 0, 1, 1, 0, 1],
    [0, 1, 1, 0, 1, 0],
    [1, 1, 0, 1, 0, 0],
    [0, 0, 1, 1, 1, 0],
    [1, 0, 0, 1, 0, 1],
    [0, 1, 0, 0, 1, 1]
  ];
  var layout = { x0: 0, y0: 0, cw: 1, ch: 1 };

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var compact = W < 420;
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    var leftPad = compact ? 42 : 58;
    var rightPad = compact ? 12 : 24;
    var topPad = compact ? 22 : 26;
    var botPad = 10;
    var gapD = compact ? 10 : 14;

    var gridW = W - leftPad - rightPad;
    var cw = gridW / N;
    var ch = (H - topPad - botPad - gapD) / (N + 1);
    layout = { x0: leftPad, y0: topPad, cw: cw, ch: ch };

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";

    // Column headers (inputs P1..P6)
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    for (var c = 0; c < N; c++) {
      ctx.fillText("on P" + (c + 1), leftPad + (c + 0.5) * cw, topPad * 0.52);
    }
    ctx.globalAlpha = 1;

    // 6x6 matrix
    for (var r = 0; r < N; r++) {
      var ry = topPad + r * ch;
      ctx.fillStyle = col; ctx.globalAlpha = 0.78;
      ctx.textAlign = "right";
      ctx.fillText("P" + (r + 1), leftPad - 8, ry + ch / 2);
      ctx.globalAlpha = 1;

      for (var c2 = 0; c2 < N; c2++) {
        var rx = leftPad + c2 * cw;
        var isDiag = r === c2;
        var val = grid[r][c2];

        if (isDiag) {
          ctx.fillStyle = blueCol; ctx.globalAlpha = 0.22;
          ctx.fillRect(rx + 1, ry + 1, cw - 2, ch - 2);
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = isDiag ? blueCol : col;
        ctx.globalAlpha = isDiag ? 0.9 : 0.22;
        ctx.lineWidth = isDiag ? 1.6 : 1;
        ctx.strokeRect(rx + 1, ry + 1, cw - 2, ch - 2);
        ctx.globalAlpha = 1;

        ctx.fillStyle = isDiag ? blueCol : col;
        ctx.font = (isDiag ? "bold " : "") + (compact ? "11px" : "12px") + " sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(val ? "H" : "L", rx + cw / 2, ry + ch / 2);
      }
    }

    // Rebel program D row along the bottom (flips every diagonal cell)
    var dy = topPad + N * ch + gapD;
    ctx.fillStyle = warnCol;
    ctx.font = "bold " + (compact ? "10px" : "11px") + " sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Rebel D", leftPad - 8, dy + ch / 2);

    var dSeq = [];
    for (var c3 = 0; c3 < N; c3++) {
      var dx = leftPad + c3 * cw;
      var rebelVal = grid[c3][c3] ? 0 : 1;
      dSeq.push(rebelVal ? "H" : "L");

      ctx.fillStyle = warnCol; ctx.globalAlpha = 0.18;
      ctx.fillRect(dx + 1, dy + 1, cw - 2, ch - 2);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = warnCol; ctx.lineWidth = 1.6;
      ctx.strokeRect(dx + 1, dy + 1, cw - 2, ch - 2);

      ctx.fillStyle = warnCol;
      ctx.font = "bold " + (compact ? "11px" : "12px") + " sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(rebelVal ? "H" : "L", dx + cw / 2, dy + ch / 2);
    }

    out.textContent = "Rebel D = [" + dSeq.join(" ") + "] · matches 0 of 6 rows (differs from every Pᵢ on its own diagonal cell)";
  }

  cv.style.cursor = "pointer";
  cv.addEventListener("click", function (e) {
    var b = cv.getBoundingClientRect();
    var mx = e.clientX - b.left, my = e.clientY - b.top;
    var c = Math.floor((mx - layout.x0) / layout.cw);
    var r = Math.floor((my - layout.y0) / layout.ch);
    if (r >= 0 && r < N && c >= 0 && c < N) {
      grid[r][c] = grid[r][c] ? 0 : 1;
      draw();
    }
  });

  if (btnRand) {
    btnRand.addEventListener("click", function () {
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) grid[r][c] = Math.random() < 0.5 ? 1 : 0;
      }
      draw();
    });
  }

  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
