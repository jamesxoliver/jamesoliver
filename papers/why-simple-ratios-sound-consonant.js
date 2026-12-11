(function () {
  "use strict";
  var fig = document.getElementById("ratio-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inRatio = document.getElementById("ratio-val");
  var btnPlay = document.getElementById("ratio-play");

  var F1 = 220; // A3
  var HARMS = 6;
  var MARKS = [
    { r: 1.0, label: "1:1" },
    { r: 5 / 4, label: "5:4" },
    { r: 4 / 3, label: "4:3" },
    { r: 3 / 2, label: "3:2" },
    { r: 2.0, label: "2:1" }
  ];

  // Sethares (1993) parameterization of the Plomp-Levelt (1965) dissonance model
  function pairDissonance(f1, f2, a1, a2) {
    var fmin = Math.min(f1, f2), diff = Math.abs(f2 - f1);
    var s = 0.24 / (0.021 * fmin + 19);
    var d = Math.exp(-3.5 * s * diff) - Math.exp(-5.75 * s * diff);
    return Math.min(a1, a2) * Math.max(0, d);
  }

  function totalRoughness(ratio) {
    var sum = 0;
    for (var m = 1; m <= HARMS; m++) {
      var fm = m * F1, am = 1 / m;
      for (var n = 1; n <= HARMS; n++) {
        var fn = n * ratio * F1, an = 1 / n;
        sum += pairDissonance(fm, fn, am, an);
      }
    }
    return sum;
  }

  // Precompute roughness curve over [1.0, 2.0]
  var CURVE_N = 200;
  var curve = new Array(CURVE_N + 1);
  var maxRough = 0;
  for (var i = 0; i <= CURVE_N; i++) {
    var r = 1 + i / CURVE_N;
    curve[i] = totalRoughness(r);
    if (curve[i] > maxRough) maxRough = curve[i];
  }

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function intervalName(r) {
    var best = null, bestErr = 0.015;
    var names = [
      [1, "unison (1:1)"], [16 / 15, "minor second (16:15)"], [9 / 8, "major second (9:8)"],
      [6 / 5, "minor third (6:5)"], [5 / 4, "major third (5:4)"], [4 / 3, "fourth (4:3)"],
      [45 / 32, "tritone (45:32)"], [3 / 2, "fifth (3:2)"], [8 / 5, "minor sixth (8:5)"],
      [5 / 3, "major sixth (5:3)"], [15 / 8, "major seventh (15:8)"], [2, "octave (2:1)"]
    ];
    for (var k = 0; k < names.length; k++) {
      var err = Math.abs(r - names[k][0]);
      if (err < bestErr) { bestErr = err; best = names[k][1]; }
    }
    return best || "ratio " + r.toFixed(2);
  }

  var plotBounds = { L: 0, R: 1 };

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var ratio = +inRatio.value / 100;
    var compact = W < 420;
    var okCol = dark ? "#67c287" : "#1f7a44";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";

    var L = compact ? 14 : 20, R = W - (compact ? 14 : 20);
    plotBounds = { L: L, R: R };

    // --- TOP: Overtone spectrum comparison (first 6 harmonics of f1 and r*f1) ---
    var topT = 20, topB = Math.round(H * 0.43);
    var maxFreq = HARMS * 2.0 * F1;
    function Xf(f) { return L + (R - L) * (f / maxFreq); }

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Overtones (1f to 6f)", L, 4);

    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, topB); ctx.lineTo(R, topB); ctx.stroke();
    ctx.globalAlpha = 1;

    var matches = 0, clashes = 0;
    for (var m = 1; m <= HARMS; m++) {
      var fm = m * F1, h1 = (topB - topT) * (0.25 + 0.75 / m);
      ctx.strokeStyle = blueCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(Xf(fm), topB); ctx.lineTo(Xf(fm), topB - h1); ctx.stroke();
    }
    for (var n = 1; n <= HARMS; n++) {
      var fn = n * ratio * F1, h2 = (topB - topT) * (0.25 + 0.75 / n);
      var matched = false, clashing = false;
      for (var m2 = 1; m2 <= HARMS; m2++) {
        var fm2 = m2 * F1;
        var diff = Math.abs(fn - fm2);
        var cb = 0.021 * Math.min(fn, fm2) + 19; // approximate Plomp-Levelt scale
        if (diff < 6) matched = true;
        else if (diff < cb * 3.5) clashing = true;
      }
      if (matched) matches++;
      else if (clashing) clashes++;
      ctx.strokeStyle = matched ? okCol : (clashing ? warnCol : col);
      ctx.lineWidth = matched || clashing ? 2.4 : 1.5;
      ctx.globalAlpha = matched || clashing ? 0.95 : 0.45;
      ctx.beginPath(); ctx.moveTo(Xf(fn), topB); ctx.lineTo(Xf(fn), topB - h2 * 0.85); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // --- BOTTOM: Plomp-Levelt roughness curve across [1.0, 2.0] ---
    var botT = Math.round(H * 0.56), botB = H - 22;
    function Xr(r) { return L + (R - L) * (r - 1); }
    function Yr(v) { return botB - (botB - botT) * (v / (maxRough * 1.08)); }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
    ctx.fillText("Sensory roughness", L, botT - 2);

    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, botB); ctx.lineTo(R, botB); ctx.stroke();
    ctx.globalAlpha = 1;

    // Interval markers
    MARKS.forEach(function (mk) {
      var mx = Xr(mk.r);
      ctx.strokeStyle = okCol; ctx.globalAlpha = 0.35; ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(mx, botT); ctx.lineTo(mx, botB); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 0.8;
      ctx.fillStyle = col; ctx.textAlign = mk.r === 1 ? "left" : (mk.r === 2 ? "right" : "center");
      ctx.textBaseline = "top";
      ctx.fillText(mk.label, mx, botB + 5);
      ctx.globalAlpha = 1;
    });

    // Roughness curve fill + stroke
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.14;
    ctx.beginPath(); ctx.moveTo(Xr(1), botB);
    for (var j = 0; j <= CURVE_N; j++) ctx.lineTo(Xr(1 + j / CURVE_N), Yr(curve[j]));
    ctx.lineTo(Xr(2), botB); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = warnCol; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var j2 = 0; j2 <= CURVE_N; j2++) {
      var rx = Xr(1 + j2 / CURVE_N), ry = Yr(curve[j2]);
      if (j2 === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
    }
    ctx.stroke();

    // Current ratio dot
    var curRough = totalRoughness(ratio);
    var cx = Xr(ratio), cy = Yr(curRough);
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.globalAlpha = 0.45;
    ctx.beginPath(); ctx.moveTo(cx, botT); ctx.lineTo(cx, botB); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = curRough / maxRough < 0.38 ? okCol : warnCol;
    ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, 2 * Math.PI); ctx.fill();

    var roughPct = Math.round((curRough / maxRough) * 100);
    out.textContent = ratio.toFixed(2) + "× · " + intervalName(ratio) +
      " · roughness: " + roughPct + "% · aligned overtones: " + matches +
      ", clashing: " + clashes;
  }

  // Click on canvas to jump to ratio
  cv.style.cursor = "pointer";
  cv.addEventListener("click", function (e) {
    var b = cv.getBoundingClientRect(), mx = e.clientX - b.left;
    var frac = Math.max(0, Math.min(1, (mx - plotBounds.L) / (plotBounds.R - plotBounds.L)));
    inRatio.value = String(Math.round(100 + frac * 100));
    draw();
  });

  // Optional 1-second Web Audio preview on click
  var audioCtx = null;
  if (btnPlay) {
    btnPlay.addEventListener("click", function () {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;
      var ratio = +inRatio.value / 100;
      var master = audioCtx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.linearRampToValueAtTime(0.18, now + 0.04);
      master.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      master.connect(audioCtx.destination);
      [F1, F1 * ratio].forEach(function (freq) {
        for (var h = 1; h <= 5; h++) {
          var osc = audioCtx.createOscillator();
          var g = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq * h, now);
          g.gain.setValueAtTime(0.45 / h, now);
          osc.connect(g); g.connect(master);
          osc.start(now); osc.stop(now + 1.05);
        }
      });
    });
  }

  inRatio.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
