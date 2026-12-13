---
subject: epistemology
claim: Any system that climbs strictly toward immediate positive feedback gets trapped on the nearest local peak and mistakes it for the highest summit on the map.
---

# Why Local Success Hides the Global Peak

<figure id="local-peak">
  <canvas width="640" height="295" aria-label="Interactive landscape showing a greedy climber stuck on a local peak versus an explorer finding the global summit"></canvas>
  <p>
    <label for="lp-explore">Exploration / willingness to step downhill (<span id="lp-explore-val">15%</span>):</label>
    <input id="lp-explore" type="range" min="0" max="100" step="5" value="15">
  </p>
  <figcaption>Start on the left slope. Low exploration locks you onto the nearby local peak (height 58). Raising exploration lets the search cross the valley and discover the global summit (height 95).</figcaption>
</figure>
<script src="why-local-success-hides-the-global-peak.js"></script>

Walk uphill in dense fog by taking only steps that go higher. Eventually every step in every direction goes down. You stop, celebrate and assume you reached the summit.

You only know you reached *a* summit. On any rugged landscape with multiple hills, strict uphill climbing guarantees you get stranded on the first local peak you touch. Getting from a good local hill to a much higher mountain across the valley requires doing something that feels wrong on every local metric: walking downhill first.

That trap hits evolution, markets, careers and machine learning alike. A company optimizes its existing product until every tweak yields shrinking returns, refusing to take the temporary dip required to build a better architecture. An algorithm with zero exploration noise locks onto the first mediocre answer it finds.

Exploration carries its own failure mode: stepping downhill too often or with too much noise prevents you from ever climbing any peak high enough to survive. Real optimization balances the two, exploring early when uncertainty is high and narrowing down once a broad region proves itself.

Success reinforces the habits that climbed the first hill and punishes the exploration needed to leave it. The better you get at optimizing one peak, the harder it becomes to see the valley separating you from a higher one.
