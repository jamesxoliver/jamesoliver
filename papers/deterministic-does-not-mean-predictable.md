---
subject: physics
claim: Even in a fully deterministic system, chaos doubles small measurement errors until the prediction horizon grows only as the logarithm of your precision.
---

# Deterministic Does Not Mean Predictable

In 1814 Pierre-Simon Laplace imagined a vast intellect who knew the exact position and speed of every atom in the universe. Given Newton's laws, Laplace argued, nothing would be uncertain to that mind. The future would be as clear as the past.

Two centuries later we have satellites, Doppler radar and supercomputers. We still cannot tell you whether it will rain in Chicago three weeks from Tuesday. That failure is not because the atmosphere breaks the laws of physics. Every molecule of air obeys deterministic equations. The snag is that deterministic rules do not hand you predictable futures.

In a smooth, non-chaotic system like a planet orbiting the Sun, a small error in your starting measurement stays small. Measure Earth's position a mile off today and your forecast is still roughly a mile off next year. In a chaotic system like the weather, a turbulent river or a double pendulum, nearby starting points pull apart exponentially fast. An initial measurement gap $\delta_0$ grows with time as

$$\delta(t) \approx \delta_0\,e^{\lambda t}$$

where $\lambda > 0$ is the Lyapunov exponent, the rate at which the system stretches tiny differences.

Now solve that equation for the prediction horizon $T$, the time it takes for your tiny starting error $\delta_0$ to blow up to the size $\Delta$ of the whole system, at which point your forecast is no better than a guess:

$$T \approx \frac{1}{\lambda}\ln\!\left(\frac{\Delta}{\delta_0}\right).$$

Look at where your measurement precision $\delta_0$ sits. It is trapped inside a logarithm. That one fact kills Laplace's dream in practice. If you spend billions of dollars to make your weather sensors ten times more accurate, you do not get ten times longer forecasts. You add one fixed step of $(\ln 10)/\lambda$, a day or two. Make your sensors a thousand times more accurate and you add three of those steps. To predict the weather a year out, you would need to know the motion of every air molecule down to scales where quantum uncertainty stops you from measuring it anyway.

<figure id="chaos-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Two identical deterministic chaotic trajectories starting a tiny distance apart and diverging after a logarithmic prediction horizon"></canvas>
<p><label for="chaos-prec">Initial precision (decimal digits)</label> <input id="chaos-prec" type="range" min="1" max="8" step="1" value="3" style="vertical-align:middle"></p>
<p><output for="chaos-prec" aria-live="off"></output></p>
<figcaption>Two runs of the exact same deterministic rule x(t+1) = 3.95 x(t)(1 − x(t)), differing only in the chosen decimal place at t = 0. Each extra digit of precision improves your sensor tenfold, yet buys only about four extra steps before the two paths snap apart.</figcaption>
</figure>
<script src="deterministic-does-not-mean-predictable.js"></script>

People often get tangled up in the free-will debate because they treat "deterministic" and "predictable" as the same word. They are not. A system can obey strict physical laws at the bottom and still be impossible to forecast from inside the universe, including by itself. Even a clockwork universe can hide its own future behind an exponential wall.

Knowing every rule of the game is not enough to know how the game ends when every tiny rounding error doubles before you finish the calculation.
