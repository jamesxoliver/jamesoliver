(function () {
  var fig = document.getElementById('equator-figure');
  if (!fig) return;
  var cv = fig.querySelector('canvas'), ctx = cv.getContext('2d'), out = fig.querySelector('output');
  var inLat = document.getElementById('eq-lat'), inIndoor = document.getElementById('eq-indoor');

  function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var lat = +inLat.value, indoor = inIndoor.checked;
    // Winter solstice: solar zenith angle z = lat + 23.4 deg (horizon at 90 deg -> polar twilight near 66.6 deg)
    var outTemp = 29 - 0.72 * lat;
    var ambTemp = indoor ? 21 : outTemp;
    var cosZ = Math.max(0, Math.cos((lat + 23.4) * Math.PI / 180));
    var outLux = Math.max(300, Math.round(95000 * Math.pow(cosZ, 1.3)));
    var ambLux = indoor ? 300 : outLux;

    var okCol = dark ? '#67c287' : '#1f7a44';
    var warnCol = dark ? '#ff8a4c' : '#c84b1c';
    var sunCol = dark ? '#ffb733' : '#d97706';

    var L = 14, R = W - 14, bw = R - L;
    var barH = Math.max(16, Math.min(22, H * 0.14));
    var y1 = Math.max(24, H * 0.19);
    var y2 = Math.max(y1 + barH + 38, H * 0.62);

    // Bar 1: Temperature (-20 to 40 C) with green TNZ band (27 to 31 C)
    function TX(c) { return L + bw * (c + 20) / 60; }
    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.strokeRect(L, y1, bw, barH);
    ctx.globalAlpha = 1;

    var tnzL = TX(27), tnzR = TX(31);
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.3; ctx.fillRect(tnzL, y1, tnzR - tnzL, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = okCol; ctx.lineWidth = 1.5; ctx.strokeRect(tnzL, y1, tnzR - tnzL, barH);

    var tx = Math.max(L, Math.min(R, TX(ambTemp)));
    var inTnz = ambTemp >= 27 && ambTemp <= 31;
    ctx.fillStyle = inTnz ? okCol : warnCol;
    ctx.beginPath(); ctx.arc(tx, y1 + barH / 2, 5.5, 0, 2 * Math.PI); ctx.fill();

    ctx.font = '11px sans-serif'; ctx.fillStyle = col;
    ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('temp: ' + Math.round(ambTemp) + ' °C (naked TNZ: 27 to 31 °C)', L, y1 - 4);
    ctx.textBaseline = 'top'; ctx.globalAlpha = 0.6;
    ctx.fillText('-20 °C', L, y1 + barH + 3);
    ctx.textAlign = 'right'; ctx.fillText('40 °C', R, y1 + barH + 3);
    ctx.globalAlpha = 1;

    // Bar 2: Log10 Lux (100 to 100,000 lux) with daylight band (10,000 to 100,000)
    function LX(lx) { return L + bw * (Math.log(Math.max(100, lx)) / Math.LN10 - 2) / 3; }
    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.strokeRect(L, y2, bw, barH);
    ctx.globalAlpha = 1;

    var dayL = LX(10000), dayR = LX(100000);
    ctx.fillStyle = sunCol; ctx.globalAlpha = 0.25; ctx.fillRect(dayL, y2, dayR - dayL, barH);
    ctx.globalAlpha = 1; ctx.strokeStyle = sunCol; ctx.lineWidth = 1.4; ctx.strokeRect(dayL, y2, dayR - dayL, barH);

    var lx = Math.max(L, Math.min(R, LX(ambLux)));
    ctx.fillStyle = ambLux >= 10000 ? okCol : warnCol;
    ctx.beginPath(); ctx.arc(lx, y2 + barH / 2, 5.5, 0, 2 * Math.PI); ctx.fill();

    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillText('light: ' + ambLux.toLocaleString('en-US') + ' lux (sun: 10k to 100k)', L, y2 - 4);
    ctx.textBaseline = 'top'; ctx.globalAlpha = 0.6;
    ctx.fillText('100 lux', L, y2 + barH + 3);
    ctx.textAlign = 'right'; ctx.fillText('100,000 lux', R, y2 + barH + 3);
    ctx.globalAlpha = 1;

    var gap = ambTemp < 27 ? (27 - ambTemp) : (ambTemp > 31 ? ambTemp - 31 : 0);
    var place = indoor ? 'indoor office at ' + lat + '°' : (lat < 10 ? 'equatorial outdoors' : 'winter solstice outdoors at ' + lat + '°');
    var lightMsg = ambLux >= 50000
      ? (ambLux / 50000).toFixed(1) + '× bright sun baseline'
      : Math.round(50000 / ambLux) + '× dimmer than 50,000 lux sun';
    out.textContent = place + ' · naked thermal gap: ' + Math.round(gap) + ' °C · ' + lightMsg;
  }

  inLat.addEventListener('input', draw);
  inIndoor.addEventListener('change', draw);
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
})();
