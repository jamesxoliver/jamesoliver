---
subject: engineering
claim: Any feedback loop with round-trip delay chases the past until its prediction lead exceeds its lag, crossing the line from reactive oscillation to anticipatory control.
---

# You Can Only Steer Ahead of Your Lag

Try catching a fly ball by sprinting toward where the ball is right now. You will run in a curve and miss every time. By the time your eyes register the ball, your brain computes a path and your legs move your body, the ball is somewhere else.

Every control system faces this same delay. A thermostat takes minutes to heat a room. A ship rudder takes seconds to swing a hull. A central bank changes interest rates and waits quarters to see the effect on inflation. Call that total round-trip delay from sensing to action $\tau$.

If a system responds only to its latest measurement, it is always steering toward a ghost from $\tau$ seconds ago. When the target moves slowly compared to $\tau$, that delay barely shows. Once the target changes faster than the loop can close, pure reaction breaks down. You overshoot where the target was, correct too late in the opposite direction and end up oscillating around the goal.

To actually steer a moving system, your model has to project ahead by a prediction lead $\Delta t$ that beats your own delay:

$$\Delta t > \tau$$

That single inequality is the line between reacting to history and steering the future. Below it, you are chasing effects that have already happened. Above it, you act inside the window before the outcome locks in.

<figure id="lag-control">
  <canvas width="640" height="300" aria-label="Interactive control simulation comparing loop lag against prediction lead"></canvas>
  <p>
    <label for="lc-lag">Loop lag $\tau$ (<span id="lc-lag-val">450</span> ms):</label>
    <input id="lc-lag" type="range" min="0" max="800" step="25" value="450">
  </p>
  <p>
    <label for="lc-lead">Prediction lead $\Delta t$ (<span id="lc-lead-val">100</span> ms):</label>
    <input id="lc-lead" type="range" min="0" max="800" step="25" value="100">
  </p>
  <figcaption>The dark dot is the live target. The hollow ring is the delayed ghost your sensor sees. Raise prediction lead past loop lag to watch the tracker snap onto the path.</figcaption>
</figure>
<script src="you-can-only-steer-ahead-of-your-lag.js"></script>

Good prediction has a limit too. Push $\Delta t$ far past $\tau$ and small measurement errors get amplified when you extrapolate too far forward, causing you to overshoot in the other direction. The sweet spot sits right around matching your own lag.

A baseball outfielder catches the ball without solving calculus because the brain runs a forward model of gravity and drag that cancels nerve and muscle delay. Every system that looks effortless in motion is doing the same trick: aiming where the world will be when the command finally arrives.
