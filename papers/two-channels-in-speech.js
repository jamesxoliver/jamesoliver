(function () {
  var fig = document.getElementById('speech-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inW = document.getElementById('speech-w'), inT = document.getElementById('speech-t');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var wv = +inW.value / 100, tv = +inT.value / 100;
    var gap = Math.abs(wv - tv) / 2; // 0 = aligned, 1 = opposite
    var trust = 1 - gap;
    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var wordCol = dark ? '#7ea2ff' : '#2f62cf';
    var toneCol = gap > 0.35 ? warnCol : okCol;

    var L = 16, R = W - 16, bw = R - L;
    var y1 = H * 0.28, y2 = H * 0.62, amp = Math.min(18, H * 0.13);

    // Channel 1: discrete word blocks
    ctx.strokeStyle = col; ctx.globalAlpha = 0.2; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, y1); ctx.lineTo(R, y1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L, y2); ctx.lineTo(R, y2); ctx.stroke();
    ctx.globalAlpha = 1;

    var tokens = 8, tw = bw / tokens;
    ctx.fillStyle = wordCol;
    for (var i = 0; i < tokens; i++) {
      var h = Math.max(3, Math.abs(wv) * amp);
      var bx = L + i * tw + 4, w = tw - 8;
      ctx.globalAlpha = 0.25 + 0.55 * Math.abs(wv);
      ctx.fillRect(bx, wv >= 0 ? y1 - h : y1, w, h);
    }
    ctx.globalAlpha = 1;

    // Channel 2: continuous vocal prosody wave (smooth when warm, jagged/high-freq when tense)
    ctx.strokeStyle = toneCol; ctx.lineWidth = 2;
    ctx.beginPath();
    var freq = tv < 0 ? 5 + 6 * Math.abs(tv) : 2.5 + 1.5 * tv;
    for (var x = 0; x <= bw; x += 2) {
      var u = x / bw;
      var wave = Math.sin(u * Math.PI * 2 * freq) * (4 + 8 * Math.abs(tv)) - tv * amp * 0.65;
      if (x === 0) ctx.moveTo(L + x, y2 + wave); else ctx.lineTo(L + x, y2 + wave);
    }
    ctx.stroke();

    // Bottom coherence bar
    var barY = H - 16, barH = 6;
    ctx.fillStyle = col; ctx.globalAlpha = 0.15;
    ctx.fillRect(L, barY, bw, barH);
    ctx.globalAlpha = 1;
    ctx.fillStyle = toneCol;
    ctx.fillRect(L, barY, bw * trust, barH);

    ctx.fillStyle = col; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('channel 1: words (' + (wv > 0.15 ? 'warm' : wv < -0.15 ? 'cold' : 'neutral') + ')', L, y1 - amp - 2);
    ctx.fillText('channel 2: vocal tone (' + (tv > 0.15 ? 'relaxed' : tv < -0.15 ? 'tense' : 'flat') + ')', L, y2 - amp - 2);

    var read;
    if (gap < 0.25) read = wv > 0.15 ? 'aligned warmth · high trust' : (wv < -0.15 ? 'aligned bluntness · clear signal' : 'neutral · low signal');
    else if (wv > 0 && tv < 0) read = 'mismatch (warm words, tense voice) · heard as strain or sarcasm';
    else if (wv < 0 && tv > 0) read = 'mismatch (cold words, warm voice) · heard as teasing or irony';
    else read = 'partial mismatch · listener discounts the words';

    out.textContent = 'coherence: ' + Math.round(trust * 100) + '% · ' + read;
  }

  [inW, inT].forEach(function (el) { el.addEventListener('input', draw); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
