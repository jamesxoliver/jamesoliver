---
subject: physics
claim: Adding energy to a system widens its variance and explodes the probability of extreme tail events long before the average looks alarming.
---

# Why Adding Energy Widens the Extremes First

<figure id="envelope-fig">
  <canvas width="640" height="300" aria-label="Interactive normal distribution showing tail exceedance exploding as mean and variance expand"></canvas>
  <p>
    <label for="ev-shift">Mean shift $\Delta\mu$ (<span id="ev-shift-val">0.4</span> $\sigma_0$):</label>
    <input id="ev-shift" type="range" min="0" max="1.5" step="0.1" value="0.4">
  </p>
  <p>
    <label for="ev-spread">Spread multiplier $\sigma / \sigma_0$ (<span id="ev-spread-val">1.3</span>x):</label>
    <input id="ev-spread" type="range" min="1.0" max="2.0" step="0.05" value="1.3">
  </p>
  <figcaption>The dashed curve is the historical baseline with a 1-in-100-year design threshold at $2.33\sigma_0$. Nudge the mean and spread slightly and watch how fast the red extreme-event tail multiplies.</figcaption>
</figure>
<script src="why-adding-energy-widens-the-extremes-first.js"></script>

When people hear that average global temperature rose by one or two degrees, they picture a mild afternoon getting slightly warmer. That misses how distributions behave when you pump energy into a physical system.

Bridges, levees, power grids and crop belts are designed for a historical band of variation, usually two or three standard deviations around the old mean. Engineers call that assumption stationarity: the idea that next century's extremes will stay inside last century's envelope.

Now nudge both the mean $\mu$ and the spread $\sigma$ upward. In a bell curve, the probability of crossing a fixed design threshold $X$ sits in the thin exponential tail. Even a small widening of $\sigma$ multiplies the area past $X$ by ten or fifty times:

$$P(x > X) = \frac{1}{2}\operatorname{erfc}\!\left(\frac{X - \mu}{\sigma\sqrt{2}}\right)$$

The average barely moves while the tails explode. A once-in-a-century flood or heatwave turns into a once-in-five-years event. Infrastructure fails at the edges, never at the mean.

The bell-curve formula shows the cleanest case of tail amplification. Real climate and financial distributions often carry even heavier power-law tails, where variance expansion pushes extremes out faster than a Gaussian predicts, while systems with hard physical damping can clip the tail before it runs away.

Whenever you inject extra energy into a complex system, watch the envelope instead of the average. Stationarity dies in the tails first.
