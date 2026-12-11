---
subject: economics
claim: When your downside is capped and survivable while your upside is many times larger, taking the shot beats playing it safe even when failure is the most likely outcome.
---

# Bounded Downside, Open Upside

<figure id="asym-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Breakeven curve showing how large upside multiples make low-probability bets positive expected value"></canvas>
<p><label for="asym-p">Chance of success p (%)</label> <input id="asym-p" type="range" min="1" max="50" step="1" value="10" style="vertical-align:middle"></p>
<p><label for="asym-mult">Upside multiple (R / C)</label> <input id="asym-mult" type="range" min="2" max="100" step="2" value="25" style="vertical-align:middle"></p>
<p><output for="asym-p asym-mult" aria-live="off"></output></p>
<figcaption>Left: the breakeven curve p* = 1 / (1 + R/C). Any point in the green zone above the curve has positive expected value even when failure is far more likely than success. Right: expected return per $1 risked.</figcaption>
</figure>
<script src="bounded-downside-open-upside.js"></script>

Most people judge a risk by how likely it is to fail. Tell someone a project has an eighty percent chance of failing and they walk away. That instinct works fine when wins and losses are roughly the same size. It breaks down when the payoffs are lopsided.

Suppose a decision costs a fixed, survivable amount $C$ if it fails and pays a much larger reward $R$ if it succeeds, with probability $p$. The expected value is

$$\mathrm{EV} = p\,R - (1 - p)\,C.$$

That number turns positive as soon as the chance of success clears one simple line:

$$p > \frac{C}{R + C}.$$

Plug in real numbers. If a bet can lose one dollar and win one hundred dollars, you do not need a fifty-one percent chance of winning. You only need better than a one percent chance. Even if you fail nine times out of ten, a ten percent chance of a hundredfold payoff earns nine times your stake on average.

You do not need literal infinity to see why rational optimism beats cynicism in asymmetric domains. (In fact, literal infinity breaks decision theory through paradoxes like Pascal's Mugging, where any absurd story with a tiny probability hijacks the math.) You only need two practical conditions: a **capped, survivable downside** and an **open, convex upside** where $R \gg C$.

That single structure explains why venture capital, basic research, writing in public and asking someone out all follow the same rule. A failed experiment, a rejected email or a capped seed check hurts once and leaves you standing. A hit compounds for decades. Cynics who optimize for avoiding embarrassment or never looking wrong end up filtering out the exact bets whose math is most heavily in their favor.

Now flip the sign on the equation and you get the exact mirror image: **insurance**. Insurance exists for the opposite asymmetry, where the upside is tiny (nothing bad happens today) and the downside is ruinous (your house burns down or a hospital bill wipes you out). Paying a small capped premium $C$ to chop off a catastrophic loss $L \gg C$ obeys the same inequality in reverse.

The catch is the word **survivable**. Expected value only works if you stay in the game long enough to take multiple shots. Bet your entire net worth on a ten percent chance at a hundredfold payoff and you will almost certainly go broke on turn one before the average ever arrives. Rational risk-taking is always a pair of moves: cap the downside so no single loss can end you, then take repeated shots wherever the upside stays open.

Never ask only how often an attempt will fail. Ask how much it costs to be wrong and how big it gets if you are right.
