(function () {
  var fig = document.getElementById('particle-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inN = document.getElementById('particle-n');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var n = +inN.value;
    var acc = dark ? '#ff8a4c' : '#c84b1c';
    var pad = 14;
    var boxS = Math.min(H - 38, W * 0.32);
    var bx = pad + 4, by = (H - boxS) / 2 - 6;

    // Left: 2D cross-section of 1 fixed-volume cube divided into n x n x n cubes
    var gap = n > 1 ? Math.min(2.5, Math.max(0.6, 10 / n)) : 0;
    var cell = (boxS - gap * (n - 1)) / n;
    ctx.fillStyle = acc; ctx.strokeStyle = col;
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < n; j++) {
        var x = bx + i * (cell + gap), y = by + j * (cell + gap);
        ctx.globalAlpha = 0.16; ctx.fillRect(x, y, cell, cell);
        ctx.globalAlpha = 0.85; ctx.lineWidth = n > 10 ? 0.6 : 1.1;
        ctx.strokeRect(x, y, cell, cell);
      }
    }
    ctx.globalAlpha = 1;
    var pieces = n * n * n;
    ctx.fillStyle = col; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(pieces.toLocaleString('en-US') + (pieces === 1 ? ' piece' : ' pieces'), bx + boxS / 2, by + boxS + 6);

    // Right: mass bar (constant 100%) above surface area bar (1x to 16x)
    var rx = bx + boxS + 26, rW = Math.max(80, W - rx - pad);
    var barH = 16;
    var mY = Math.max(26, H * 0.28), sY = Math.max(mY + barH + 26, H * 0.66);

    ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = col; ctx.fillText('mass (fixed 1×)', rx, mY - 4);
    ctx.fillStyle = col; ctx.globalAlpha = 0.20; ctx.fillRect(rx, mY, rW, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.strokeRect(rx, mY, rW, barH);

    ctx.fillStyle = acc; ctx.fillText('surface area (' + n + '×)', rx, sY - 4);
    ctx.fillStyle = acc; ctx.globalAlpha = 0.25; ctx.fillRect(rx, sY, rW * (n / 16), barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = acc; ctx.lineWidth = 1.4; ctx.strokeRect(rx, sY, rW * (n / 16), barH);
    ctx.strokeStyle = col; ctx.globalAlpha = 0.2; ctx.lineWidth = 1; ctx.strokeRect(rx, sY, rW, barH);
    ctx.globalAlpha = 1;

    var sizeUm = Math.round(10000 / n);
    out.textContent = n + (n === 1 ? ' division' : ' divisions') + ' per side · ' +
      pieces.toLocaleString('en-US') + (pieces === 1 ? ' particle' : ' particles') +
      ' · side length from 1 cm: ' + sizeUm.toLocaleString('en-US') + ' μm · surface area: ' + n + '×';
  }

  inN.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
