(function () {
  var fig = document.getElementById('shuffle-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inV = document.getElementById('shuffle-v');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  // Human cost of transport (kcal/kg/km): walk U-curve crosses flat run (0.98) at exact 4.50 mph
  function walkCost(v) { return 0.55 + (0.43 / 2.25) * Math.pow(v - 3.0, 2); }
  function runCost(v) { return 0.98 + 0.004 * Math.max(0, v - 6); }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var v = +inV.value;
    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var runCol = dark ? '#7ea2ff' : '#2f62cf';

    // Left panel: Walk vs Run cost of transport (2 to 11 mph)
    var split = W * 0.56;
    var L = 24, R = split - 14, T = 22, B = H - 26;
    function X(s) { return L + (R - L) * (s - 2) / 9; }
    function Y(c) { return B - (B - T) * Math.min(c, 1.8) / 1.8; }

    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var s = 2; s <= 5.8; s += 0.1) {
      var c = walkCost(s);
      if (s === 2) ctx.moveTo(X(s), Y(c)); else ctx.lineTo(X(s), Y(c));
    }
    ctx.stroke();

    ctx.strokeStyle = runCol; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var s = 3.5; s <= 11; s += 0.2) {
      var c = runCost(s);
      if (s === 3.5) ctx.moveTo(X(s), Y(c)); else ctx.lineTo(X(s), Y(c));
    }
    ctx.stroke();

    var vx = X(v);
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(vx, T); ctx.lineTo(vx, B); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '11px sans-serif';
    ctx.fillStyle = warnCol; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('walk', X(2.2), Y(walkCost(2.2)) - 4);
    ctx.fillStyle = runCol;
    ctx.fillText('run', X(7.2), Y(runCost(7.2)) - 5);

    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('2 mph', L + 12, B + 5); ctx.fillText('11 mph', R - 14, B + 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('cost / km', L, T - 4);

    // Right panel: smooth, strictly increasing midday heat load vs cooling capacity (1.0x)
    var rx = split + 14, rW = W - rx - 12;
    var humRatio = 0.24 + 0.105 * v;                                     // crosses 1.0 near 7.2 mph
    var quadRatio = 0.28 + 0.16 * v + 0.06 * Math.max(0, v - 4.5);       // continuous, crosses 1.0 at exact 4.5 mph

    var plotH = B - T;
    var barH = Math.max(14, Math.min(18, plotH * 0.22));
    var yH = T + plotH * 0.20, yQ = T + plotH * 0.64;
    var capX = rx + rW * 0.55;

    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(capX, T); ctx.lineTo(capX, B); ctx.stroke();
    ctx.setLineDash([]);

    function drawHeat(y, label, ratio) {
      var c = ratio <= 1 ? okCol : warnCol;
      var w = Math.min(rW, rW * 0.55 * ratio);
      ctx.fillStyle = c; ctx.globalAlpha = 0.24; ctx.fillRect(rx, y, w, barH);
      ctx.globalAlpha = 1; ctx.strokeStyle = c; ctx.lineWidth = 1.4; ctx.strokeRect(rx, y, w, barH);
      ctx.fillStyle = col; ctx.font = '10.5px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(label + ' ' + ratio.toFixed(2) + '×', rx, y - 3);
    }

    drawHeat(yH, 'human', humRatio);
    drawHeat(yQ, 'antelope', quadRatio);

    ctx.fillStyle = col; ctx.font = '10.5px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('cooling limit', capX, B + 5);

    var gait = v < 4.5 ? 'walking is cheaper' : 'jogging is cheaper';
    var thermal = (humRatio <= 1 && quadRatio > 1)
      ? 'pursuit window: human stays cool while antelope overheats'
      : (humRatio > 1 ? 'too fast: both overheat' : 'too slow: antelope can rest and pant');
    out.textContent = v.toFixed(1) + ' mph · ' + gait + ' · ' + thermal;
  }

  inV.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
