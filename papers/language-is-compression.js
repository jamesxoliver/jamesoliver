(function () {
  var fig = document.getElementById('spectrum-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inN = document.getElementById('spectrum-n');
  var MIN_NM = 380, MAX_NM = 740, SPAN = MAX_NM - MIN_NM;

  function nmToRgb(nm) {
    var r = 0, g = 0, b = 0, f = 1;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else { r = 1; }
    if (nm < 420) f = 0.3 + 0.7 * (nm - 380) / 40;
    else if (nm > 700) f = 0.3 + 0.7 * (740 - nm) / 40;
    function c(v) { return Math.round(255 * Math.pow(Math.max(0, v * f), 0.8)); }
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color;
    ctx.clearRect(0, 0, W, H);

    var N = +inN.value;
    var L = 12, R = W - 12, barW = R - L;
    var topY = 22, barH = Math.max(22, (H - 66) / 2), botY = topY + barH + 22;

    // Top bar: continuous spectrum (clipped strictly inside [L, R])
    ctx.save();
    ctx.beginPath(); ctx.rect(L, topY, barW, barH); ctx.clip();
    var steps = Math.max(120, Math.round(barW));
    for (var i = 0; i < steps; i++) {
      var t = i / steps;
      ctx.fillStyle = nmToRgb(MIN_NM + t * SPAN);
      ctx.fillRect(L + t * barW, topY, Math.ceil(barW / steps) + 1, barH);
    }
    ctx.restore();

    // Bottom bar: N discrete word buckets (clipped strictly inside [L, R])
    ctx.save();
    ctx.beginPath(); ctx.rect(L, botY, barW, barH); ctx.clip();
    var bw = barW / N;
    for (var k = 0; k < N; k++) {
      var midNm = MIN_NM + ((k + 0.5) / N) * SPAN;
      ctx.fillStyle = nmToRgb(midNm);
      ctx.fillRect(L + k * bw, botY, Math.ceil(bw) + 0.5, barH);
    }
    // High-contrast double-stroke cut lines (visible on both dark violet and bright yellow)
    for (var k = 1; k < N; k++) {
      var x = L + k * bw;
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x, botY); ctx.lineTo(x, botY + barH); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, botY); ctx.lineTo(x, botY + barH); ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(L, topY, barW, barH);
    ctx.strokeRect(L, botY, barW, barH);

    ctx.font = '11.5px sans-serif'; ctx.textBaseline = 'bottom'; ctx.textAlign = 'left';
    ctx.fillText('continuous light (380 to 740 nm)', L, topY - 4);
    ctx.fillText(N + ' discrete words', L, botY - 4);

    var scope = SPAN / N, maxErr = scope / 2;
    out.textContent = N + ' words · scope: ' + scope.toFixed(1) + ' nm per word · max error at a cut: ±' + maxErr.toFixed(1) + ' nm';
  }

  inN.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
