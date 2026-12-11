---
subject: economics
claim: In a compounding system a loss demands a steeper percentage gain to break even, so weighing losses heavier than equal gains is survival arithmetic rather than a cognitive bias.
---

# Loss Aversion Is Not a Bias

<figure id="loss-recovery">
  <canvas width="640" height="310" aria-label="Interactive curve showing the nonlinear gain required to recover from a fractional loss"></canvas>
  <p>
    <label for="lr-loss">Drawdown $L$ (<span id="lr-loss-val">50%</span>):</label>
    <input id="lr-loss" type="range" min="5" max="90" step="1" value="50">
  </p>
  <p>
    <label for="lr-rate">Annual recovery rate (<span id="lr-rate-val">10%</span>):</label>
    <input id="lr-rate" type="range" min="4" max="25" step="1" value="10">
  </p>
  <figcaption>The dashed line is 1:1 symmetry. The solid curve is $G = L / (1 - L)$, the actual gain needed to break even after a drawdown.</figcaption>
</figure>
<script src="loss-aversion-is-not-a-bias.js"></script>

Behavioral economics treats loss aversion as a quirk of human psychology. Offer someone a coin flip where heads wins one hundred dollars and tails loses one hundred dollars. Most people say no. Textbooks call that irrational because the average payoff is zero.

That verdict assumes gains and losses add up on a flat line. In reality, wealth, populations and living systems compound by multiplication. When a system compounds, losses and gains are never symmetric.

Take an account worth $V_0$ and cut it by a fraction $L$. You are left with $V_0 (1 - L)$. To climb back to $V_0$, you need a fractional gain $G$ that satisfies $(1 - L)(1 + G) = 1$. Solve for $G$:

$$G = \frac{1}{1 - L} - 1 = \frac{L}{1 - L}$$

For small losses the gap looks mild. Lose 20% and you need 25% to break even. At 50% the curve bends hard: you now need a 100% gain just to get back to where you started. Lose 75% and you need 300%. Lose 90% and you need 900%. At 100%, the required gain goes to infinity. Game over.

Now notice what happens when you repeat a symmetric bet over time. Win 50% one year and lose 50% the next. The arithmetic average return is zero, yet your balance is $1.5 \times 0.5 = 0.75$. You lost a quarter of everything you had.

Humans evolved in a multiplicative world where a single bad winter or a broken leg could take you to zero. Fearing a loss more than you crave an equal gain is just the nervous system obeying compounding arithmetic.
