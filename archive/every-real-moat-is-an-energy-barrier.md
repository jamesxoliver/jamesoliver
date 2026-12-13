---
subject: economics
claim: Every durable competitive moat is an activation energy barrier at the customer's switching decision, so a challenger must beat the incumbent by more than the height of that barrier to trigger a switch.
---

# Every Real Moat Is an Energy Barrier

<figure id="moat-barrier">
  <canvas width="640" height="295" aria-label="Interactive activation energy barrier showing incumbent valley, switching hill and challenger valley"></canvas>
  <p>
    <label for="mb-gap">Challenger advantage $\Delta V$ (<span id="mb-gap-val">30</span>):</label>
    <input id="mb-gap" type="range" min="5" max="100" step="5" value="30">
  </p>
  <p>
    <label for="mb-wall">Switching energy barrier $E_{\text{switch}}$ (<span id="mb-wall-val">55</span>):</label>
    <input id="mb-wall" type="range" min="10" max="100" step="5" value="55">
  </p>
  <figcaption>A customer only crosses from the incumbent to the challenger when the perceived gain $\Delta V$ clears the switching barrier $E_{\text{switch}}$ between them.</figcaption>
</figure>
<script src="every-real-moat-is-an-energy-barrier.js"></script>

Founders often measure a competitive moat by how hard it would be for a rival to copy their product. That looks at the wrong side of the transaction.

In chemistry, a molecule sitting in a stable valley will not react into a lower-energy state until you supply enough activation energy $E_a$ to push it over the hill between them. Customers behave the same way. Even if a new product is genuinely better by some value gap $\Delta V$, the customer stays put unless the improvement exceeds the time, risk, retraining and migration cost required to switch:

$$\Delta V > E_{\text{switch}}$$

When $E_{\text{switch}}$ is tall, a challenger that is twenty percent better gets almost zero adoption. That is why superior keyboards never replaced QWERTY, why slightly better software loses to entrenched spreadsheets and why network effects protect products with clunky interfaces.

Energy barriers are not permanent. A challenger that subsidizes migration, an open data standard or a new regulation mandating portability can flatten $E_{\text{switch}}$ overnight, turning a deep moat into a level floor.

A moat is measured at the customer's decision point, never in the competitor's engineering lab. Either raise the switching barrier by embedding deeper into workflows, or as a challenger, slash the migration friction to zero.
