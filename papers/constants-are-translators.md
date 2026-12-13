---
subject: mathematics
claim: Universal mathematical constants like pi, e and i are conversion factors translating between linear, circular, discrete and continuous descriptions.
---

# Constants Are Translators

<figure id="const-trans">
  <canvas width="640" height="295" aria-label="Interactive demonstration of pi, e and i as geometric translators"></canvas>
  <p>
    <label for="ct-steps">Approximation steps $n$ (<span id="ct-steps-val">12</span>):</label>
    <input id="ct-steps" type="range" min="3" max="60" step="1" value="12">
  </p>
  <figcaption>Left: a polygon with $n$ straight edges converging to $\pi$ as it wraps a circle. Right: $(1 + 1/n)^n$ converging to $e$ as discrete steps merge into continuous compounding.</figcaption>
</figure>
<script src="constants-are-translators.js"></script>

Students are handed $\pi \approx 3.14159$, $e \approx 2.71828$ and $i = \sqrt{-1}$ as if someone found three magic numbers hiding in a cave. They feel mysterious only until you ask what job each one does.

Every major mathematical constant is a translator between two incompatible coordinate systems:

1. **$\pi$ translates between straight lines and circles.** A circle's diameter is a straight line while its rim is curved. Measuring a curved rim with a straight ruler always leaves the conversion factor $\pi = C / d$.
2. **$e$ translates between discrete steps and continuous compounding.** Compound $100\%$ in $n$ discrete steps per period and you get $(1 + 1/n)^n$. Push $n$ to infinity so growth never pauses between steps and the limit lands on $e$.
3. **$i$ translates between scaling and rotation.** Multiplying by $-1$ flips a line by $180^\circ$. Multiplying by $i$ does half of that flip, turning a line by $90^\circ$ into the perpendicular axis.

This translator view describes the algebraic constants that bridge coordinate structures. Dimensionful physical constants like the speed of light $c$ or Planck's constant $\hbar$ play a different role, setting the physical scale of our universe rather than a pure geometric conversion.

That is why $\pi$, $e$ and $i$ keep popping up in fields that seem unrelated, from finance to quantum waves to population biology. Whenever a problem forces you to cross between straight and curved, or discrete and continuous, you have to pay the exchange rate at the border.
