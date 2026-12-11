(function () {
  var fig = document.getElementById('speech-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inW = document.getElementById('speech-w'), inT = document.getElementById('speech-t');
  var dragging = false;

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function geom() {
    var b = cv.getBoundingClientRect();
    var W = b.width, H = b.height;
    var padL = 52, padR = 16, padT = 16, padB = 30;
    var size = Math.max(80, Math.min(W - padL - padR, H - padT - padB));
    var x0 = padL + (W - padL - padR - size) / 2, y0 = padT + (H - padT - padB - size) / 2;
    return { W: W, H: H, x0: x0, y0: y0, s: size };
  }

  function draw() {
    var g = geom(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(g.W * d); cv.height = Math.round(g.H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, g.W, g.H);

    var wv = +inW.value / 100, tv = +inT.value / 100;
    var gap = Math.abs(wv - tv) / 2; // 0 = aligned, 1 = opposite
    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var isMismatch = gap >= 0.25;
    var ptCol = isMismatch ? warnCol : okCol;

    var cx = g.x0 + g.s / 2, cy = g.y0 + g.s / 2;
    var px = cx + wv * (g.s / 2), py = cy - tv * (g.s / 2);

    ctx.fillStyle = okCol; ctx.globalAlpha = 0.06;
    ctx.fillRect(cx, g.y0, g.s / 2, g.s / 2);
    ctx.fillRect(g.x0, cy, g.s / 2, g.s / 2);
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.07;
    ctx.fillRect(cx, cy, g.s / 2, g.s / 2);
    ctx.fillRect(g.x0, g.y0, g.s / 2, g.s / 2);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(g.x0, g.y0, g.s, g.s);
    ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.moveTo(g.x0, cy); ctx.lineTo(g.x0 + g.s, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, g.y0); ctx.lineTo(cx, g.y0 + g.s); ctx.stroke();
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(g.x0, g.y0 + g.s); ctx.lineTo(g.x0 + g.s, g.y0); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Responsive quadrant labels so zero clipping on 360px mobile
    var compact = g.s < 190;
    ctx.fillStyle = col; ctx.globalAlpha = 0.65;
    ctx.font = (compact ? '10px sans-serif' : '11px sans-serif');
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('sincerity', cx + g.s * 0.25, g.y0 + g.s * 0.22);
    ctx.fillText(compact ? 'teasing' : 'teasing / irony', g.x0 + g.s * 0.25, g.y0 + g.s * 0.22);
    ctx.fillText(compact ? 'sarcasm' : 'sarcasm / strain', cx + g.s * 0.25, cy + g.s * 0.28);
    ctx.fillText(compact ? 'hostile' : 'blunt / hostile', g.x0 + g.s * 0.25, cy + g.s * 0.28);
    ctx.globalAlpha = 1;

    // Axis labels
    ctx.font = '11px sans-serif'; ctx.fillStyle = col;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('cold words', g.x0, g.y0 + g.s + 7);
    ctx.textAlign = 'right';
    ctx.fillText('warm words', g.x0 + g.s, g.y0 + g.s + 7);

    ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText('warm', g.x0 - 7, g.y0 + 2);
    ctx.fillText('tone', g.x0 - 7, g.y0 + 14);
    ctx.textBaseline = 'bottom';
    ctx.fillText('tense', g.x0 - 7, g.y0 + g.s - 13);
    ctx.fillText('tone', g.x0 - 7, g.y0 + g.s - 1);

    // Distance line to alignment diagonal
    var diagVal = (wv + tv) / 2;
    var dx = cx + diagVal * (g.s / 2), dy = cy - diagVal * (g.s / 2);
    if (gap > 0.03) {
      ctx.strokeStyle = ptCol; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(px, py); ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = ptCol; ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.arc(px, py, 12, 0, 2 * Math.PI); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = ptCol;
    ctx.beginPath(); ctx.arc(px, py, 5.5, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = dark ? '#111' : '#fff'; ctx.lineWidth = 1.5; ctx.stroke();

    var avg = (wv + tv) / 2;
    var read;
    if (!isMismatch) read = avg > 0.15 ? 'sincerity · aligned warmth' : (avg < -0.15 ? 'blunt / hostile · aligned coldness' : 'neutral');
    else if (wv > tv) read = 'sarcasm or strain · tense voice overrides warmer words';
    else read = 'teasing or irony · warm voice softens colder words';

    out.textContent = 'alignment: ' + Math.round((1 - gap) * 100) + '% · ' + read;
  }

  function setFromPointer(e) {
    var b = cv.getBoundingClientRect(), g = geom();
    var mx = e.clientX - b.left, my = e.clientY - b.top;
    var w = Math.max(-1, Math.min(1, (mx - (g.x0 + g.s / 2)) / (g.s / 2)));
    var t = Math.max(-1, Math.min(1, ((g.y0 + g.s / 2) - my) / (g.s / 2)));
    inW.value = String(Math.round(w * 20) * 5);
    inT.value = String(Math.round(t * 20) * 5);
    draw();
  }

  cv.style.cursor = 'crosshair';
  cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', function (e) { dragging = true; cv.setPointerCapture(e.pointerId); setFromPointer(e); });
  cv.addEventListener('pointermove', function (e) { if (dragging) setFromPointer(e); });
  cv.addEventListener('pointerup', function () { dragging = false; });

  [inW, inT].forEach(function (el) { el.addEventListener('input', draw); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
