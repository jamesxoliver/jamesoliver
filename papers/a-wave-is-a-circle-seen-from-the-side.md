---
subject: mathematics
claim: A steady oscillation is circular motion viewed from one axis and Euler's formula follows from the single fact that a turning point moves perpendicular to its radius.
---

# A Wave Is a Circle Seen From the Side

<figure id="wave-figure">
<canvas style="width:100%;aspect-ratio:2.1/1;box-sizing:border-box;border:1px solid currentColor" aria-label="A point moving around the unit circle with its perpendicular velocity vector projecting horizontally onto a sine wave"></canvas>
<p><label for="wave-angle">Angle θ</label> <input id="wave-angle" type="range" min="0" max="360" step="2" value="45" style="vertical-align:middle"></p>
<p><button type="button" id="wave-toggle">Spin</button></p>
<p><output for="wave-angle" aria-live="off"></output></p>
<figcaption>Left: the point z = e^(iθ) on the unit circle (blue) and its velocity vector iz (orange), always at a right angle to the radius. Right: the horizontal shadow of the same point unrolling as sin θ across one full turn.</figcaption>
</figure>
<script src="a-wave-is-a-circle-seen-from-the-side.js"></script>

Tape a bright dot to the rim of a bicycle wheel and spin the wheel at a steady speed. Stand directly in front of the wheel and the motion is plain: the dot travels in a circle at one unchanging speed. Now step to the side so you see the wheel edge-on. The same dot appears to pause at the top, rush through the middle, pause at the bottom and rush back up. Unroll that edge-on motion across time and it draws a sine wave. The question is why one simple rotation produces the curves that govern pendulums, springs, radio waves and alternating current.

The answer is that a sine wave is a shadow of circular motion. Circular motion is defined by one geometric rule: the velocity of a point on a circle is always perpendicular to its radius.

Write a point $(x, y)$ on the plane as $z = x + i y$, where the symbol $i$ means a ninety-degree counterclockwise rotation. Applying that rotation twice flips any vector backward to its negative, which is why $i^2 = -1$.

**Definition 1.** A *unit-speed rotation* is a path $z(\theta)$ starting at $z(0) = 1$ that moves around the circle of radius one at speed one per radian.

**Theorem 1.** *For every angle $\theta$, a unit-speed rotation satisfies Euler's formula*

$$e^{i\theta} = \cos\theta + i\sin\theta.$$

*Proof.* By the geometry of a right triangle of hypotenuse one, the coordinates at angle $\theta$ are $(\cos\theta, \sin\theta)$, so $z(\theta) = \cos\theta + i\sin\theta$. Because the point stays at fixed distance one from the center, its velocity vector $dz/d\theta$ is tangent to the circle and therefore ninety degrees counterclockwise from its position vector $z(\theta)$. Since multiplying by $i$ is a ninety-degree counterclockwise turn, $dz/d\theta = i\,z(\theta)$. The unique function whose derivative is $i$ times itself with $z(0) = 1$ is $e^{i\theta}$. $\square$

Setting $\theta = \pi$ turns the point halfway around the circle to $-1$, giving $e^{i\pi} + 1 = 0$. Nothing mystical happens there. A half turn lands on the opposite side of zero.

**Corollary 1.** *Predicting an oscillation requires two numbers rather than one.*

A snapshot of the dot from the side gives only its height, $y = \sin\theta$. That single number cannot tell you whether the dot is rising or falling, because two opposite points on the circle share the same height. Adding velocity, $\cos\theta$, supplies the missing horizontal coordinate and places the dot uniquely on the circle. A pendulum, a vibrating string or an alternating voltage looks like a one-dimensional back-and-forth motion, yet its state lives naturally in two dimensions: position and velocity, or amplitude and phase.

**Corollary 2.** *Multiplying rotations adds their angles.*

Because $e^{i\alpha} e^{i\beta} = e^{i(\alpha+\beta)}$, combining two rotations is ordinary addition in the exponent. Expanding both sides into cosines and sines yields the standard angle-addition identities in one line. That is why engineers and physicists calculate waves using $e^{i\omega t}$ and take the shadow only at the end.

The theorem covers steady harmonic motion, where the radius stays constant. Damped oscillations add a negative real part to the exponent, $e^{(-\gamma + i\omega)t}$, turning the circle into an inward spiral. Driven nonlinear systems depart from circles altogether. The mathematical identity itself holds for every real angle $\theta$ and would fail only if a tangent to a circle were not perpendicular to its radius.

A wave is not a mysterious curve that happens to obey trigonometry. It is a circle turned on its edge.
