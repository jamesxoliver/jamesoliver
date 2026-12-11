(function () {
  var fig = document.getElementById('particle-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inN = document.getElementById('particle-n');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function era(n) {
    if (n <= 1) return 'whole food (~10,000 μm)';
    if (n <= 3) return 'chewed (~1,000–3,000 μm)';
    if (n <= 6) return 'stone-ground (~500 μm)';
    if (n <= 11) return 'roller-milled (~100 μm)';
    return 'ultra-processed (<50 μm)';
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var n = +inN.value;
    var acc = dark ? '#ff8a4c' : '#c84b1c';
    var pad = 18;
    var boxS = Math.min(H - 42, W * 0.34);
    var bx = pad + 10, by = (H - boxS) / 2 - 4;

    // Left: 2D cross-section of 1 fixed-volume cube cut into n x n squares (representing n^3 cubes)
    var gap = n > 1 ? Math.min(3, Math.max(0.8, 12 / n)) : 0;
    var cell = (boxS - gap * (n - 1)) / n;
    ctx.fillStyle = acc; ctx.strokeStyle = col;
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < n; j++) {
        var x = bx + i * (cell + gap), y = by + j * (cell + gap);
        ctx.globalAlpha = 0.16; ctx.fillRect(x, y, cell, cell);
        ctx.globalAlpha = 0.85; ctx.lineWidth = n > 10 ? 0.65 : 1.1;
        ctx.strokeRect(x, y, cell, cell);
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = col; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('same mass (' + (n * n * n).toLocaleString('en-US') + (n === 1 ? ' piece)' : ' pieces)'), bx + boxS / 2, by + boxS + 7);

    // Right: surface area bar (scales linearly with n = 1/r) vs constant mass bar
    var rx = bx + boxS + 44, rW = Math.max(80, W - rx - pad);
    var mY = by + boxS * 0.22, sY = by + boxS * 0.62, barH = 18;

    ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = col; ctx.fillText('total mass (volume = 1.00×)', rx, mY - 4);
    ctx.fillStyle = col; ctx.globalAlpha = 0.22;
    ctx.fillRect(rx, mY, rW / 16, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = col; ctx.lineWidth = 1.2;
    ctx.strokeRect(rx, mY, rW / 16, barH);

    ctx.fillStyle = acc; ctx.fillText('exposed surface area (' + n + '× baseline)', rx, sY - 4);
    ctx.fillStyle = acc; ctx.globalAlpha = 0.25;
    ctx.fillRect(rx, sY, rW * (n / 16), barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = acc; ctx.lineWidth = 1.4;
    ctx.strokeRect(rx, sY, rW * (n / 16), barH);

    // Reference outline for max bar
    ctx.strokeStyle = col; ctx.globalAlpha = 0.18; ctx.lineWidth = 1;
    ctx.strokeRect(rx, sY, rW, barH);
    ctx.globalAlpha = 1;

    out.textContent = n + (n === 1 ? ' cut' : ' cuts') + ' per side · ' + (n * n * n).toLocaleString('en-US') +
      ' particles · exposed surface area: ' + n + '× · ' + era(n);
  }

  inN.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
