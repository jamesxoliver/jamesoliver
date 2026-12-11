(function () {
  var root = document.getElementById("belong-truth");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var exileInput = document.getElementById("bt-exile");
  var exileVal = document.getElementById("bt-exile-val");
  var truthInput = document.getElementById("bt-truth");
  var truthVal = document.getElementById("bt-truth-val");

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

    var exile = parseFloat(exileInput.value);
    var truth = parseFloat(truthInput.value);
    exileVal.textContent = exile;
    truthVal.textContent = truth;

    var base = 100;
    var outcomes = [
      { label: "Right + Included", score: base + truth, color: "#2d6a4f" },
      { label: "Wrong + Included (conform)", score: base - truth * 0.35, color: "#2b5c8f" },
      { label: "Right + Excluded (dissent)", score: base + truth - exile, color: "#b85c2c" },
      { label: "Wrong + Excluded", score: base - truth * 0.35 - exile, color: "#8f2d2d" }
    ];

    var conformWins = outcomes[1].score > outcomes[2].score;

    ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = conformWins ? "#2b5c8f" : "#2d6a4f";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      conformWins ? "When group is wrong: Conforming beats dissenting (" + Math.round(outcomes[1].score) + " vs " + Math.round(outcomes[2].score) + ")" : "When group is wrong: Truth beats conforming (" + Math.round(outcomes[2].score) + " vs " + Math.round(outcomes[1].score) + ")",
      16,
      14
    );

    var padL = 195;
    var padR = 54;
    var maxW = Math.max(120, w - padL - padR);
    var startY = 52;
    var rowH = 40;
    var gap = 16;

    for (var i = 0; i < outcomes.length; i++) {
      var o = outcomes[i];
      var y = startY + i * (rowH + gap);
      var frac = Math.max(0.03, Math.min(1, o.score / 200));

      ctx.fillStyle = "#efefef";
      ctx.fillRect(padL, y, maxW, rowH);
      ctx.fillStyle = o.color;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(padL, y, maxW * frac, rowH);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = 1;
      ctx.strokeRect(padL, y, maxW * frac, rowH);

      ctx.fillStyle = "#1a1a1a";
      ctx.font = "13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(o.label, padL - 12, y + rowH / 2);

      ctx.textAlign = "left";
      ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(Math.round(o.score), padL + maxW + 10, y + rowH / 2);
    }
  }

  exileInput.addEventListener("input", draw);
  truthInput.addEventListener("input", draw);
  window.addEventListener("resize", draw);
  draw();
})();
