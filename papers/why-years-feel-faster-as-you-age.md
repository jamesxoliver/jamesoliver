---
subject: psychology
claim: Each new year is a smaller fraction of your lived memory, so subjective time grows logarithmically like the harmonic series while routine compresses repeated days.
---

# Why Years Feel Faster as You Age

<figure id="log-time">
  <canvas width="640" height="270" aria-label="Comparison of linear calendar age versus logarithmic perceived time"></canvas>
  <p>
    <label for="lt-age">Current age (<span id="lt-age-val">35</span>):</label>
    <input id="lt-age" type="range" min="5" max="90" step="1" value="35">
  </p>
  <p>
    <label for="lt-span">Lifespan (<span id="lt-span-val">80</span> years):</label>
    <input id="lt-span" type="range" min="60" max="100" step="5" value="80">
  </p>
  <figcaption>Top bar: calendar years. Bottom bar: cumulative subjective time weighted by $1/k$ starting from age 3. Notice how early the perceived halfway mark arrives.</figcaption>
</figure>
<script src="why-years-feel-faster-as-you-age.js"></script>

A summer at age eight felt endless. A whole year at age forty slips by in a blink. Almost everyone notices this. Almost everyone blames it on being busy.

Busyness plays a part, yet the deeper reason is how the brain measures ratios. Human senses almost never respond on a linear scale. Sound loudness runs on decibels, a log scale. Perceived brightness follows a log scale. Pitch doubles in frequency for every equal-sounding octave. A ratio-based brain can handle signals spanning millions of times in magnitude without saturating.

Time appears to run on the same proportional ruler. When you are five years old, one new year equals one fifth of your entire lived memory. When you are fifty, one new year is only one fiftieth of what you already have on file. Each new year $k$ adds roughly $1 / k$ to your total felt life, so cumulative subjective time grows like the harmonic series:

$$H_n = \sum_{k=1}^{n} \frac{1}{k} \approx \ln(n) + 0.577$$

Because a logarithm flattens as $n$ grows, the midpoint of your felt life arrives far earlier than the midpoint of your calendar life. Measured from early memory around age three to a lifespan of eighty, half of your subjective life passes before you turn twenty.

Routine compounds the effect. Memory compresses repeated days into a single file and keeps separate timestamps mainly for novel events. A decade of identical Tuesdays takes up less mental shelf space than one unfamiliar month abroad.

The $1 / k$ harmonic series is a mathematical model of proportional memory rather than a direct law of neuroscience. Empirical studies show that retrospective time also depends heavily on how many distinct new memories a period encodes, so an eventful year at age forty can still feel longer in hindsight than a repetitive year at age twenty.

You cannot stop the denominator $k$ from growing. The only lever left to stretch subjective time is novelty, forcing the brain to lay down new markers instead of filing another copy of last week.
