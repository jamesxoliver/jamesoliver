---
subject: economics
claim: When clients cannot verify whether a permanent cure exists, recurring symptom management earns more than a cure and annual insurer churn stops payers from funding prevention.
---

# The Symptom Trap

<figure id="symptom-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Present value of recurring symptom management versus a one-time cure alongside payer churn savings capture"></canvas>
<p><label for="sym-years">Years of management (n)</label> <input id="sym-years" type="range" min="1" max="15" step="1" value="8" style="vertical-align:middle"></p>
<p><label for="sym-churn">Annual payer churn (%)</label> <input id="sym-churn" type="range" min="0" max="40" step="2" value="22" style="vertical-align:middle"></p>
<p><output for="sym-years sym-churn" aria-live="off"></output></p>
<figcaption>Left: cumulative profit from recurring symptom management (orange) overtaking a one-time cure (green) after just a few years. Right: share of 10-year prevention savings an insurer actually keeps as annual member churn rises.</figcaption>
</figure>
<script src="the-symptom-trap.js"></script>

Take your car to a mechanic because the engine knocks. Suppose the mechanic can fix the root seal once for four hundred dollars, or flush the line every three months for one hundred dollars forever. If you know nothing about engines, you cannot tell whether a permanent fix exists. From the mechanic's ledger, the math is blunt: a cured customer leaves and a managed customer pays rent.

Economists call services like auto repair, medicine and enterprise consulting credence goods, because the buyer cannot verify what they needed even after buying it. When a permanent cure has a ceiling on what a client can pay upfront (say $R_c$ with cost $k_c$), while recurring management earns a steady net margin $(r_p - k_p)$ across $n$ periods discounted at rate $\delta$, the present value of managing the symptom is

$$\Pi_p = (r_p - k_p)\,\frac{\delta(1 - \delta^n)}{1 - \delta}.$$

Whenever $\Pi_p > R_c - k_c$, a profit-maximizing provider loses money by curing the client. Nobody in the room has to be evil for the trap to close. The provider who sells the permanent cure shrinks their own customer base while the provider who manages symptoms builds recurring revenue, raises more capital and buys the clinic across the street.

Even when a third party pays the bill, a second trap blocks prevention: payer churn. Suppose a health insurer could spend two thousand dollars today on a nutrition and coaching program that prevents a twenty-thousand-dollar complication ten years from now. That looks like a ten-to-one return for society. Yet if twenty-five percent of the insurer's members switch plans every year, the average member stays only four years. The insurer who pays for prevention today hands the ten-year savings to a competitor.

The trap breaks only when you change the contract structure rather than lecturing providers about ethics. Separating diagnosis from treatment removes the conflict of interest, which is why you hire an independent home inspector who is barred from doing the repairs. Outcome-based payment, where a provider gets paid a bonus when the patient stays well rather than a fee for every visit, flips the sign on the ledger. Long-term capitation or single-payer risk pools eliminate churn so the party paying for prevention also collects the ten-year payoff.

Whenever an industry sells recurring relief to buyers who cannot verify whether a cure exists, the spreadsheet will quietly choose management over cure until the rules of payment change.
