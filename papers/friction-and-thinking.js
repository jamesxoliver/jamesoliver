(function () {
  var fig = document.getElementById('friction-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inF = document.getElementById('friction-lvl');

  var eras = [
    { f: 85, label: 'hand copying' },
    { f: 65, label: 'typewriter' },
    { f: 40, label: 'word processor' },
    { f: 18, label: 'modern drafting' }
  ];

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var fric = +inF.value; // % of hour spent encoding
    var think = 100 - fric;
    var L = 16, R = W - 16, bw = R - L;
    var barY = 26, barH = Math.max(30, H * 0.34);

    var fricCol = dark ? '#ff8a4c' : '#c84b1c';
    var thinkCol = dark ? '#7ea2ff' : '#2f62cf';
    var fW = bw * (fric / 100), tW = bw - fW;

    // Encoding friction block
    ctx.fillStyle = fricCol; ctx.globalAlpha = 0.22;
    ctx.fillRect(L, barY, fW, barH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = fricCol; ctx.lineWidth = 1.4;
    ctx.strokeRect(L, barY, fW, barH);

    // Thinking block
    ctx.fillStyle = thinkCol; ctx.globalAlpha = 0.22;
    ctx.fillRect(L + fW, barY, tW, barH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = thinkCol; ctx.lineWidth = 1.4;
    ctx.strokeRect(L + fW, barY, tW, barH);

    // Inside labels
    ctx.font = '12px sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    if (fW > 78) { ctx.fillStyle = col; ctx.fillText('encoding ' + fric + '%', L + fW / 2, barY + barH / 2); }
    if (tW > 78) { ctx.fillStyle = col; ctx.fillText('thinking ' + think + '%', L + fW + tW / 2, barY + barH / 2); }

    // Historical era ticks below
    var ty = barY + barH + 22;
    ctx.strokeStyle = col; ctx.globalAlpha = 0.3; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, ty); ctx.lineTo(R, ty); ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.font = '11px sans-serif'; ctx.textBaseline = 'top';
    eras.forEach(function (e) {
      var x = L + bw * (e.f / 100);
      var near = Math.abs(e.f - fric) <= 10;
      ctx.fillStyle = near ? fricCol : col;
      ctx.globalAlpha = near ? 1 : 0.6;
      ctx.beginPath(); ctx.arc(x, ty, near ? 4.5 : 3, 0, 2 * Math.PI); ctx.fill();
      if (W > 420 || near) {
        ctx.textAlign = 'center';
        ctx.fillText(e.label, Math.max(46, Math.min(W - 46, x)), ty + 8);
      }
    });
    ctx.globalAlpha = 1;

    var fMin = Math.round(60 * fric / 100), tMin = 60 - fMin;
    out.textContent = 'in a 60-minute session: ' + fMin + ' min encoding · ' + tMin + ' min thinking and testing (' + (tMin / Math.max(1, fMin)).toFixed(2) + '× thinking-to-encoding ratio)';
  }

  inF.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
