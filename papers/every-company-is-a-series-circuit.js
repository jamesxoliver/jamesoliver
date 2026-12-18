(function () {
  var root = document.getElementById("series-circuit");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");

  var inputs = [
    { el: document.getElementById("sc-inputs"), val: document.getElementById("sc-inputs-val"), name: "Procurement", sub: "inputs", mode: "Out of stock" },
    { el: document.getElementById("sc-ops"), val: document.getElementById("sc-ops-val"), name: "Operations", sub: "assembler", mode: "Production hell" },
    { el: document.getElementById("sc-brand"), val: document.getElementById("sc-brand-val"), name: "Branding", sub: "presentation", mode: "Ugly utility" },
    { el: document.getElementById("sc-dist"), val: document.getElementById("sc-dist-val"), name: "Sales", sub: "distribution", mode: "Hidden gem" }
  ];

  var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function diagnose(vals) {
    var low = [];
    for (var i = 0; i < 4; i++) {
      if (vals[i] <= 0.25) low.push(i);
    }
    if (low.length === 0) {
      var minVal = Math.min.apply(null, vals);
      if (minVal >= 0.70) return { label: "Complete circuit", tone: "good" };
      var weakest = vals.indexOf(minVal);
      return { label: "Pinched at " + inputs[weakest].name.toLowerCase(), tone: "warn" };
    }
    if (low.length === 1) {
      var idx = low[0];
      return { label: inputs[idx].mode + " (" + inputs[idx].name.toLowerCase() + " open)", tone: "bad" };
    }
    if (low.length === 4) {
      return { label: "All four valves closed", tone: "bad" };
    }
    return { label: low.length + " open valves (stalled circuit)", tone: "bad" };
  }

  function draw() {
    var dark = mq && mq.matches;
    var fg = dark ? "#e6e6e6" : "#1a1a1a";
    var muted = dark ? "#a0a0a0" : "#555555";
    var track = dark ? "#333333" : "#e4e4e4";
    var blue = dark ? "#6ea8fe" : "#2b5c8f";
    var good = dark ? "#68c78a" : "#2d6a4f";
    var warn = dark ? "#f0a957" : "#b85c2c";
    var bad = dark ? "#e57373" : "#9b2c2c";
    var cardBg = dark ? "#1f1f1f" : "#f7f7f7";
    var border = dark ? "#444444" : "#cccccc";

    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 320;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var vals = [];
    for (var i = 0; i < 4; i++) {
      var v = parseFloat(inputs[i].el.value);
      vals.push(v);
      inputs[i].val.textContent = v.toFixed(2);
    }

    var product = vals[0] * vals[1] * vals[2] * vals[3];
    var avg = (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
    var minVal = Math.min.apply(null, vals);
    var weakestIdx = vals.indexOf(minVal);
    var diag = diagnose(vals);

    var padL = 18;
    var padR = 18;
    var innerW = w - padL - padR;

    // Header: diagnosis on left, series output on right
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = diag.tone === "good" ? good : (diag.tone === "warn" ? warn : bad);
    ctx.fillText(diag.label, padL, 20);

    ctx.textAlign = "right";
    ctx.fillStyle = fg;
    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Series output: " + (product * 100).toFixed(1) + "%", w - padR, 20);

    // 4-valve series pipe layout (y = 66 to 176)
    var pipeY = 104;
    var boxW = Math.min(118, (innerW - 76) / 4);
    var gap = (innerW - 4 * boxW) / 5;

    // Running flow through the 4 stages
    var flows = [1.0];
    for (var j = 0; j < 4; j++) {
      flows.push(flows[j] * vals[j]);
    }

    // Draw connecting pipe segments
    for (var seg = 0; seg < 5; seg++) {
      var sx1 = seg === 0 ? padL : padL + gap + (seg - 1) * (boxW + gap) + boxW;
      var sx2 = seg === 4 ? w - padR : padL + gap + seg * (boxW + gap);
      var flow = flows[seg];
      var pipeH = 18;

      ctx.fillStyle = track;
      ctx.fillRect(sx1, pipeY - pipeH / 2, sx2 - sx1, pipeH);

      if (flow > 0.005) {
        var fh = Math.max(2, pipeH * flow);
        ctx.fillStyle = blue;
        ctx.fillRect(sx1, pipeY - fh / 2, sx2 - sx1, fh);
      }
    }

    // Draw the 4 valve boxes
    for (var k = 0; k < 4; k++) {
      var bx = padL + gap + k * (boxW + gap);
      var by = 52;
      var bh = 106;
      var isWeakest = (k === weakestIdx && vals[k] < 0.99);
      var isClosed = vals[k] <= 0.25;

      ctx.fillStyle = cardBg;
      ctx.fillRect(bx, by, boxW, bh);
      ctx.strokeStyle = isClosed ? bad : (isWeakest ? warn : border);
      ctx.lineWidth = isWeakest || isClosed ? 2 : 1;
      ctx.strokeRect(bx, by, boxW, bh);

      // Valve aperture bar inside box
      var barX = bx + 12;
      var barW = boxW - 24;
      var barY = pipeY - 9;
      var barH = 18;
      ctx.fillStyle = track;
      ctx.fillRect(barX, barY, barW, barH);
      if (vals[k] > 0) {
        ctx.fillStyle = isClosed ? bad : (isWeakest ? warn : blue);
        ctx.fillRect(barX, barY, barW * vals[k], barH);
      }

      // Stage title & subtitle
      ctx.textAlign = "center";
      ctx.fillStyle = fg;
      ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(inputs[k].name, bx + boxW / 2, by + 18);
      ctx.fillStyle = muted;
      ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(inputs[k].sub, bx + boxW / 2, by + 32);

      // Value & marginal gain from +0.10
      var nextV = Math.min(1, vals[k] + 0.10);
      var otherProd = 1;
      for (var m = 0; m < 4; m++) if (m !== k) otherProd *= vals[m];
      var gain = (nextV - vals[k]) * otherProd;

      ctx.fillStyle = isClosed ? bad : fg;
      ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(vals[k].toFixed(2), bx + boxW / 2, by + 81);

      ctx.fillStyle = isWeakest ? warn : muted;
      ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("+0.1 -> +" + (gain * 100).toFixed(1) + "%", bx + boxW / 2, by + 97);
    }

    // Bottom comparison bars: Series product vs Capacity min vs Additive average
    var compTop = 186;
    var labelW = 128;
    var barMaxW = innerW - labelW - 52;
    var rows = [
      { label: "Series product (Y)", val: product, color: product <= 0.15 ? bad : blue },
      { label: "Capacity cap (min)", val: minVal, color: minVal <= 0.25 ? warn : good },
      { label: "Additive average", val: avg, color: muted }
    ];

    for (var r = 0; r < rows.length; r++) {
      var ry = compTop + r * 34;
      ctx.textAlign = "left";
      ctx.fillStyle = fg;
      ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(rows[r].label, padL, ry + 14);

      var rx = padL + labelW;
      ctx.fillStyle = track;
      ctx.fillRect(rx, ry + 3, barMaxW, 14);
      ctx.fillStyle = rows[r].color;
      ctx.fillRect(rx, ry + 3, Math.max(0, barMaxW * rows[r].val), 14);

      ctx.textAlign = "right";
      ctx.fillStyle = fg;
      ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText((rows[r].val * 100).toFixed(1) + "%", w - padR, ry + 14);
    }

    // Footer note showing bottleneck rule
    ctx.textAlign = "center";
    ctx.fillStyle = muted;
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    if (minVal < 0.99) {
      ctx.fillText("Highest leverage: " + inputs[weakestIdx].name + " (" + inputs[weakestIdx].sub + "), the weakest valve", w / 2, h - 12);
    } else {
      ctx.fillText("All four valves wide open: full flow through the circuit", w / 2, h - 12);
    }
  }

  for (var i = 0; i < inputs.length; i++) {
    inputs[i].el.addEventListener("input", draw);
  }
  window.addEventListener("resize", draw);
  if (mq && mq.addEventListener) mq.addEventListener("change", draw);
  draw();
})();
