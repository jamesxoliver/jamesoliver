(function () {
  "use strict";
  var fig = document.getElementById("orbit-figure");
  if (!fig) return;
  var cv = fig.querySelector("canvas"), ctx = cv.getContext("2d"), out = fig.querySelector("output");
  var selCase = document.getElementById("orbit-case");
  var selView = document.getElementById("orbit-view");

  var CASES = {
    bp: {
      root: "High Blood Pressure",
      pills: [
        { name: "Amlodipine", ring: 1, why: "treats blood pressure" },
        { name: "Furosemide", ring: 2, why: "added for ankle swelling from amlodipine" },
        { name: "Potassium (KCl)", ring: 3, why: "replaces potassium lost to furosemide" }
      ]
    },
    pain: {
      root: "Joint Pain",
      pills: [
        { name: "Ibuprofen (NSAID)", ring: 1, why: "treats joint pain" },
        { name: "Omeprazole", ring: 2, why: "added for reflux from NSAID" },
        { name: "Lisinopril", ring: 2, why: "added for blood pressure rise from NSAID" },
        { name: "Magnesium", ring: 3, why: "replaces magnesium lowered by long-term PPI" }
      ]
    }
  };

  function isDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function draw() {
    var b = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var W = b.width, H = b.height, col = getComputedStyle(fig).color, dark = isDark();
    ctx.clearRect(0, 0, W, H);

    var data = CASES[selCase.value] || CASES.bp;
    var view = selView.value;
    var compact = W < 440;

    var blueCol = dark ? "#7ea2ff" : "#2f62cf";
    var warnCol = dark ? "#ff8a4c" : "#c84b1c";
    var purpCol = dark ? "#b694ff" : "#7041c9";
    var ringCols = { 1: blueCol, 2: warnCol, 3: purpCol };

    if (view === "flat") {
      // Standard alphabetical discharge list — hides causal arrows
      var sorted = data.pills.slice().sort(function (a, b2) { return a.name.localeCompare(b2.name); });
      var x0 = compact ? 18 : 34;
      ctx.font = "bold " + (compact ? "11px" : "12px") + " sans-serif";
      ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillText("Standard Discharge List (Alphabetical)", x0, 14);

      var rowH = Math.min(34, (H - 54) / sorted.length);
      ctx.font = (compact ? "11px" : "12px") + " sans-serif";
      sorted.forEach(function (p, idx) {
        var y = 44 + idx * rowH;
        ctx.strokeStyle = col; ctx.globalAlpha = 0.2; ctx.lineWidth = 1;
        ctx.strokeRect(x0, y, W - 2 * x0, rowH - 6);
        ctx.globalAlpha = 1;
        ctx.fillStyle = col; ctx.textBaseline = "middle";
        ctx.fillText((idx + 1) + ".  " + p.name, x0 + 12, y + (rowH - 6) / 2);
      });

      out.textContent = "flat list: " + data.pills.length + " equal-looking pills — causal links hidden";
      return;
    }

    // Causal Orbit Map: center = root condition, Ring 1 = root drug, Ring 2 = side-effect drug, Ring 3 = downstream fix
    var cx = W * 0.24, cy = H * 0.52;
    var maxR = Math.min(H * 0.42, W * 0.20);
    var radii = [maxR * 0.42, maxR * 0.72, maxR * 1.0];

    // Draw concentric rings
    radii.forEach(function (r, idx) {
      ctx.strokeStyle = ringCols[idx + 1]; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.2;
      ctx.setLineDash(idx === 0 ? [] : [3, 3]);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
    });
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Center planet
    ctx.fillStyle = blueCol; ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(8, maxR * 0.18), 0, 2 * Math.PI); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = blueCol; ctx.lineWidth = 1.8; ctx.stroke();

    // Place pill dots on their orbits and draw clean callout rows on the right
    var listX = W * 0.50;
    var rowH2 = Math.min(38, (H - 36) / data.pills.length);
    var startY = (H - rowH2 * data.pills.length) / 2 + rowH2 * 0.5;

    ctx.font = (compact ? "10px" : "11px") + " sans-serif";
    ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(data.root, cx, 6);

    data.pills.forEach(function (p, idx) {
      var r = radii[p.ring - 1];
      var ang = -0.55 + (idx / Math.max(1, data.pills.length - 1)) * 1.1;
      var px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r;
      var c = ringCols[p.ring];
      var ly = startY + idx * rowH2;

      // Connector line to label on right
      ctx.strokeStyle = c; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(listX - 8, ly); ctx.stroke();
      ctx.globalAlpha = 1;

      // Orbit dot
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, 2 * Math.PI); ctx.fill();

      // Label + reason
      ctx.fillStyle = c; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
      ctx.font = "bold " + (compact ? "10px" : "11px") + " sans-serif";
      ctx.fillText("Ring " + p.ring + " · " + p.name, listX, ly);
      ctx.fillStyle = col; ctx.globalAlpha = 0.78; ctx.textBaseline = "top";
      ctx.font = (compact ? "9.5px" : "10.5px") + " sans-serif";
      ctx.fillText(p.why, listX, ly + 2);
      ctx.globalAlpha = 1;
    });

    var echoes = data.pills.filter(function (p) { return p.ring > 1; }).length;
    out.textContent = data.root + ": 1 root drug (Ring 1) + " + echoes +
      " cascade drugs (Rings 2–3) · ask a clinician whether switching Ring 1 simplifies the outer rings";
  }

  selCase.addEventListener("change", draw);
  selView.addEventListener("change", draw);
  window.addEventListener("resize", draw);
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
})();
