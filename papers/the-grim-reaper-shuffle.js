(function () {
  var fig = document.getElementById('shuffle-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inV = document.getElementById('shuffle-v');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  // Approximate human cost of transport (kcal / kg / km): walk U-curve vs flat run
  function walkCost(v) { return 0.55 + 0.14 * Math.pow(v - 3.0, 2); }
  function runCost(v) { return 0.98 + 0.005 * Math.max(0, v - 6); }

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
    var split = W * 0.58;
    var L = 36, R = split - 16, T = 22, B = H - 28;
    function X(s) { return L + (R - L) * (s - 2) / 9; }
    function Y(c) { return B - (B - T) * Math.min(c, 1.8) / 1.8; }

    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Walk curve (up to ~6.5 mph)
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var s = 2; s <= 6.2; s += 0.1) {
      var c = walkCost(s);
      if (s === 2) ctx.moveTo(X(s), Y(c)); else ctx.lineTo(X(s), Y(c));
    }
    ctx.stroke();

    // Run curve
    ctx.strokeStyle = runCol; ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var s = 3.5; s <= 11; s += 0.2) {
      var c = runCost(s);
      if (s === 3.5) ctx.moveTo(X(s), Y(c)); else ctx.lineTo(X(s), Y(c));
    }
    ctx.stroke();

    // Current speed line
    var vx = X(v);
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(vx, T); ctx.lineTo(vx, B); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '11px sans-serif';
    ctx.fillStyle = warnCol; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('walk', X(2.3), Y(walkCost(2.3)) - 4);
    ctx.fillStyle = runCol;
    ctx.fillText('run', X(7.5), Y(runCost(7.5)) - 5);

    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('2 mph', L + 10, B + 6); ctx.fillText('11 mph', R - 14, B + 6);
    ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('cost per mile', L, T - 5);

    // Right panel: Heat balance bars (Q_gen / Q_cool_max) in midday heat
    var rx = split + 18, rW = W - rx - 16;
    // Human sweating keeps ratio <= 1 up to ~7.5 mph; quadruped forced to gallop exceeds 1 above ~4.5 mph
    var humRatio = 0.22 + 0.105 * v;
    var quadRatio = v < 4.2 ? 0.35 + 0.12 * v : 0.72 + 0.18 * (v - 4.2);

    var yH = T + 18, yQ = T + 72, barH = 18;
    var capX = rx + rW * 0.55; // ratio = 1.0 line

    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(capX, T); ctx.lineTo(capX, B); ctx.stroke();
    ctx.setLineDash([]);

    function drawHeat(y, label, ratio) {
      var c = ratio <= 1 ? okCol : warnCol;
      var w = Math.min(rW, rW * 0.55 * ratio);
      ctx.fillStyle = c; ctx.globalAlpha = 0.24; ctx.fillRect(rx, y, w, barH);
      ctx.globalAlpha = 1; ctx.strokeStyle = c; ctx.lineWidth = 1.4; ctx.strokeRect(rx, y, w, barH);
      ctx.fillStyle = col; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(label + ' (' + ratio.toFixed(2) + '×)', rx, y - 3);
    }

    drawHeat(yH, 'human (sweat)', humRatio);
    drawHeat(yQ, 'antelope (pant)', quadRatio);

    ctx.fillStyle = col; ctx.font = '10.5px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('cooling limit (1.0×)', capX, B + 6);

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
