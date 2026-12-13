---
subject: epistemology
claim: Every empirical claim is a count divided by a denominator, so changing the reference group can flip a true statistic and the sample size needed to stabilize measures mechanism strength.
---

# Every Truth Is a Count Inside a Denominator

<figure id="denom-truth">
  <canvas width="640" height="305" aria-label="Interactive Simpson's paradox demonstration showing pooled versus split denominators"></canvas>
  <p>
    <label for="dt-mix">Share of severe patients assigned to Treatment A (<span id="dt-mix-val">85%</span>):</label>
    <input id="dt-mix" type="range" min="15" max="90" step="5" value="85">
  </p>
  <figcaption>Treatment A beats B in mild cases (90% vs 85%) and in severe cases (50% vs 40%). Slide the case mix and watch the pooled average flip in favor of B even though A wins inside every subgroup.</figcaption>
</figure>
<script src="every-truth-is-a-count-inside-a-denominator.js"></script>

Suppose Treatment A beats Treatment B for mild cases and Treatment A also beats Treatment B for severe cases. Which treatment has the higher overall success rate?

Surprisingly, Treatment B can win overall. If doctors give Treatment A mostly to severe cases and Treatment B mostly to mild cases, pooling both groups together reverses the headline number. Statisticians call this Simpson's paradox. Nothing was faked. Both numbers are true inside their own denominator.

Every empirical claim is a fraction:

$$P(Y \mid X) = \frac{\text{count}(Y \text{ and } X)}{\text{count}(X)}$$

The denominator $X$ is the reference class you chose to stand inside. Change what gets included in $X$ and the fraction can move or even flip sign. Unbounded claims like "X works" or "Y is rising" are unfinished fractions missing their bottom half.

The denominator also tells you how strong a mechanism is. Drop a stone once and it falls. A deterministic law settles in $n = 1$ trial. A weak statistical edge takes thousands of trials before the ratio stops wandering. The minimum sample size $n$ required for a frequency to stabilize is an inverse measure of how tightly the cause drives the effect.

Splitting a denominator too finely creates the opposite trap: tiny subgroups lose sample size and turn into pure noise. Choosing the right conditioning variable requires a causal model of what confounds the outcome, because data alone cannot tell you whether the pooled or split view answers your question.

Whenever someone hands you a percentage, ask two questions before reacting: what sits in the denominator and how many trials did it take to settle?
