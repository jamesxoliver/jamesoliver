---
subject: epistemology
claim: Turning a continuous measurement into a binary cutoff throws away its slope, so two people on the same side of a diagnostic line can be heading in opposite directions.
---

# The Threshold Cliff

A patient gets their blood work back and their HbA1c is 6.4 percent. The cutoff for diabetes is 6.5. The portal lights up green: no diagnosis, no billing code, see you next year. Twelve months later the number hits 6.6. Overnight the portal turns red, a diagnosis code gets stamped onto the chart and prescriptions begin.

Nothing magical happened in the bloodstream between 6.4 and 6.6. Physiology is continuous. Institutions are binary.

Insurance payers, diagnostic manuals, legal standards and software alerts all want clean yes-or-no buckets because a binary rule is easy to audit and bill. Taking a continuous curve $x(t)$ and compressing it into a single threshold check ($x \ge \theta$) throws away two vital pieces of information: how close you are to the edge and how fast you are moving toward it ($dx/dt$).

Compare two people sitting just below the line today:

- **Person A** has hovered flat at 6.2 percent for ten straight years ($dx/dt \approx 0$).
- **Person B** climbed from 5.1 to 6.1 percent in three years ($dx/dt > 0$).

A single snapshot at the binary cutoff says Person A looks slightly worse and neither person has a problem. Looking at the slope tells you the opposite: Person A is stable while Person B is accelerating straight toward the cliff. The exact same blind spot shows up in kidney function (eGFR), blood pressure, bridge fatigue and server memory leaks.

<figure id="cliff-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Two patients below a diagnostic cutoff: one flat and stable, one climbing rapidly toward the threshold"></canvas>
<p><label for="cliff-cut">Binary cutoff θ (%)</label> <input id="cliff-cut" type="range" min="5.7" max="6.8" step="0.1" value="6.5" style="vertical-align:middle"></p>
<p><label for="cliff-slope">Alert mode</label> <select id="cliff-slope" style="vertical-align:middle"><option value="binary" selected>Binary threshold only</option><option value="slope">Threshold + slope check</option></select></p>
<p><output for="cliff-cut cliff-slope" aria-live="off"></output></p>
<figcaption>Patient A (blue) sits steady at 6.2% for years. Patient B (orange) climbs rapidly from 5.1% to 6.1%. Under a binary cutoff at 6.5%, both look "normal" today even though Patient B crosses the cliff in two years. Turning on a slope check flags the rapid climber early.</figcaption>
</figure>
<script src="the-threshold-cliff.js"></script>

There is a real tradeoff here, which is why medicine does not simply lower every threshold to zero. Lowering a cutoff catches more early cases at the cost of more false positives, extra anxiety and overtreatment of people like Person A who were never going to progress. Good risk models (like kidney eGFR-slope tracking or cardiovascular risk calculators) resolve that tradeoff by combining **level** and **velocity** rather than relying on one static line.

A threshold tells you whether something has already broken. Only the slope tells you whether it is about to.
