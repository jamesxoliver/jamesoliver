---
subject: epistemology
claim: When authentic human output grows linearly while synthetic output grows exponentially, the authentic share of any open channel collapses toward zero regardless of how big the human head start was.
---

# When Synthetic Swamps Authentic

<figure id="synth-collapse">
  <canvas width="640" height="295" aria-label="Interactive curve showing linear authentic output swamped by exponential synthetic output"></canvas>
  <p>
    <label for="sc-rate">Synthetic annual growth rate $k$ (<span id="sc-rate-val">90%</span>/yr):</label>
    <input id="sc-rate" type="range" min="20" max="180" step="10" value="90">
  </p>
  <p>
    <label for="sc-start">Initial synthetic share on day 0 (<span id="sc-start-val">2%</span>):</label>
    <input id="sc-start" type="range" min="1" max="20" step="1" value="2">
  </p>
  <figcaption>Even starting at 98% authentic human content, an exponential synthetic stream drives the authentic share of an open feed toward zero within a few years.</figcaption>
</figure>
<script src="when-synthetic-swamps-authentic.js"></script>

Humans write, film and speak at a rate capped by population and waking hours. Across a whole civilization, authentic human output grows roughly linearly with time: $A(t) = A_0 + L t$.

Synthetic generation has no biological ceiling. Once software can copy, remix and publish at near-zero marginal cost, synthetic output grows exponentially with compute: $S(t) = S_0 e^{kt}$.

Write the authentic share of the open information pool as a ratio:

$$f_{\text{authentic}}(t) = \frac{A_0 + L t}{A_0 + L t + S_0 e^{kt}}$$

An exponential always overtakes a line. No matter how huge the human archive $A_0$ is on day one, once $k > 0$ the denominator blows up and $f_{\text{authentic}}(t)$ collapses toward zero.

The exponential collapse holds for open, unpriced channels where publishing costs approach zero. Introduce an economic cost per post, a rate limit or cryptographic identity verification at the gate and the synthetic term $S(t)$ stops growing exponentially inside that walled space.

Once the authentic share drops close to zero, open discovery breaks down. You can no longer tell real from synthetic by skimming a public feed. Trust migrates away from open volume and back to cryptographic provenance, signed identities and small verified networks whose walls keep the exponential flood outside.
