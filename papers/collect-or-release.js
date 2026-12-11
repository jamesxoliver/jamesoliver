(function () {
  var fig = document.getElementById('store-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inE = document.getElementById('store-e'), inR = document.getElementById('store-r'), inP = document.getElementById('store-p');
  var HOURS = 48, DT = 1 / 60;

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var E = +inE.value, r = +inR.value, P = +inP.value;
    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var flowCol = dark ? '#7ea2ff' : '#2f62cf';
    var sustainable = P <= r;
    var accent = sustainable ? okCol : warnCol;

    // Step the store forward
    var s = E, empty = null, given = 0, steps = Math.round(HOURS / DT);
    var curve = [[0, E]];
    for (var i = 1; i <= steps; i++) {
      var want = P * DT, have = s + r * DT, took = Math.min(want, have);
      s = have - took; given += took;
      if (empty === null && took < want - 1e-12) empty = (i - 1) * DT;
      if (i % 6 === 0 || i === steps) curve.push([i * DT, s]);
    }

    // Left: visual reservoir tank (if width allows)
    var showTank = W >= 380;
    var tankW = showTank ? 62 : 0;
    var tankX = 20, tankT = 30, tankB = H - 30, tankH = tankB - tankT;

    if (showTank) {
      // Inflow pipe (top) scaled to refill r
      var inW = Math.max(1.5, Math.min(14, r * 2.2));
      if (r > 0) {
        ctx.strokeStyle = flowCol; ctx.lineWidth = inW;
        ctx.beginPath(); ctx.moveTo(tankX + tankW / 2, 6); ctx.lineTo(tankX + tankW / 2, tankT - 2); ctx.stroke();
      }
      // Outflow pipe (bottom) scaled to draw P
      var outW = Math.max(1.5, Math.min(14, P * 2.2));
      if (P > 0) {
        ctx.strokeStyle = accent; ctx.lineWidth = outW;
        ctx.beginPath(); ctx.moveTo(tankX + tankW / 2, tankB + 2); ctx.lineTo(tankX + tankW / 2, H - 5); ctx.stroke();
      }
      // Fill level at end of 48h (and dashed initial E line)
      var endFrac = Math.min(1, s / 100), startFrac = Math.min(1, E / 100);
      ctx.fillStyle = accent; ctx.globalAlpha = 0.22;
      ctx.fillRect(tankX, tankB - endFrac * tankH, tankW, endFrac * tankH);
      ctx.globalAlpha = 1;
      if (E > 0) {
        ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(tankX, tankB - startFrac * tankH); ctx.lineTo(tankX + tankW, tankB - startFrac * tankH); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = col; ctx.lineWidth = 1.4;
      ctx.strokeRect(tankX, tankT, tankW, tankH);

      ctx.font = '11px sans-serif'; ctx.fillStyle = col; ctx.textAlign = 'left';
      var pipeMid = tankX + tankW / 2;
      ctx.textBaseline = 'middle';
      ctx.fillText('in ' + r, pipeMid + (r > 0 ? inW / 2 + 5 : 4), (6 + tankT - 2) / 2);
      ctx.fillText('out ' + P, pipeMid + (P > 0 ? outW / 2 + 5 : 4), (tankB + 2 + H - 5) / 2);
    }

    // Right: 48-hour storage curve
    var L = showTank ? tankX + tankW + 46 : 40, R = W - 14, T = 18, B = H - 28, top = 100;
    function X(t) { return L + (R - L) * t / HOURS; }
    function Y(v) { return B - (B - T) * Math.min(v, top) / top; }

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Shaded area under storage curve
    ctx.fillStyle = accent; ctx.globalAlpha = 0.14;
    ctx.beginPath(); ctx.moveTo(X(0), B);
    curve.forEach(function (pt) { ctx.lineTo(X(pt[0]), Y(pt[1])); });
    ctx.lineTo(X(HOURS), B); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    // Curve stroke
    ctx.strokeStyle = accent; ctx.lineWidth = 2.2;
    ctx.beginPath();
    curve.forEach(function (pt, idx) {
      if (idx === 0) ctx.moveTo(X(pt[0]), Y(pt[1]));
      else ctx.lineTo(X(pt[0]), Y(pt[1]));
    });
    ctx.stroke();

    if (s > top) {
      ctx.fillStyle = okCol; ctx.font = '11px sans-serif';
      ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText('>' + top + ' (' + Math.round(s) + ')', R - 2, T + 3);
    }

    // Exhaustion marker
    if (empty !== null && empty > 0) {
      var ex = X(empty);
      ctx.strokeStyle = warnCol; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(ex, T); ctx.lineTo(ex, B); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = warnCol;
      ctx.beginPath(); ctx.arc(ex, B, 4, 0, 2 * Math.PI); ctx.fill();
      ctx.font = '11px sans-serif'; ctx.textAlign = ex > R - 55 ? 'right' : 'left'; ctx.textBaseline = 'top';
      ctx.fillText('empty ' + empty.toFixed(1) + 'h', ex + (ex > R - 55 ? -6 : 6), T + 2);
    }

    ctx.fillStyle = col; ctx.font = '11px sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText('0', L - 5, B); ctx.fillText('100', L - 5, Y(100));
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('0', L, B + 6); ctx.fillText(HOURS + ' hours', R - 22, B + 6);

    var kind = E === 0 ? 'collect' : (r === 0 ? 'release' : 'a store on a flow');
    var txt = kind + ' · ';
    if (sustainable) txt += 'draw is within the refill and the source lasts without end';
    else {
      var th = E / (P - r);
      txt += 'store empty after ' + (empty === null ? 'more than ' + HOURS : empty.toFixed(1)) + ' hours, counted · E/(P − r): ' + th.toFixed(1) + ' hours';
    }
    txt += ' · average power delivered: ' + (given / HOURS).toFixed(2);
    out.textContent = txt;
  }

  [inE, inR, inP].forEach(function (el) { el.addEventListener('input', draw); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
