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
    var padL = 56, padR = 24, padT = 22, padB = 34;
    var size = Math.min(W - padL - padR, H - padT - padB);
    var x0 = (W - size) / 2 + 12, y0 = padT + (H - padT - padB - size) / 2;
    return { W: W, H: H, x0: x0, y0: y0, s: size };
  }

  function draw() {
    var g = geom(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(g.W * d); cv.height = Math.round(g.H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, g.W, g.H);

    var wv = +inW.value / 100, tv = +inT.value / 100; // -1..1
    var gap = Math.abs(wv - tv) / 2;
    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var ptCol = gap > 0.35 ? warnCol : okCol;

    var cx = g.x0 + g.s / 2, cy = g.y0 + g.s / 2;
    var px = cx + wv * (g.s / 2), py = cy - tv * (g.s / 2);

    // Subtle quadrant fills (green along aligned diagonal, warm-orange on mismatch quadrants)
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.06;
    ctx.fillRect(cx, g.y0, g.s / 2, g.s / 2);       // top-right: sincerity
    ctx.fillRect(g.x0, cy, g.s / 2, g.s / 2);       // bottom-left: bluntness
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.07;
    ctx.fillRect(cx, cy, g.s / 2, g.s / 2);         // bottom-right: sarcasm/strain
    ctx.fillRect(g.x0, g.y0, g.s / 2, g.s / 2);     // top-left: teasing/irony
    ctx.globalAlpha = 1;

    // Outer frame & axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(g.x0, g.y0, g.s, g.s);
    ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.moveTo(g.x0, cy); ctx.lineTo(g.x0 + g.s, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, g.y0); ctx.lineTo(cx, g.y0 + g.s); ctx.stroke();

    // Alignment diagonal (words == tone)
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(g.x0, g.y0 + g.s); ctx.lineTo(g.x0 + g.s, g.y0); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Quadrant labels
    ctx.fillStyle = col; ctx.globalAlpha = 0.65; ctx.font = '11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('sincerity', cx + g.s * 0.25, g.y0 + g.s * 0.22);
    ctx.fillText('teasing / irony', g.x0 + g.s * 0.25, g.y0 + g.s * 0.22);
    ctx.fillText('sarcasm / strain', cx + g.s * 0.25, cy + g.s * 0.28);
    ctx.fillText('blunt / hostile', g.x0 + g.s * 0.25, cy + g.s * 0.28);
    ctx.globalAlpha = 1;

    // Axis labels
    ctx.font = '11px sans-serif'; ctx.fillStyle = col;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('cold words', g.x0, g.y0 + g.s + 8);
    ctx.textAlign = 'right';
    ctx.fillText('warm words', g.x0 + g.s, g.y0 + g.s + 8);

    ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText('warm', g.x0 - 8, g.y0 + 2);
    ctx.fillText('tone', g.x0 - 8, g.y0 + 15);
    ctx.textBaseline = 'bottom';
    ctx.fillText('tense', g.x0 - 8, g.y0 + g.s - 14);
    ctx.fillText('tone', g.x0 - 8, g.y0 + g.s - 1);

    // Distance line from alignment diagonal
    var diagVal = (wv + tv) / 2;
    var dx = cx + diagVal * (g.s / 2), dy = cy - diagVal * (g.s / 2);
    if (gap > 0.03) {
      ctx.strokeStyle = ptCol; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(px, py); ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draggable point
    ctx.fillStyle = ptCol; ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.arc(px, py, 13, 0, 2 * Math.PI); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = ptCol;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = dark ? '#111' : '#fff'; ctx.lineWidth = 1.5; ctx.stroke();

    var read;
    if (gap < 0.25) read = wv > 0.15 ? 'sincerity · aligned warmth' : (wv < -0.15 ? 'blunt / hostile · aligned coldness' : 'neutral');
    else if (wv > 0 && tv < 0) read = 'sarcasm or strain · tense voice overrides warm words';
    else if (wv < 0 && tv > 0) read = 'teasing or irony · warm voice softens cold words';
    else read = 'mismatch · listener weights the vocal tone';

    out.textContent = 'coherence: ' + Math.round((1 - gap) * 100) + '% · ' + read;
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
