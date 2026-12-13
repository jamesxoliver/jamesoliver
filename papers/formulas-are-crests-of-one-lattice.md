---
subject: mathematics
claim: Circumference, circle area, sphere surface and sphere volume are one connected ladder where each surface is the radial derivative of the volume above it.
---

# Formulas Are Crests of One Lattice

<figure id="crest-lattice">
  <canvas width="640" height="295" aria-label="Interactive ladder showing volume and its radial derivative surface across dimensions 1 to 4"></canvas>
  <p>
    <label for="cl-dim">Dimension $d$ (<span id="cl-dim-val">3</span>):</label>
    <input id="cl-dim" type="range" min="1" max="4" step="1" value="3">
  </p>
  <p>
    <label for="cl-rad">Radius $r$ (<span id="cl-rad-val">2.0</span>):</label>
    <input id="cl-rad" type="range" min="0.5" max="3.0" step="0.1" value="2.0">
  </p>
  <figcaption>Adding a thin shell $dr$ to a $d$-ball always adds $S_d(r)\,dr$ of volume. Every memorized geometry formula is just one rung on this single dimensional ladder.</figcaption>
</figure>
<script src="formulas-are-crests-of-one-lattice.js"></script>

School geometry hands out formulas like loose flash cards: $2\pi r$ for a circle's rim, $\pi r^2$ for its area, $4\pi r^2$ for a sphere's skin and $\frac{4}{3}\pi r^3$ for its volume. You memorize four separate expressions and move on.

Take the derivative of the circle's area with respect to radius $r$:

$$\frac{d}{dr}(\pi r^2) = 2\pi r$$

Now take the derivative of the sphere's volume with respect to radius $r$:

$$\frac{d}{dr}\!\left(\frac{4}{3}\pi r^3\right) = 4\pi r^2$$

That is no coincidence. When you inflate any $d$-dimensional ball by a thin shell of thickness $dr$, the extra volume you add is the outer skin $S_d(r)$ times $dr$. So the surface of a ball is always the exact radial derivative of its volume:

$$\frac{d V_d(r)}{dr} = S_d(r)$$

The identity $dV / dr = S$ holds whenever expanding the scale parameter $r$ pushes every point on the boundary outward by the same uniform thickness $dr$, as with spheres, cubes measured by half-width or regular polygons measured by inradius. Stretch a rectangle or ellipse by one axis alone and the shell thickness varies around the rim, so the simple radial derivative breaks.

Even the $1$-dimensional line segment of radius $r$ obeys the rule: its length is $2r$ and its derivative is $2$, the two endpoints bounding it. What look like separate formulas in a textbook are just the visible crests of one connected geometric structure.
