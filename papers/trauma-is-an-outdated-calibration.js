(function () {
  "use strict";
  var fig = document.getElementById("trauma-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var inCost = document.getElementById("trauma-cost");
  var inStay = document.getElementById("trauma-stay");

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var costRatio = +inCost.value; // C_miss / C_fa
    var stayPct = +inStay.value / 100;
    var pStar = 1 / (costRatio + 1); // Bayes optimal alarm threshold

    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var okCol = dark ? "#67c287" : "#1f7a44";
    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var compact = W < 440;

    // Two panels side by side
    var mid = Math.round(W * 0.44);
    var L1 = compact ? 14 : 18, R1 = mid - (compact ? 12 : 18);
    var T = compact ? 22 : 26, B = H - (compact ? 24 : 28);

    // --- LEFT PANEL: Bayes alarm threshold p* on [0, 1] ---
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Alarm threshold p*", L1, 6);

    var barY = T + (B - T) * 0.36;
    var barH = Math.max(18, Math.round((B - T) * 0.28));
    var threshX = L1 + (R1 - L1) * pStar;

    // Safe / quiet zone [0, p*]
    ctx.fillStyle = okCol; ctx.globalAlpha = 0.22;
    ctx.fillRect(L1, barY, Math.max(1, threshX - L1), barH);
    // Alarm zone [p*, 1]
    ctx.fillStyle = warnCol; ctx.globalAlpha = 0.24;
    ctx.fillRect(threshX, barY, Math.max(1, R1 - threshX), barH);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.strokeRect(L1, barY, R1 - L1, barH);

    // Threshold marker
    ctx.strokeStyle = warnCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(threshX, barY - 6); ctx.lineTo(threshX, barY + barH + 6); ctx.stroke();

    ctx.fillStyle = warnCol; ctx.textAlign = threshX > (L1 + R1) * 0.65 ? "right" : "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("p* = " + (pStar * 100).toFixed(1) + "%", threshX + (threshX > (L1 + R1) * 0.65 ? -4 : 4), barY - 7);

    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textBaseline = "top";
    ctx.textAlign = "left"; ctx.fillText("0%", L1, barY + barH + 8);
    ctx.textAlign = "right"; ctx.fillText("100%", R1, barY + barH + 8);
    ctx.textAlign = "center";
    ctx.fillText("alarm fires", (threshX + R1) / 2, barY + barH / 2 - 5);
    ctx.globalAlpha = 1;

    // Divider
    ctx.strokeStyle = col; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(mid, 10); ctx.lineTo(mid, H - 10); ctx.stroke();
    ctx.globalAlpha = 1;

    // --- RIGHT PANEL: Threat belief p_t over 20 safe encounters ---
    var L2 = mid + (compact ? 26 : 36), R2 = W - 12;
    var TRIALS = 20;
    var p0 = 0.75; // initial belief from old dangerous room
    var lrSafe = 0.72; // likelihood ratio P(no harm | danger) / P(no harm | safe) < 1

    function X2(t) { return L2 + (R2 - L2) * (t / TRIALS); }
    function Y2(p) { return B - (B - T) * p; }

    ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("Belief in a safe room (20 cues)", L2, 6);

    // Axes
    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L2, T); ctx.lineTo(L2, B); ctx.lineTo(R2, B); ctx.stroke();

    // Threshold horizontal line
    var ty = Y2(pStar);
    ctx.strokeStyle = warnCol; ctx.globalAlpha = 0.55; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(L2, ty); ctx.lineTo(R2, ty); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Curve 1: Always avoid (dashed) — censored feedback freezes belief whenever p >= p*
    var avoidPts = [p0];
    var pAv = p0;
    for (var t = 1; t <= TRIALS; t++) {
      if (pAv < pStar) {
        pAv = (pAv * lrSafe) / (pAv * lrSafe + (1 - pAv));
      }
      avoidPts.push(pAv);
    }

    // Curve 2: Stay with probability stayPct (expected smooth Bayesian update per cue)
    var stayPts = [p0];
    var pSt = p0;
    for (var t2 = 1; t2 <= TRIALS; t2++) {
      var effectiveLR = pSt >= pStar ? (1 - stayPct) * 1 + stayPct * lrSafe : lrSafe;
      pSt = (pSt * effectiveLR) / (pSt * effectiveLR + (1 - pSt));
      stayPts.push(pSt);
    }

    // Draw Avoid curve
    ctx.strokeStyle = warnCol; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (var i = 0; i <= TRIALS; i++) {
      if (i === 0) ctx.moveTo(X2(i), Y2(avoidPts[i]));
      else ctx.lineTo(X2(i), Y2(avoidPts[i]));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Stay curve
    ctx.strokeStyle = okCol; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var j = 0; j <= TRIALS; j++) {
      if (j === 0) ctx.moveTo(X2(j), Y2(stayPts[j]));
      else ctx.lineTo(X2(j), Y2(stayPts[j]));
    }
    ctx.stroke();

    // End labels
    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.textAlign = "right";
    ctx.fillStyle = warnCol; ctx.textBaseline = "bottom";
    ctx.fillText("avoid", R2 - 2, Math.max(T + 12, Y2(avoidPts[TRIALS]) - 3));
    ctx.fillStyle = okCol; ctx.textBaseline = stayPts[TRIALS] < 0.15 ? "bottom" : "top";
    ctx.fillText("stay", R2 - 2, stayPts[TRIALS] < 0.15 ? Y2(stayPts[TRIALS]) - 3 : Y2(stayPts[TRIALS]) + 4);

    // Axis tick labels
    ctx.fillStyle = col; ctx.globalAlpha = 0.72;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("1", L2 - 5, T);
    ctx.fillText("0", L2 - 5, B);
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("0", L2, B + 5);
    ctx.textAlign = "right";
    ctx.fillText("20 cues", R2, B + 5);
    ctx.globalAlpha = 1;

    var finalAvoid = (avoidPts[TRIALS] * 100).toFixed(0);
    var finalStay = (stayPts[TRIALS] * 100).toFixed(0);
    var stillRinging = stayPts[TRIALS] >= pStar;
    out.textContent = "missing danger costs " + costRatio + "× a false alarm → alarm fires above " +
      (pStar * 100).toFixed(1) + "% · after 20 safe cues: avoid stays at " + finalAvoid +
      "%, staying " + Math.round(stayPct * 100) + "% of the time drops belief to " + finalStay +
      "%" + (stillRinging ? " (still above alarm)" : " (alarm quiet)");
  }

  inCost.addEventListener("input", draw);
  inStay.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
