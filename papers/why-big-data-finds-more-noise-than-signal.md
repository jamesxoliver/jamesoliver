---
subject: epistemology
claim: In a large dataset the number of possible pairs grows as the square of the variables, so scanning for patterns without a mechanism produces far more false discoveries than real ones.
---

# Why Big Data Finds More Noise Than Signal

<figure id="noise-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="True discoveries versus false positives as the number of measured variables grows"></canvas>
<p><label for="noise-v">Measured variables (v)</label> <input id="noise-v" type="range" min="10" max="200" step="5" value="80" style="vertical-align:middle"></p>
<p><label for="noise-alpha">Significance cutoff (α)</label> <input id="noise-alpha" type="range" min="1" max="10" step="1" value="5" style="vertical-align:middle"></p>
<p><output for="noise-v noise-alpha" aria-live="off"></output></p>
<figcaption>Assuming 15 real causal links exist in the system (detected at 80% power). As you measure more variables, possible pairs grow as v(v − 1)/2 and false positives swamp the true hits unless you tighten the cutoff or test a pre-specified mechanism.</figcaption>
</figure>
<script src="why-big-data-finds-more-noise-than-signal.js"></script>

Open a spreadsheet and fill one hundred columns with pure coin flips. Give them names like rainfall in Boise, avocado imports, sleep hours and coffee prices. Now test every pair of columns for a correlation using the standard scientific cutoff of $p < 0.05$. Before lunch your computer will hand you roughly two hundred and fifty "statistically significant" discoveries. Every single one of them is garbage.

Nothing went wrong with the software. You ran straight into the geometry of pairs. With $v$ variables in a dataset, the number of pairs you can test is

$$N_{\mathrm{pairs}} = \frac{v(v - 1)}{2}.$$

A five percent false-positive rate sounds strict when you test one hypothesis. You have a one-in-twenty chance of fooling yourself. Test ten variables and you have forty-five pairs, which yields about two false hits by pure luck. Test one hundred variables and you have 4,950 pairs, yielding about 248 false hits. Test one thousand variables and you have nearly half a million pairs, yielding almost twenty-five thousand false hits.

Meanwhile, the number of real causal links inside a system does not explode as the square of everything you decided to measure. Real causes are sparse. Random coincidences are quadratic.

That is why big observational datasets so often drown in noise. Suppose a field has twenty real relationships buried inside a dataset of two hundred variables, which has 19,900 pairs. Even if your test catches eighty percent of the real effects (sixteen true hits), a five percent cutoff also flags nearly a thousand false pairs by chance. More than ninety-eight percent of your "significant" results are false. John Ioannidis laid out this exact arithmetic in 2005 to explain why most published findings in complex, noisy fields fail to replicate.

It also explains the precision-scope trap in empirical science. A small, tightly controlled lab experiment holds everything still so you can isolate one cause, at the price of a narrow setting that may not carry over to messy real life. A huge observational dataset captures real life in all its breadth, at the price of so many entangled variables that correlation stops pointing to cause. You see more firefighters at bigger fires and more drownings on days when ice cream sells well. Adding more columns to the spreadsheet never fixes that problem. It multiplies it.

The fix is not to throw away data. The fix is to know the difference between exploring a dataset and testing a claim. Fishing through ten thousand pairs is fine for generating a hunch, as long as you treat the hunch as unproved until you test it on fresh data with a pre-registered prediction or a physical mechanism. If you keep the same five percent cutoff while letting the computer search millions of combinations, the math guarantees that most of what you publish will be noise.

More data only beats noise when you know what question you are asking before you look.
