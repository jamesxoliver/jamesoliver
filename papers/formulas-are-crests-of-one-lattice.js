(function () {
  var root = document.getElementById("crest-lattice");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var dimInput = document.getElementById("cl-dim");
  var dimVal = document.getElementById("cl-dim-val");
  var radInput = document.getElementById("cl-rad");
  var radVal = document.getElementById("cl-rad-val");

  var dims = {
    1: {
      name: "1D Segment",
      vSym: "2 r",
      sSym: "2 (endpoints)",
      vFn: function (r) { return 2 * r; },
      sFn: function (r) { return 2; }
    },
    2: {
      name: "2D Disk",
      vSym: "pi r^2",
      sSym: "2 pi r",
      vFn: function (r) { return Math.PI * r * r; },
      sFn: function (r) { return 2 * Math.PI * r; }
    },
    3: {
      name: "3D Sphere",
      vSym: "(4/3) pi r^3",
      sSym: "4 pi r^2",
      vFn: function (r) { return (4 / 3) * Math.PI * r * r * r; },
      sFn: function (r) { return 4 * Math.PI * r * r; }
    },
    4: {
      name: "4D Hypersphere",
      vSym: "(1/2) pi^2 r^4",
      sSym: "2 pi^2 r^3",
      vFn: function (r) { return 0.5 * Math.PI * Math.PI * Math.pow(r, 4); },
      sFn: function (r) { return 2 * Math.PI * Math.PI * Math.pow(r, 3); }
    }
  };

  function draw() {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 295;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var d = parseInt(dimInput.value, 10);
    var r = parseFloat(radInput.value);
    dimVal.textContent = d;
    radVal.textContent = r.toFixed(1);

    var info = dims[d];
    var vol = info.vFn(r);
    var surf = info.sFn(r);

    // Left: concentric shell visual
    var cx = w * 0.25;
    var cy = h * 0.54;
    var pxR = 24 + r * 24;
    var drPx = 10;

    ctx.beginPath();
    ctx.arc(cx, cy, pxR + drPx, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(184, 92, 44, 0.28)";
    ctx.fill();
    ctx.strokeStyle = "#b85c2c";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, pxR, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(43, 92, 143, 0.22)";
    ctx.fill();
    ctx.strokeStyle = "#2b5c8f";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#1a1a1a";
    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Volume V_" + d + "(r)", cx, cy + 4);
    ctx.fillStyle = "#b85c2c";
    ctx.fillText("+ shell S_" + d + "(r) dr", cx, cy - pxR - 16);

    // Right: formula ladder table for all 4 dimensions
    var rx = w * 0.50;
    var rw = w * 0.46;
    var startY = 36;
    var rowH = 52;
    var gap = 8;

    for (var k = 1; k <= 4; k++) {
      var dk = dims[k];
      var active = k === d;
      var y = startY + (k - 1) * (rowH + gap);

      ctx.fillStyle = active ? "#2b5c8f" : "#f4f4f4";
      ctx.fillRect(rx, y, rw, rowH);
      ctx.strokeStyle = active ? "#1a1a1a" : "#ccc";
      ctx.lineWidth = active ? 1.6 : 1;
      ctx.strokeRect(rx, y, rw, rowH);

      ctx.fillStyle = active ? "#ffffff" : "#1a1a1a";
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(dk.name + ":   V = " + dk.vSym, rx + 10, y + 8);

      ctx.fillStyle = active ? "rgba(255,255,255,0.9)" : "#555";
      ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("dV/dr = " + dk.sSym + (active ? "   (" + surf.toFixed(1) + ")" : ""), rx + 10, y + 29);
    }

    ctx.fillStyle = "#1a1a1a";
    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(info.name + " at r=" + r.toFixed(1) + ": V=" + vol.toFixed(1) + ", dV/dr=" + surf.toFixed(1), 16, 14);
  }

  dimInput.addEventListener("input", draw);
  radInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
