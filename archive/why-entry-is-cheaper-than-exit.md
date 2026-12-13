---
subject: economics
claim: Entering a system is almost always cheaper than leaving it because time builds dependencies that raise exit cost far above the original entry price.
---

# Why Entry Is Cheaper Than Exit

<figure id="entry-exit">
  <canvas width="640" height="295" aria-label="Interactive chart showing flat entry cost versus rising exit cost as dependencies accumulate"></canvas>
  <p>
    <label for="ee-time">Years integrated (<span id="ee-time-val">5</span> yrs):</label>
    <input id="ee-time" type="range" min="0" max="10" step="0.5" value="5">
  </p>
  <p>
    <label for="ee-rate">Dependency rate (<span id="ee-rate-val">Medium</span>):</label>
    <input id="ee-rate" type="range" min="1" max="5" step="0.5" value="2.5">
  </p>
  <figcaption>Entry cost is paid once on day zero. Exit cost compounds with every workflow, file and habit built on top of the choice.</figcaption>
</figure>
<script src="why-entry-is-cheaper-than-exit.js"></script>

Signing up for a cloud provider, taking a job, marrying into a family or standardizing a factory on one part all start with a small, visible entry cost. Leaving five years later costs a fortune.

That gap is integration asymmetry. The moment two systems connect, they begin forming dependencies. Data accumulates in one format. Workflows adapt around one quirk. Suppliers, habits and muscle memory wire themselves to the new interface. Each link takes almost zero effort to add one at a time, yet every link must be unwound simultaneously to leave.

Write $C_{\text{in}}$ for the one-time price of joining and $k$ for the rate at which dependencies accumulate over time $t$. The cost of leaving grows while you stand still:

$$C_{\text{out}}(t) = C_{\text{in}} + \int_0^t \lambda(\tau)\, d\tau$$

In physics this is hysteresis: the energy you get back by reversing a path is smaller than the energy it took to trace it, because bonds rearranged along the way. In software, finance and institutions, it is the hidden half of every contract.

The integral above is a structural model of lock-in rather than a fixed physical law. Standardized open interfaces, modular data exports or short-term contracts can flatten $\lambda$ so exit stays nearly as cheap as entry.

Smart buyers and engineers price the exit before they sign the entry. A free tool with steep switching costs is far more expensive than a paid tool you can walk away from in an afternoon.
