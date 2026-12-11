(function () {
  var fig = document.getElementById('writing-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inG = document.getElementById('writing-g'), inD = document.getElementById('writing-d');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var G = +inG.value, drift = +inD.value / 100;
    var writeFidelity = 0.80; // single fixed encoding loss (epsilon = 0.20), so oral wins at g=1 for all d<=15%
    var L = 42, R = W - 16, T = 20, B = H - 28;
    var oralCol = dark ? '#ff8a4c' : '#c84b1c';
    var writCol = dark ? '#7ea2ff' : '#2f62cf';

    function X(g) { return L + (R - L) * g / 50; }
    function Y(v) { return B - (B - T) * v; }

    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();

    // Written line
    ctx.strokeStyle = writCol; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(X(0), Y(writeFidelity)); ctx.lineTo(X(50), Y(writeFidelity)); ctx.stroke();

    // Oral decay curve
    ctx.strokeStyle = oralCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var g = 0; g <= 50; g++) {
      var val = Math.pow(1 - drift, g);
      if (g === 0) ctx.moveTo(X(g), Y(val)); else ctx.lineTo(X(g), Y(val));
    }
    ctx.stroke();

    // Vertical marker at chosen generation G
    var gx = X(G), oralNow = Math.pow(1 - drift, G);
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(gx, T); ctx.lineTo(gx, B); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = writCol; ctx.beginPath(); ctx.arc(gx, Y(writeFidelity), 4.5, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = oralCol; ctx.beginPath(); ctx.arc(gx, Y(oralNow), 4.5, 0, 2 * Math.PI); ctx.fill();

    // Collision-free inline labels at right edge
    ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
    ctx.fillStyle = writCol; ctx.textBaseline = 'bottom';
    ctx.fillText('written copy (80%)', R - 4, Y(writeFidelity) - 4);
    var endOral = Math.pow(1 - drift, 50);
    var oralLblY = Y(endOral) > Y(writeFidelity) + 18 ? Y(endOral) - 5 : Math.min(B - 4, Y(endOral) + 14);
    ctx.fillStyle = oralCol; ctx.textBaseline = 'bottom';
    ctx.fillText('oral memory', R - 4, oralLblY);

    ctx.fillStyle = col; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText('0%', L - 5, B); ctx.fillText('100%', L - 5, T);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('0', L, B + 6); ctx.fillText('50 generations', R - 38, B + 6);

    out.textContent = 'after ' + G + (G === 1 ? ' generation' : ' generations') +
      ' at ' + Math.round(drift * 100) + '% drift per retelling · oral kept: ' +
      (100 * oralNow).toFixed(1) + '% · written copy: 80.0%';
  }

  [inG, inD].forEach(function (el) { el.addEventListener('input', draw); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
