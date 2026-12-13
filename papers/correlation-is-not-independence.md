---
subject: economics
claim: Low historical correlation is no proof of diversification because two assets that move independently in calm weather can crash together when they share a hidden causal driver.
---

# Correlation Is Not Independence

<figure id="corr-indep">
  <canvas width="640" height="300" aria-label="Interactive scatter plot of two assets in calm regime versus shared shock regime"></canvas>
  <p>
    <label for="ci-shock">Shared liquidity shock strength (<span id="ci-shock-val">0%</span>):</label>
    <input id="ci-shock" type="range" min="0" max="100" step="5" value="0">
  </p>
  <figcaption>At zero shock, the two assets look uncorrelated (r near 0). Dial up the shared causal shock and watch the cloud collapse onto a diagonal line.</figcaption>
</figure>
<script src="correlation-is-not-independence.js"></script>

Open any portfolio textbook and diversification looks simple: find two assets whose historical correlation is close to zero, combine them and watch your risk shrink.

That trick works only when the two assets are driven by genuinely separate causes. In real markets, two assets can wander independently during ninety-nine calm months while sitting on the exact same hidden fault line. A tech stock and a corporate bond look uncorrelated while credit is cheap. The afternoon liquidity dries up, margin calls hit both books at once and their correlation snaps straight to one.

Write each asset's return as a mix of its own noise and a shared rare shock $S$:

$$r_A = \epsilon_A + \beta S \qquad\qquad r_B = \epsilon_B + \beta S$$

In calm periods $S = 0$, so $r_A$ and $r_B$ show zero measured correlation. The moment the shared shock fires, $S$ dominates both equations and the diversification you counted on vanishes on the exact day you need it.

Pearson correlation also misses nonlinear dependencies even in calm weather: two variables linked by $y = x^2$ over a symmetric range have zero linear correlation while moving in exact lockstep. Testing for true independence means mapping shared failure modes rather than reading one summary number.

Historical correlation measures how two series moved in the weather you already saw. Real independence is a causal statement about whether the same storm can hit both roofs at once.
