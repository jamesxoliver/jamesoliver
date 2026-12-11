---
subject: physics
claim: Gravity, electric fields, light and sound all fall off as the inverse square of distance because any conserved flow spreading evenly in three dimensions crosses a sphere whose area grows as the square of its radius.
---

# Why So Many Laws Are Inverse-Square

Step twice as far from a campfire and the heat on your face drops to a quarter. Step twice as far from a speaker in an open field and the sound intensity drops to a quarter. Double the distance between two planets and the pull of gravity drops to a quarter. Double the distance between two electric charges and the force drops to a quarter. Four separate branches of physics share the exact same exponent. The question is why nature keeps picking $1/r^2$ instead of $1/r$ or $1/r^3$.

The answer is geometry rather than any quirk of light, sound or gravity. Anything conserved that radiates evenly outward from a point in three-dimensional space must pass through every imaginary sphere centered on that point. The total flow stays fixed while the surface area of the sphere grows as $r^2$, so the flow per unit area must fall as $1/r^2$.

Let $Q$ be the total conserved output of a point source per unit time, whether watts of light, acoustic power or field lines. Assume the medium neither absorbs nor creates the quantity and that the source radiates equally in all directions.

**Definition 1.** The *intensity* (or flux density) $I(r)$ at distance $r$ is the amount of flow crossing each unit of area on the boundary at distance $r$.

**Theorem 1.** *In $d$-dimensional Euclidean space, a conserved isotropic flow from a point source falls off as*

$$I(r) = \frac{Q}{S_d\,r^{d-1}}$$

*where $S_d\,r^{d-1}$ is the boundary area of a sphere of radius $r$. In three dimensions, $S_3 = 4\pi$ and*

$$I(r) = \frac{Q}{4\pi r^2}.$$

*Proof.* Because the quantity is conserved and nothing is absorbed between two concentric spheres of radii $r_1$ and $r_2$, the total flow crossing both spheres is equal to $Q$. By isotropy the intensity is uniform over each sphere, so $I(r) \cdot (S_d\,r^{d-1}) = Q$. Dividing by the boundary area gives $I(r) = Q/(S_d\,r^{d-1})$. $\square$

**Corollary 1.** *Confining the flow to fewer dimensions changes the exponent immediately.*

Drop a pebble into a flat pond. The ripple spreads across a two-dimensional surface whose boundary is a circle of circumference $2\pi r$, so the wave's energy per unit length falls as $1/r$ (and its height, the square root of energy, falls as $1/\sqrt{r}$). Send a signal down a one-dimensional wire or optical fiber whose cross-section stays constant ($r^0$) and geometric spreading vanishes, leaving only material absorption.

**Corollary 2.** *Where the exponent departs from $1/r^2$ in open three-dimensional space, something is either absorbing the flow or shaping the source.*

A laser beam avoids $1/r^2$ over short distances because it is collimated rather than isotropic, though diffraction eventually widens every beam into an inverse-square cone at far enough range. Light in fog falls faster than $1/r^2$ because droplets absorb and scatter energy out of the beam. The strong nuclear force falls exponentially because its carrier particles have mass and decay over short distances.

<figure id="invsq-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="A conserved cone of rays spreading across expanding shells in three dimensions or two dimensions"></canvas>
<p><label for="invsq-dim">Space</label> <select id="invsq-dim" style="vertical-align:middle"><option value="3" selected>3D open space (1/r²)</option><option value="2">2D flat surface (1/r)</option></select></p>
<p><label for="invsq-r">Distance r</label> <input id="invsq-r" type="range" min="1" max="5" step="0.1" value="2" style="vertical-align:middle"></p>
<p><output for="invsq-dim invsq-r" aria-live="off"></output></p>
<figcaption>The same fixed bundle of rays leaves the source on the left. At distance r in three dimensions the bundle spreads over r² unit patches, cutting intensity to 1/r². Switch to a two-dimensional surface and the bundle spreads over r segments, cutting intensity to 1/r.</figcaption>
</figure>
<script src="why-so-many-laws-are-inverse-square.js"></script>

The theorem assumes flat Euclidean space, an isotropic point source and a conserved quantity. Near a large extended source such as a glowing wall or an infinite wire, the geometry is planar or cylindrical until you step far enough away for the source to look like a point. The law would fail if a conserved, massless, isotropic field in open three-dimensional space fell off at a power other than $1/r^2$, which is why precision tests of the inverse-square law of gravity are used to search for extra spatial dimensions.

Light, sound, gravity and charge share the same exponent because they all travel through the same three-dimensional room.
