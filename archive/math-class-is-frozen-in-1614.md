---
subject: mathematics
claim: School mathematics teaches addition and straight lines for a decade before logarithms and compounding because the curriculum froze around what humans could compute by hand before 1614.
---

# Math Class Is Frozen in 1614

<figure id="log-linear">
  <canvas width="640" height="295" aria-label="Interactive toggle comparing linear versus logarithmic view of compounding growth"></canvas>
  <p>
    <label for="ll-rate">Compounding rate per step (<span id="ll-rate-val">25%</span>):</label>
    <input id="ll-rate" type="range" min="5" max="50" step="5" value="25">
  </p>
  <p>
    <label for="ll-scale">Vertical axis scale (<span id="ll-scale-val">Linear</span>):</label>
    <input id="ll-scale" type="range" min="0" max="100" step="5" value="0">
  </p>
  <figcaption>Slide the vertical scale from linear (0%) to logarithmic (100%). On a linear chart compounding looks flat for years and then explodes. On a log chart the exact same growth is a clean straight line.</figcaption>
</figure>
<script src="math-class-is-frozen-in-1614.js"></script>

Children spend years drilling addition, subtraction and straight lines before they ever see an exponent or a logarithm. By the time compounding shows up in late high school, their intuition is already wired to project every trend along a ruler.

Nature rarely adds. Populations multiply. Infections multiply. Interest multiplies. Radioactive decay multiplies. Brightness, sound and pitch scale by ratios. Straight lines appear only when you zoom in on a tiny slice of a curve.

So why is the entire school curriculum ordered upside down? Because of a computational bottleneck that ended in 1614. Before John Napier published tables of logarithms, multiplying large numbers or computing fractional powers by hand was brutal, slow work. Teachers organized math around what a student with chalk and slate could actually execute: linear arithmetic first, geometry next, exponents last.

Logarithms turn multiplication into addition on a single line:

$$\ln(a \cdot b) = \ln(a) + \ln(b) \qquad\qquad \ln(a^n) = n \ln(a)$$

Linear tools are still essential for accounting, counting discrete items and building local approximations. The error is waiting until late adolescence to introduce ratios and logarithms, after a decade of training has already cemented straight-line habits.

Log tables broke the hand-calculation barrier four centuries ago. Pocket calculators erased it fifty years ago. Yet every generation of teachers learned math in the old order and passes the same linear reflexes to the next. We still train people to think in straight lines inside a world that compounds.
