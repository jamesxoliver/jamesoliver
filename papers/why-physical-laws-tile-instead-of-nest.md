---
subject: physics
claim: Physical laws do not fail at fixed absolute sizes. They tile reality across boundaries where dimensionless ratios like v/c or the Reynolds number cross one.
---

# Why Physical Laws Tile Instead of Nest

<figure id="laws-tile">
  <canvas width="640" height="300" aria-label="Interactive phase diagram tiled by dimensionless ratios v/c and action/hbar"></canvas>
  <p>
    <label for="lt-vc">Speed ratio $\log_{10}(v / c)$ (<span id="lt-vc-val">-6.0</span>):</label>
    <input id="lt-vc" type="range" min="-8" max="0" step="0.2" value="-6">
  </p>
  <p>
    <label for="lt-sh">Action ratio $\log_{10}(S / \hbar)$ (<span id="lt-sh-val">8.0</span>):</label>
    <input id="lt-sh" type="range" min="0" max="12" step="0.2" value="8">
  </p>
  <figcaption>Move the two dimensionless ratios across the grid to see which regime owns the physics. The borders sit where ratios approach 1, never at a fixed meter or gram.</figcaption>
</figure>
<script src="why-physical-laws-tile-instead-of-nest.js"></script>

People often picture physics as Russian nesting dolls: Newtonian mechanics is a rough outer shell, relativity sits underneath it and quantum mechanics sits underneath that. That picture misses how physical laws actually meet.

No law in physics stops working at an absolute size or speed. An electron moving slowly across a room obeys classical electromagnetism cleanly. A giant superconducting ring a meter wide obeys quantum phase quantization cleanly. What tells you which law governs a system is never a raw measurement in meters or seconds. It is a dimensionless ratio crossing one:

$$\frac{v}{c} \sim 1 \qquad\qquad \text{Re} = \frac{\rho v L}{\mu} \sim 1 \qquad\qquad \frac{S}{\hbar} \sim 1$$

When $v / c \ll 1$, Newtonian mechanics is the exact invariant of that corner of parameter space. When $v / c$ climbs toward one, Lorentz symmetry takes over. When the Reynolds number is tiny, fluid motion is smooth and reversible. When it climbs into the thousands, turbulence takes over.

Because the seams between tiles are singular limits, new phenomena are born right on the borders. Turbulence lives at high Reynolds number, never in the smooth equations of a single molecule. Phase transitions live at the seam where thermal energy matches binding energy.

In smooth regular limits, one law really does nest cleanly inside another: letting $v / c \to 0$ turns special relativity smoothly back into Newton's equations. The mosaic picture bites at singular limits like turbulence as Reynolds number goes to infinity or phase transitions as particle count grows, where the limit changes the qualitative structure of the equations and cannot be recovered by a simple series expansion.

Physics is a mosaic of exact local invariants stitched together at dimensionless seams. Knowing which law applies starts by dividing one scale by another until the units cancel.
