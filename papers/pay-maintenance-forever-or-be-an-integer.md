---
subject: physics
claim: Continuous states drift under small noise and require ongoing maintenance, whereas topological integers like winding numbers cannot drift and can only jump across a barrier.
---

# Pay Maintenance Forever, or Be an Integer

<figure id="topo-wind">
  <canvas width="640" height="300" aria-label="Interactive closed loop winding around a pole under local noise"></canvas>
  <p>
    <label for="tw-wind">Winding number $W$ (<span id="tw-wind-val">2</span>):</label>
    <input id="tw-wind" type="range" min="0" max="4" step="1" value="2">
  </p>
  <p>
    <label for="tw-noise">Local wiggle noise (<span id="tw-noise-val">35%</span>):</label>
    <input id="tw-noise" type="range" min="0" max="100" step="5" value="35">
  </p>
  <figcaption>Crank up the local noise on the loop. Every coordinate drifts wildly, while the global winding integer around the center pole stays locked at $W$.</figcaption>
</figure>
<script src="pay-maintenance-forever-or-be-an-integer.js"></script>

Most things that last in nature survive by paying a continuous energy bill. A body burns calories every second to hold its temperature steady. A crystal sits in a potential well until heat shakes it apart. Any quantity that can vary smoothly can also drift smoothly under tiny nudges from the environment.

There is one striking exception: integers locked into the global shape of a system. Take a closed rubber band wrapped twice around a steel rod. You can shake, stretch, dent or heat that rubber band anywhere along its length. None of those local wiggles can turn two wraps into $1.99$ wraps. The winding number is an integer:

$$W = \frac{1}{2\pi} \oint d\theta \in \mathbb{Z}$$

Because $W$ has no values between $1$ and $2$, small local disturbances cannot erode it. To change the count, you have to cut the band or pull it over the end of the rod, paying a large global energy cost in one shot.

Physics uses this trick at the deepest scales. Quantized vortices in superfluids, magnetic flux quanta in superconductors, skyrmions in magnets and conserved topological charges in quantum fields all survive local thermal noise for the same reason. No local probe can even see the integer by looking at one tiny patch of the curve. It lives only in how the whole loop glues back onto itself.

Topological protection holds only while the local noise stays below the energy needed to tear the loop or push a defect across the forbidden core. Once a kick exceeds that global barrier, the integer jumps discontinuously from $W$ to $W - 1$ and the protection resets at the new count.

Persistence in a noisy universe comes down to two prices. Pay continuous work to fight drift, or encode what matters as an integer that noise cannot nudge.
