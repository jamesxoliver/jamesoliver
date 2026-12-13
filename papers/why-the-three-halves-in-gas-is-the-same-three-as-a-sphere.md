---
subject: mathematics
claim: The 3/2 in the energy of an ideal gas and the 3 in the volume of a sphere are the same dimension exponent, divided by two because kinetic energy is quadratic in speed.
---

# Why the 3/2 in Gas Is the Same 3 as a Sphere

<figure id="radial-scale">
  <canvas width="640" height="295" aria-label="Interactive radial scaling diagram connecting spatial dimension d and energy exponent alpha"></canvas>
  <p>
    <label for="rs-dim">Spatial dimension $d$ (<span id="rs-dim-val">3</span>):</label>
    <input id="rs-dim" type="range" min="1" max="4" step="1" value="3">
  </p>
  <p>
    <label for="rs-alpha">Energy law exponent $\alpha$ in $E \propto r^\alpha$ (<span id="rs-alpha-val">2.0</span>):</label>
    <input id="rs-alpha" type="range" min="1" max="3" step="0.5" value="2">
  </p>
  <figcaption>Accessible phase-space volume scales as $E^{d/\alpha}$. Set $d=3, \alpha=2$ for an ordinary gas ($3/2$), or $d=3, \alpha=1$ for relativistic light ($3$).</figcaption>
</figure>
<script src="why-the-three-halves-in-gas-is-the-same-three-as-a-sphere.js"></script>

Open a physics textbook and you meet two numbers that look unrelated. The volume of a sphere scales as $r^3$. The internal energy of a monatomic ideal gas is $U = \frac{3}{2} N k_B T$. One belongs to geometry. The other belongs to thermodynamics.

They are the same three.

A ball in $d$ dimensions has volume proportional to $r^d$. Double the radius of a circle ($d = 2$) and its area quadruples. Double the radius of a sphere ($d = 3$) and its volume grows eightfold. Now look at a gas molecule flying around in $d$-dimensional space. Its kinetic energy depends on the square of its speed:

$$E = \frac{1}{2} m v^2 \implies v \propto E^{1/2}$$

All velocity states with energy up to $E$ fill a $d$-dimensional sphere in velocity space of radius $v \propto E^{1/2}$. Plug that radius into the $d$-ball volume law and the number of accessible states scales as:

$$\Omega(E) \propto v^d \propto E^{d/2}$$

Because temperature is the slope of log-states with respect to energy, $1 / T = d (\ln \Omega) / dE$, the exponent $d / 2$ drops straight out in front as the heat capacity per particle. For ordinary three-dimensional space ($d = 3$) under a quadratic energy law ($\alpha = 2$), that ratio is $d / \alpha = 3 / 2$.

Change either exponent and the physics changes on cue. For a photon gas, energy is linear in momentum ($E = pc$, so $\alpha = 1$), which turns the exponent from $3/2$ into $3/1 = 3$ and gives radiation twice the energy per degree of freedom of a cold gas. Put molecules on a flat two-dimensional surface ($d = 2, \alpha = 2$) and the exponent drops to $2 / 2 = 1$.

The exact fraction $3 / 2$ holds for a classical monatomic gas whose particles store energy only in three translational speeds. Diatomic molecules add rotational and vibrational modes as temperature rises, lifting the effective exponent to $5 / 2$ or $7 / 2$, while quantum degeneracy at low temperature freezes out the classical equipartition rule.

Thermodynamics is not inventing weird fractions. It is counting the volume of a sphere in momentum space and dividing the dimension by the power of the energy law.
