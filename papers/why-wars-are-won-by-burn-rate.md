---
subject: economics
claim: In a protracted conflict, victory follows endurance rather than peak firepower, so a cheaper force can outlast a superpower whenever its cost per effect is lower by more than the budget gap.
---

# Why Wars Are Won by Burn Rate

<figure id="burn-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="War chest depletion over time comparing a high-budget superpower against a low-cost asymmetric force"></canvas>
<p><label for="burn-budget">Budget advantage (Superpower : Small)</label> <input id="burn-budget" type="range" min="10" max="100" step="5" value="50" style="vertical-align:middle"></p>
<p><label for="burn-cost">Cost-per-effect ratio (Superpower : Small)</label> <input id="burn-cost" type="range" min="5" max="150" step="5" value="80" style="vertical-align:middle"></p>
<p><output for="burn-budget burn-cost" aria-live="off"></output></p>
<figcaption>Remaining war-chest endurance (as a share of each side's willingness to pay) over time. Even with a 50:1 budget advantage, a superpower exhausts its budget first whenever its cost per effect exceeds 50× the adversary's.</figcaption>
</figure>
<script src="why-wars-are-won-by-burn-rate.js"></script>

When people compare two armies on paper, they add up aircraft carriers, defense budgets and missile inventories. By those numbers, the richest country should win every war in a month. History refuses to cooperate. Britain outspent the American colonies by an enormous margin and went home. The United States outspent North Vietnam and the Taliban by orders of magnitude and left both. Today a five-hundred-dollar quadcopter regularly forces a defender to fire a multi-million-dollar interceptor missile.

The mistake is measuring peak firepower when protracted wars are decided by endurance. Suppose Side A has an effective war budget (or political willingness to pay) of $B_A$ and spends $c_A$ per unit of strategic effect. Side B has budget $B_B$ and spends $c_B$ per unit of effect. Each side's endurance is simply how many units of conflict it can afford before its treasury or its public runs out:

$$T_A = \frac{B_A}{c_A}, \qquad T_B = \frac{B_B}{c_B}.$$

The poorer side outlasts the superpower whenever $T_B > T_A$, which rearranges to one clean ratio:

$$\frac{c_A}{c_B} > \frac{B_A}{B_B}.$$

Look at what that says. If a superpower has one hundred times the budget ($B_A / B_B = 100$), it still loses a war of attrition if its cost per strategic effect is one hundred and fifty times higher ($c_A / c_B = 150$). Every time a multi-million-dollar air-defense missile shoots down a cheap drone, the defender wins the tactical engagement and loses the balance sheet.

The asymmetry gets even sharper when you count political willingness to pay instead of total GDP. A superpower fighting an optional war overseas has a shallow ceiling on how much blood and money voters will spend before demanding an exit. A local force fighting on its own soil treats survival as non-negotiable, stretching its effective willingness to pay far beyond its raw economy.

Peak firepower still wins short, decisive wars where one side collapses before burn rate matters. The moment a conflict drags into years, the scoreboard flips from who hits hardest to who spends least for every hit.

In a long fight, being rich does not save you if you burn through your wealth faster than your opponent burns through theirs.
