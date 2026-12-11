(function () {
  var fig = document.getElementById('deck-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inN = document.getElementById('deck-n');
  var deck = [], shuffles = 0, sorted = 0, shown = [], tick = 0, visible = true, hitFlash = 0;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
  function isDark() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }

  function reset() {
    var n = +inN.value;
    deck = [];
    for (var i = 0; i < 2 * n; i++) deck.push(i < n ? 0 : 1);
    shuffles = 0; sorted = 0; shown = deck.slice(); hitFlash = 0;
  }

  function shuffle() {
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = deck[i];
      deck[i] = deck[j]; deck[j] = t;
    }
  }

  function inSuits(arr) {
    var c = 0;
    for (var i = 1; i < arr.length; i++) if (arr[i] !== arr[i - 1]) c++;
    return c <= 1;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(b.width * d) || cv.height !== Math.round(b.height * d)) {
      cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    var red = dark ? '#ff8a4c' : '#c84b1c';
    ctx.clearRect(0, 0, W, H);

    if (hitFlash > 0) {
      ctx.fillStyle = red; ctx.globalAlpha = 0.08 * hitFlash;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    var m = shown.length;
    var cw = Math.min(44, (W - 32) / m), ch = Math.min(H - 36, cw * 1.35);
    var x0 = (W - cw * m) / 2, y0 = (H - ch - 18) / 2;

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = Math.max(12, Math.round(cw * 0.42)) + 'px serif';
    for (var i = 0; i < m; i++) {
      var x = x0 + i * cw + 3, w = cw - 6;
      ctx.lineWidth = 1.4;
      if (shown[i] === 0) {
        ctx.fillStyle = red; ctx.globalAlpha = 0.14;
        ctx.fillRect(x, y0, w, ch);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = red; ctx.strokeRect(x, y0, w, ch);
        ctx.fillStyle = red; ctx.fillText('♥', x + w / 2, y0 + ch / 2 + 1);
      } else {
        ctx.strokeStyle = col; ctx.strokeRect(x, y0, w, ch);
        ctx.fillStyle = col; ctx.fillText('♠', x + w / 2, y0 + ch / 2 + 1);
      }
    }

    // Bottom comparison strip: observed vs Theorem 1 on a log scale (0.05% to 100%)
    var n = +inN.value, pred = 2 * fact(n) * fact(n) / fact(2 * n);
    var obs = shuffles ? sorted / shuffles : 0;
    var LOG_MIN = Math.log10(0.0005), LOG_MAX = 0;
    function logFrac(p) {
      if (p <= 0) return 0;
      return Math.max(0, Math.min(1, (Math.log10(Math.max(p, 0.0005)) - LOG_MIN) / (LOG_MAX - LOG_MIN)));
    }
    var barL = 16, barR = W - 16, barW = barR - barL, by = H - 14;
    ctx.fillStyle = col; ctx.globalAlpha = 0.15;
    ctx.fillRect(barL, by, barW, 5);
    ctx.globalAlpha = 1;
    ctx.fillStyle = red;
    ctx.fillRect(barL, by, barW * logFrac(obs), 5);
    // Theorem 1 tick
    var px = barL + barW * logFrac(pred);
    ctx.strokeStyle = col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, by - 3); ctx.lineTo(px, by + 8); ctx.stroke();

    out.textContent = shuffles.toLocaleString('en-US') + ' shuffles · landed in suits: ' + (100 * obs).toFixed(2) +
      '% · ratio of the counts (tick, log scale): ' + (100 * pred).toFixed(2) + '%';
  }

  function frame() {
    if (visible && !document.hidden) {
      var gotHit = false;
      for (var k = 0; k < 40; k++) {
        shuffle(); shuffles++;
        if (inSuits(deck)) { sorted++; gotHit = true; shown = deck.slice(); }
      }
      if (gotHit) hitFlash = 1;
      else {
        if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - 0.08);
        if (tick++ % 20 === 0) shown = deck.slice();
      }
      draw();
    }
    requestAnimationFrame(frame);
  }

  if (typeof IntersectionObserver !== 'undefined') {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(cv);
  }

  function runBatch(count) {
    for (var k = 0; k < count; k++) {
      shuffle(); shuffles++;
      if (inSuits(deck)) sorted++;
    }
    shown = deck.slice();
  }

  function onInput() {
    reset();
    if (still) runBatch(5000);
    draw();
  }

  inN.addEventListener('input', onInput);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  reset();
  if (still) { runBatch(5000); draw(); }
  else { draw(); requestAnimationFrame(frame); }
})();
