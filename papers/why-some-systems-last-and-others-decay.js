(function () {
  var fig = document.getElementById('decay-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inR = document.getElementById('decay-r'), inM = document.getElementById('decay-m');
  var DAYS = 240, RUNS = 10, A = 1.0;

  function exactT(rho, M) {
    if (Math.abs(rho - 1) < 1e-9) return M * (M + 1) / (2 * A);
    var sum = 0, tk = 1 / A;
    for (var k = 0; k < M; k++) {
      if (k > 0) tk = (1 / A) + rho * tk;
      sum += tk;
      if (!isFinite(sum)) return Infinity;
    }
    return sum;
  }

  function fmtDays(T) {
    if (!isFinite(T) || T > 1e12) return '> 10^12 days';
    if (T >= 36500) return Math.round(T).toLocaleString('en-US') + ' days (' + Math.round(T / 365.25).toLocaleString('en-US') + ' years)';
    if (T >= 365) return Math.round(T).toLocaleString('en-US') + ' days (' + (T / 365.25).toFixed(1) + ' years)';
    return Math.round(T).toLocaleString('en-US') + ' days';
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color;
    ctx.clearRect(0, 0, W, H); ctx.strokeStyle = col; ctx.fillStyle = col;

    var r = +inR.value, M = +inM.value, rho = r / A;
    var L = 40, R = W - 14, T = 16, B = H - 28;
    function X(t) { return L + (R - L) * Math.min(t, DAYS) / DAYS; }
    function Y(n) { return B - (B - T) * Math.min(n, M) / M; }

    // axes & margin line
    ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
    ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(R, T); ctx.stroke(); ctx.setLineDash([]);

    // simulate RUNS Gillespie birth-death trajectories (deterministic LCG seed so slider is smooth)
    var seed = 1337 + Math.round(r * 100) * 17 + M * 31;
    function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed + 0.5) / 4294967296; }

    var failed = 0;
    for (var run = 0; run < RUNS; run++) {
      var t = 0, n = 0;
      ctx.globalAlpha = run === 0 ? 0.95 : 0.25;
      ctx.lineWidth = run === 0 ? 2 : 1.1;
      ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      while (t < DAYS && n < M) {
        var rate = A + (n > 0 ? r : 0);
        t += -Math.log(rand()) / rate;
        if (t >= DAYS) { ctx.lineTo(X(DAYS), Y(n)); break; }
        ctx.lineTo(X(t), Y(n));
        n += (rand() < A / rate) ? 1 : -1;
        ctx.lineTo(X(t), Y(n));
      }
      if (n >= M) failed++;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.font = '12px sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText('0', L - 6, B); ctx.fillText('M=' + M, L - 6, T);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('0', L, B + 6); ctx.fillText(DAYS + ' days', R - 26, B + 6);

    var regime = rho < 0.999 ? 'lifespan (ages)' : (rho > 1.001 ? 'half-life (ageless)' : 'threshold');
    var expT = exactT(rho, M);
    out.textContent = 'ρ = ' + rho.toFixed(2) + ' · ' + regime + ' · expected lifetime T: ' + fmtDays(expT) +
      ' · failed within ' + DAYS + ' days: ' + failed + ' of ' + RUNS;
  }

  [inR, inM].forEach(function (el) { el.addEventListener('input', draw); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
