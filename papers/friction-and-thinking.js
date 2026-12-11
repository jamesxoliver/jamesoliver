(function () {
  var fig = document.getElementById('friction-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inF = document.getElementById('friction-lvl');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var fric = +inF.value;
    var think = 100 - fric;
    var L = 16, R = W - 16, bw = R - L;
    var barY = 26, barH = Math.max(28, H - 56);

    var fricCol = dark ? '#ff8a4c' : '#c84b1c';
    var thinkCol = dark ? '#7ea2ff' : '#2f62cf';
    var fW = bw * (fric / 100), tW = bw - fW;

    // Top legend (always visible even when a segment is narrow)
    ctx.font = '11.5px sans-serif'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = fricCol; ctx.textAlign = 'left';
    ctx.fillText('encoding ' + fric + '%', L, barY - 5);
    ctx.fillStyle = thinkCol; ctx.textAlign = 'right';
    ctx.fillText('available for thinking ' + think + '%', R, barY - 5);

    ctx.fillStyle = fricCol; ctx.globalAlpha = 0.22; ctx.fillRect(L, barY, fW, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = fricCol; ctx.lineWidth = 1.4; ctx.strokeRect(L, barY, fW, barH);

    ctx.fillStyle = thinkCol; ctx.globalAlpha = 0.22; ctx.fillRect(L + fW, barY, tW, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = thinkCol; ctx.lineWidth = 1.4; ctx.strokeRect(L + fW, barY, tW, barH);

    // Bottom qualitative axis (no fabricated era percentages)
    ctx.fillStyle = col; ctx.globalAlpha = 0.65; ctx.font = '11px sans-serif'; ctx.textBaseline = 'top';
    ctx.textAlign = 'left'; ctx.fillText('low friction', L, barY + barH + 7);
    ctx.textAlign = 'right'; ctx.fillText('high friction', R, barY + barH + 7);
    ctx.globalAlpha = 1;

    var fMin = Math.round(60 * fric / 100), tMin = 60 - fMin;
    out.textContent = 'in a 60-minute session: ' + fMin + ' min encoding · up to ' + tMin + ' min left for thinking (' + (tMin / Math.max(1, fMin)).toFixed(2) + '× ratio)';
  }

  inF.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
