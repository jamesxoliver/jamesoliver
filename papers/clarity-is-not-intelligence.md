---
subject: psychology
claim: Intelligence is processing speed while clarity is picking the right binding variable, so raw force aimed at the wrong angle produces elaborate motion with zero forward work.
---

# Clarity Is Not Intelligence

<figure id="clarity-vec">
  <canvas width="640" height="295" aria-label="Interactive vector projection showing useful work F cos(theta) versus raw force F"></canvas>
  <p>
    <label for="cv-force">Raw processing force $F$ (<span id="cv-force-val">80</span>):</label>
    <input id="cv-force" type="range" min="20" max="100" step="5" value="80">
  </p>
  <p>
    <label for="cv-angle">Alignment error $\theta$ (<span id="cv-angle-val">60</span> deg):</label>
    <input id="cv-angle" type="range" min="0" max="135" step="5" value="60">
  </p>
  <figcaption>Blue arrow: raw effort $F$. Green projection: actual useful work $F \cos\theta$ along the true constraint. Lowering the angle beats doubling the force.</figcaption>
</figure>
<script src="clarity-is-not-intelligence.js"></script>

Everyone has met a brilliant person who builds an airtight, twelve-step argument that misses the one fact that actually decides the problem. They are fast, articulate and armed with data, yet they end up further from the answer than someone with a simpler model.

The split is identical to vectors in physics. Work done along a target direction depends on both the size of the force $F$ and the cosine of the angle $\theta$ between your push and the real constraint:

$$W = F \cos(\theta)$$

Intelligence is the magnitude $F$: raw processing speed, memory and analytical horsepower. Clarity is the angle $\theta$: seeing which single variable actually governs the outcome. Aim enormous horsepower ninety degrees off the real constraint and $\cos(90^\circ) = 0$. You burn huge energy and move nothing. Aim past ninety degrees and higher intelligence actually drives you backward faster.

The vector formula $W = F \cos\theta$ is a structural analogy rather than a literal physical measurement of cognition. In real discovery, you rarely know the exact angle $\theta$ in advance, so raw analytical force often helps you run experiments faster to find where the true constraint lies.

Modest horsepower aimed straight at the binding constraint beats genius aimed at a side quest every time. Before adding more compute, check the angle.
