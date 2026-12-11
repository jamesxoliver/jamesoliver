(function () {
  "use strict";
  var fig = document.getElementById("timbre-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selInst = document.getElementById("timbre-inst");
  var inBright = document.getElementById("timbre-bright");
  var btnPlay = document.getElementById("timbre-play");

  var PRESETS = {
    flute:    { name: "Flute",    desc: "open pipe, gentle drive",       amps: [1.00, 0.36, 0.14, 0.05, 0.02, 0.01, 0.00, 0.00] },
    clarinet: { name: "Clarinet", desc: "closed-open pipe, odd only",    amps: [1.00, 0.03, 0.72, 0.04, 0.45, 0.03, 0.25, 0.02] },
    violin:   { name: "Violin",   desc: "bowed string, all harmonics",   amps: [1.00, 0.52, 0.36, 0.28, 0.22, 0.18, 0.14, 0.11] },
    brass:    { name: "Brass",    desc: "lip reed + flared bell, bright", amps: [0.80, 1.00, 0.85, 0.68, 0.50, 0.36, 0.24, 0.15] }
  };

  function getAmps() {
    var p = PRESETS[selInst.value] || PRESETS.clarinet;
    var bright = +inBright.value / 100;
    return p.amps.map(function (a, idx) { return idx === 0 ? Math.max(0.5, a) : a * bright; });
  }

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var p = PRESETS[selInst.value] || PRESETS.clarinet;
    var amps = getAmps();
    var compact = W < 440;
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var okCol = dark ? "#67c287" : "#1f7a44";

    var split = Math.round(W * 0.45);
    var T = 22, B = H - 24;

    // --- LEFT: Harmonic bar chart (1f..8f) ---
    var L1 = compact ? 12 : 18, R1 = split - (compact ? 10 : 16);
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Harmonics (1f to 8f)", L1, 5);

    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L1, B); ctx.lineTo(R1, B); ctx.stroke();
    ctx.globalAlpha = 1;

    var barSlot = (R1 - L1) / 8;
    var barW = Math.max(6, barSlot * 0.62);
    for (var n = 0; n < 8; n++) {
      var bx = L1 + n * barSlot + (barSlot - barW) / 2;
      var bh = amps[n] * (B - T - 6);
      var isEven = (n + 1) % 2 === 0;
      ctx.fillStyle = isEven ? warnCol : blueCol;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(bx, B - bh, barW, Math.max(1, bh));
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillText(String(n + 1), bx + barW / 2, B + 6);
      ctx.globalAlpha = 1;
    }

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(split, 10); ctx.lineTo(split, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT: Resulting pressure wave (2 cycles) ---
    var L2 = split + (compact ? 12 : 18), R2 = W - (compact ? 12 : 16);
    var midY = (T + B) / 2;
    var waveAmp = (B - T) * 0.42;

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Summed wave (2 cycles at 440 Hz)", L2, 5);

    // Zero pressure axis
    ctx.strokeStyle = col; ctx.globalAlpha = 0.25; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(L2, midY); ctx.lineTo(R2, midY); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    var N = 220;
    var vals = new Array(N + 1);
    var peak = 0;
    for (var i = 0; i <= N; i++) {
      var th = (i / N) * 4 * Math.PI; // 2 cycles
      var y = 0;
      for (var k = 0; k < 8; k++) y += amps[k] * Math.sin((k + 1) * th);
      vals[i] = y;
      if (Math.abs(y) > peak) peak = Math.abs(y);
    }
    if (peak < 1e-6) peak = 1;

    ctx.strokeStyle = okCol; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var j = 0; j <= N; j++) {
      var wx = L2 + (R2 - L2) * (j / N);
      var wy = midY - (vals[j] / peak) * waveAmp;
      if (j === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
    }
    ctx.stroke();

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("0 ms", L2, B + 6);
    ctx.textAlign = "right";
    ctx.fillText("4.5 ms", R2, B + 6);
    ctx.globalAlpha = 1;

    var evenShare = 0, totalShare = 0;
    for (var m = 0; m < 8; m++) {
      totalShare += amps[m];
      if ((m + 1) % 2 === 0) evenShare += amps[m];
    }
    var evenPct = totalShare > 0 ? Math.round((evenShare / totalShare) * 100) : 0;
    out.textContent = p.name + " (" + p.desc + ") · overtone strength: " + inBright.value +
      "% · even-harmonic share: " + evenPct + "%";
  }

  // Optional 1-second Web Audio additive preview
  var audioCtx = null;
  if (btnPlay) {
    btnPlay.addEventListener("click", function () {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;
      var amps = getAmps();
      var norm = 0;
      for (var i = 0; i < amps.length; i++) norm += amps[i];
      if (norm < 1e-6) norm = 1;

      var master = audioCtx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.linearRampToValueAtTime(0.22, now + 0.04);
      master.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      master.connect(audioCtx.destination);

      for (var k = 0; k < amps.length; k++) {
        if (amps[k] < 0.005) continue;
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440 * (k + 1), now);
        g.gain.setValueAtTime(amps[k] / norm, now);
        osc.connect(g); g.connect(master);
        osc.start(now); osc.stop(now + 1.05);
      }
    });
  }

  selInst.addEventListener("change", draw);
  inBright.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
