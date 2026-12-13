---
subject: mathematics
claim: Real growth almost never follows a smooth monotonic curve. It combines compounding and oscillation in a spiral governed by e to the power of (a + bi)t.
---

# Why Real Growth Spirals

<figure id="helix-growth">
  <canvas width="640" height="300" aria-label="Interactive spiral showing e^((a+bi)t) combining growth rate a and oscillation frequency b"></canvas>
  <p>
    <label for="hg-a">Growth rate $a$ (<span id="hg-a-val">0.12</span>):</label>
    <input id="hg-a" type="range" min="-0.15" max="0.25" step="0.01" value="0.12">
  </p>
  <p>
    <label for="hg-b">Cycle frequency $b$ (<span id="hg-b-val">1.4</span>):</label>
    <input id="hg-b" type="range" min="0" max="3.0" step="0.1" value="1.4">
  </p>
  <figcaption>Left: the spiral $e^{(a+bi)t}$ in the complex plane. Right: its side projection $e^{at}\cos(bt)$, showing how smooth underlying compounding looks like booms and busts.</figcaption>
</figure>
<script src="why-real-growth-spirals.js"></script>

Textbooks draw compounding as a smooth curve climbing steadily upward: $(1 + r)^t$. Real markets, ecosystems, skills and economies almost never look like that. They surge, pull back, overshoot, recover and climb higher on the next swing.

That shape is built into the full exponential function when the exponent has both a real growth rate $a$ and a rotation frequency $b$:

$$z(t) = e^{(a + bi)t} = e^{at}\bigl(\cos(bt) + i\sin(bt)\bigr)$$

Set $b = 0$ and you get pure textbook compounding with zero cycles. Set $a = 0$ and you get a pure circle repeating forever with zero growth. Turn both on at once and the path traces an expanding spiral. Seen from the side, it looks like a growing wave of booms and busts.

The single-mode equation $e^{(a+bi)t}$ describes linear systems with constant growth and fixed cycle frequency. Real economies and ecosystems combine multiple frequencies plus nonlinear saturation ceilings, so their cycles stretch, dampen or break instead of repeating on one rigid clock.

People who expect pure exponential growth panic on every downward swing of the cycle, mistaking rotation ($b$) for decay ($a < 0$). Separating the two terms tells you whether a pullback is a dying trend or just the back side of a healthy spiral.
