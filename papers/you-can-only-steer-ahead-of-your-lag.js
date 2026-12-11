(function () {
  var root = document.getElementById("lag-control");
  if (!root) return;
  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var lagInput = document.getElementById("lc-lag");
  var lagVal = document.getElementById("lc-lag-val");
  var leadInput = document.getElementById("lc-lead");
  var leadVal = document.getElementById("lc-lead-val");

  var t = 0;
  var lastTime = performance.now();
  var tracker = { x: 0.5, y: 0.5 };
  var trail = [];
  var targetTrail = [];
  var errAccum = 0;
  var errSamples = 0;
  var smoothErr = 0;

  function targetPos(timeSec) {
    // Smooth Lissajous-like motion normalized to [0.12, 0.88]
    var x = 0.5 + 0.34 * Math.sin(timeSec * 1.15);
    var y = 0.5 + 0.28 * Math.sin(timeSec * 1.9 + 0.6);
    return { x: x, y: y };
  }

  function targetVel(timeSec) {
    var vx = 0.34 * 1.15 * Math.cos(timeSec * 1.15);
    var vy = 0.28 * 1.9 * Math.cos(timeSec * 1.9 + 0.6);
    return { x: vx, y: vy };
  }

  function step(now) {
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    t += dt;

    var lagSec = parseFloat(lagInput.value) / 1000;
    var leadSec = parseFloat(leadInput.value) / 1000;
    lagVal.textContent = lagInput.value;
    leadVal.textContent = leadInput.value;

    var cur = targetPos(t);
    var sensedTime = t - lagSec;
    var ghost = targetPos(sensedTime);
    var ghostVel = targetVel(sensedTime);

    // Linear extrapolation from delayed state
    var aimX = ghost.x + ghostVel.x * leadSec;
    var aimY = ghost.y + ghostVel.y * leadSec;

    // First-order actuator tracking toward aim point
    var gain = 8.5;
    tracker.x += (aimX - tracker.x) * Math.min(1, gain * dt);
    tracker.y += (aimY - tracker.y) * Math.min(1, gain * dt);

    trail.push({ x: tracker.x, y: tracker.y });
    targetTrail.push({ x: cur.x, y: cur.y });
    if (trail.length > 90) trail.shift();
    if (targetTrail.length > 90) targetTrail.shift();

    var dx = cur.x - tracker.x;
    var dy = cur.y - tracker.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    smoothErr = smoothErr * 0.92 + dist * 0.08;

    draw(cur, ghost, { x: aimX, y: aimY }, lagSec, leadSec);
    requestAnimationFrame(step);
  }

  function draw(cur, ghost, aim, lagSec, leadSec) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = 300;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Subtle frame
    ctx.strokeStyle = "#e2e2e2";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

    // Target path trail
    ctx.beginPath();
    for (var i = 0; i < targetTrail.length; i++) {
      var pt = targetTrail[i];
      if (i === 0) ctx.moveTo(pt.x * w, pt.y * h);
      else ctx.lineTo(pt.x * w, pt.y * h);
    }
    ctx.strokeStyle = "rgba(26, 26, 26, 0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Tracker trail
    ctx.beginPath();
    for (var j = 0; j < trail.length; j++) {
      var tr = trail[j];
      if (j === 0) ctx.moveTo(tr.x * w, tr.y * h);
      else ctx.lineTo(tr.x * w, tr.y * h);
    }
    ctx.strokeStyle = "rgba(184, 58, 45, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Line from ghost to aim
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(ghost.x * w, ghost.y * h);
    ctx.lineTo(aim.x * w, aim.y * h);
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // Delayed ghost
    ctx.beginPath();
    ctx.arc(ghost.x * w, ghost.y * h, 6, 0, Math.PI * 2);
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Live target
    ctx.beginPath();
    ctx.arc(cur.x * w, cur.y * h, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1a1a";
    ctx.fill();

    // Tracker
    ctx.beginPath();
    ctx.arc(tracker.x * w, tracker.y * h, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#b83a2d";
    ctx.fill();

    // Status HUD
    var status = "Locked";
    var statusColor = "#2d6a4f";
    if (leadSec + 0.05 < lagSec) {
      status = "Reactive (chasing the past)";
      statusColor = "#8f2d2d";
    } else if (leadSec > lagSec + 0.25) {
      status = "Over-extrapolating (overshooting)";
      statusColor = "#b85c2c";
    }

    ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = statusColor;
    ctx.textAlign = "left";
    ctx.fillText(status, 14, 22);

    ctx.fillStyle = "#444";
    ctx.textAlign = "right";
    ctx.fillText("Tracking error: " + Math.round(smoothErr * 100) + "%", w - 14, 22);

    // Legend
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#555";
    ctx.textAlign = "left";
    ctx.fillText("Black: live target   Hollow: delayed ghost   Red: tracker", 14, h - 12);
  }

  requestAnimationFrame(step);
})();
