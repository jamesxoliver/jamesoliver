---
subject: physics
claim: Discrete, jittery events look perfectly smooth at human scale because averaging N independent fluctuations shrinks relative noise as 1 over the square root of N.
---

# Why Granular Worlds Look Smooth

<figure id="avg-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="A noisy discrete signal smoothing out as the number of averaged samples N increases from 1 to 10000"></canvas>
<p><label for="avg-n">Averaged samples N (log scale)</label> <input id="avg-n" type="range" min="0" max="40" step="1" value="10" style="vertical-align:middle"></p>
<p><output for="avg-n" aria-live="off"></output></p>
<figcaption>Left: the same underlying wave reconstructed by averaging N noisy discrete measurements at each point. Right: relative noise collapsing as 1/√N. Every tenfold increase in N cuts visible jaggedness by a factor of 3.16.</figcaption>
</figure>
<script src="why-granular-worlds-look-smooth.js"></script>

Look at the glass of water on your desk. Its surface looks like a seamless sheet of continuous glass. Its temperature reads a steady twenty-two degrees. Yet zoom in far enough and every bit of that smoothness vanishes. The water is a storm of discrete molecules slamming into each other billions of times a second. The screen you are reading this on is a grid of discrete pixels. The air pressing on your eardrum is a hail of individual nitrogen and oxygen impacts.

If everything underneath is grainy and jumpy, why do continuous equations like fluid dynamics and thermodynamics work to twelve decimal places?

The answer is one of the strongest averaging laws in mathematics. Suppose you measure a quantity made by summing $N$ independent discrete events, each with average size $\mu$ and random spread $\sigma$. The total signal grows linearly with $N$ (as $N\mu$). Because random ups and downs partly cancel each other out, the total random fluctuation grows only as the square root of $N$ (as $\sqrt{N}\,\sigma$). Divide the noise by the signal to get the relative jaggedness:

$$\frac{\text{noise}}{\text{signal}} = \frac{\sqrt{N}\,\sigma}{N\,\mu} = \frac{1}{\sqrt{N}}\,\frac{\sigma}{\mu}.$$

That $1/\sqrt{N}$ factor is the bridge between discrete reality and smooth appearance.

Watch what happens as $N$ climbs. Average ten noisy events and the relative jitter is still roughly thirty percent. Average one thousand and it drops to three percent. Average one million and it drops to a tenth of a percent. Inside a single cubic centimeter of air at room temperature, $N$ is roughly $2.5 \times 10^{19}$ molecules. Taking the square root shrinks relative pressure fluctuations to about one part in five billion. To any human eye or laboratory gauge, a storm of discrete collisions becomes indistinguishable from a smooth, continuous fluid.

The same $1/\sqrt{N}$ law tells you exactly when smooth models break. Whenever a system shrinks until $N$ is small, the grain comes roaring back. A bacterium swimming in water is small enough that uneven molecular hits kick it sideways in Brownian motion. A tiny polling sample of twenty voters swings wildly from week to week. A dim camera sensor catching only a few photons per pixel turns a smooth night sky into shot noise.

The law also relies on independence. If the parts move in lockstep instead of canceling randomly, as in a financial panic or a resonance on a bridge, the noise adds linearly instead of as $\sqrt{N}$ and the smoothing disappears.

Smoothness is rarely a fundamental ingredient of the world. Most of the time it is what a huge crowd of discrete events looks like after $1/\sqrt{N}$ wipes away the grain.
