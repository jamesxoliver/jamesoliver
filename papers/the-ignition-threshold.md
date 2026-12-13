---
subject: physics
claim: A chain reaction becomes self-sustaining only when the energy or copies released per cycle exceed the activation cost needed to trigger the next cycle.
---

# The Ignition Threshold

<figure id="ignition-fig">
  <canvas width="640" height="295" aria-label="Interactive chain reaction showing decay below R=1 and self-sustaining growth above R=1"></canvas>
  <p>
    <label for="ig-r">Cycle reproduction ratio $R = E_{\text{out}} / E_{\text{act}}$ (<span id="ig-r-val">0.95</span>):</label>
    <input id="ig-r" type="range" min="0.5" max="1.6" step="0.05" value="0.95">
  </p>
  <figcaption>Slide $R$ across $1.0$. Below one, a burst of 10 active units fizzles out. Above one, the same spark ignites into exponential growth until the ceiling is reached.</figcaption>
</figure>
<script src="the-ignition-threshold.js"></script>

Hold a match to a damp log and nothing happens. Heat the same log past its ignition point and the fire feeds itself until the wood is gone. A virus with reproduction number $0.9$ dies out quietly. At $1.1$ it sweeps a continent.

Fire, nuclear fission, epidemics and word-of-mouth products all obey the same tipping point. Every cycle consumes some activation input $E_{\text{act}}$ and releases some usable output $E_{\text{out}}$ back into neighboring fuel. Define the reproduction ratio:

$$R = \frac{E_{\text{out}}}{E_{\text{act}}}$$

When $R < 1$, each generation is smaller than the one before it and the cascade decays geometrically to zero. You have to keep pouring outside energy in just to keep it alive. The instant $R > 1$, each cycle triggers more than one successor and the process turns self-sustaining until it runs out of fuel.

A single scalar ratio $R$ assumes well-mixed fuel and uniform transmission. In patchy networks or clustered habitats, local pockets can ignite while the wider medium stays sub-critical, or a spark above $R = 1$ can still die out by random chance in its first few steps.

That is why so many systems look dead right up until they explode. Moving $R$ from $0.5$ to $0.95$ burns almost all your effort with little visible change, while moving from $0.95$ to $1.05$ flips the entire regime from decay to runaway ignition.
