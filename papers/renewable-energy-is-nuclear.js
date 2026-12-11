(function () {
  var fig = document.getElementById('delay-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var pick = document.getElementById('delay-pick');
  var YEAR = 3.156e7, light = 1.496e11 / 2.998e8;
  var src = [
    { n: 'sunlight', s: light, col: '#e69500', dcol: '#ffb733', step: 'photons', path: 'straight from the Sun' },
    { n: 'wind', s: 5 * 86400, col: '#2f62cf', dcol: '#7ea2ff', step: 'warmed air', path: 'sunlight warms the air unevenly and the air moves' },
    { n: 'falling water', s: 1 * YEAR, col: '#1f8a9c', dcol: '#5bc8db', step: 'lifted vapor', path: 'sunlight lifts water as vapor and it falls as rain' },
    { n: 'wood', s: 30 * YEAR, col: '#2f7d4b', dcol: '#67c287', step: 'living plants', path: 'a plant holds sunlight in its growth' },
    { n: 'coal', s: 3e8 * YEAR, col: '#6e503d', dcol: '#c49d84', step: 'buried plants', path: 'plants hold sunlight and are buried' }
  ];
  var pts = [];

  function span(s) {
    if (s < 3600) return (s / 60).toFixed(1) + ' minutes';
    if (s < YEAR) return Math.round(s / 86400) + ' days';
    var y = s / YEAR;
    return y >= 1e6 ? Math.round(y / 1e6) + ' million years' : (y === 1 ? '1 year' : Math.round(y) + ' years');
  }

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var sunX = 28, L = 58, R = W - 26, y = H * 0.54;
    var lo = Math.log10(light), hi = Math.log10(3e8 * YEAR);
    function X(s) { return L + (R - L) * (Math.log10(s) - lo) / (hi - lo); }

    // Radiating Sun origin on the left
    var sunCol = dark ? '#ffb733' : '#d97706';
    ctx.save();
    ctx.strokeStyle = sunCol; ctx.fillStyle = sunCol; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(sunX, y, 7, 0, 2 * Math.PI); ctx.fill();
    for (var a = 0; a < 8; a++) {
      var ang = a * Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(ang) * 10, y + Math.sin(ang) * 10);
      ctx.lineTo(sunX + Math.cos(ang) * 14, y + Math.sin(ang) * 14);
      ctx.stroke();
    }
    ctx.restore();

    // Base log-time track
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1;
    ctx.globalAlpha = 0.35;
    ctx.beginPath(); ctx.moveTo(sunX + 16, y); ctx.lineTo(R, y); ctx.stroke();
    for (var k = Math.ceil(lo); k <= Math.floor(hi); k++) {
      var tx = L + (R - L) * (k - lo) / (hi - lo);
      ctx.beginPath(); ctx.moveTo(tx, y - 3); ctx.lineTo(tx, y + 3); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Highlight active delay span from Sun to selected source
    var sel = +pick.value, selObj = src[sel], selX = X(selObj.s);
    var activeCol = dark ? selObj.dcol : selObj.col;
    ctx.strokeStyle = activeCol; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sunX + 14, y); ctx.lineTo(selX, y); ctx.stroke();

    // Draw nodes
    pts = [];
    ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
    src.forEach(function (o, i) {
      var x = X(o.s), c = dark ? o.dcol : o.col, active = i === sel;
      pts.push({ x: x, y: y, i: i });
      if (active) {
        ctx.fillStyle = c; ctx.globalAlpha = 0.2;
        ctx.beginPath(); ctx.arc(x, y, 13, 0, 2 * Math.PI); ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath(); ctx.arc(x, y, active ? 7 : 4.5, 0, 2 * Math.PI);
      ctx.fillStyle = active ? c : (dark ? '#111' : '#fff');
      ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = active ? 2 : 1.5; ctx.stroke();

      if (W > 560 || active) {
        ctx.fillStyle = active ? col : col;
        ctx.globalAlpha = active ? 1 : 0.65;
        ctx.textBaseline = 'bottom';
        ctx.font = (active ? 'bold 12px sans-serif' : '11px sans-serif');
        ctx.fillText(o.n, Math.max(46, Math.min(W - 36, x)), y - 14);
        ctx.globalAlpha = 1;
      }
    });

    // Bottom labels: Sun + log scale bounds
    ctx.fillStyle = col; ctx.globalAlpha = 0.65; ctx.font = '11px sans-serif'; ctx.textBaseline = 'top';
    ctx.textAlign = 'center'; ctx.fillText('Sun', sunX, y + 16);
    ctx.textAlign = 'left'; ctx.fillText('8 min', L, y + 16);
    ctx.textAlign = 'right'; ctx.fillText('300 million years', R, y + 16);
    ctx.globalAlpha = 1;

    out.textContent = selObj.n + ' (' + selObj.step + '): ' + selObj.path + ' · delay since leaving the Sun: ' + span(selObj.s);
  }

  // Click directly on canvas to jump to nearest source
  cv.style.cursor = 'pointer';
  cv.addEventListener('click', function (e) {
    var b = cv.getBoundingClientRect(), mx = e.clientX - b.left;
    var best = 0, bestD = Infinity;
    pts.forEach(function (p) { var dist = Math.abs(mx - p.x); if (dist < bestD) { bestD = dist; best = p.i; } });
    pick.value = String(best);
    draw();
  });

  pick.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
