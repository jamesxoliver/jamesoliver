---
subject: psychology
claim: Societies converge on honesty, reciprocity and non-violence because repeated interaction makes cooperation pay more than cheating whenever people expect to meet again.
---

# Why Societies Converge on the Same Basic Rules

Walk into almost any human culture in history, from Bronze Age Mesopotamia to a rural village to a modern city. You find the same four core rules written into custom and law: do not murder, do not steal, keep your word, return a favor. People argue endlessly over whether those rules are handed down from above or invented arbitrarily by culture. Game theory offers a plainer explanation. Any group of people who have to live with each other tomorrow keeps rediscovering the same math.

Start with two people making a trade. If both play fair, each walks away with a solid reward $R$. If one cheats while the other plays fair, the cheater grabs a bigger windfall $T > R$ and leaves the partner with the sucker's payoff $S$. If both expect betrayal and cheat, they end up in mutual distrust with a poor payoff $P < R$.

In a single one-shot encounter with a stranger you will never see again, cheating dominates. No matter what the other person does, you come out ahead by defecting. That is the classic Prisoner's Dilemma. It looks grim.

Now change one detail: you might meet the same person again, with probability $\delta$ on each future round. Suppose both sides play a simple reciprocal strategy like tit-for-tat, cooperating as long as the other person does and pulling back if cheated. If you cheat today, you pocket a one-time gain of $T - R$. In return, you lose the ongoing advantage of mutual cooperation, $R - P$, on every future round you would have shared. Comparing the one-time temptation against the stream of future trades gives a sharp threshold:

$$\delta > \frac{T - R}{T - P}.$$

Whenever the chance of meeting again clears that line, cooperation beats cheating. You do not need saints to make honesty and non-violence stable. You only need a long enough shadow of the future.

That single inequality explains why small towns and large cities build different tools to get the same result. In a small band of a hundred people, $\delta$ is naturally high because you see the same faces every morning. Cheat your neighbor once and nobody lends you a hand in winter. In a city of millions, most encounters are between strangers, so raw $\delta$ drops near zero. Large societies survive by inventing reputation: gossip, brands, credit scores, legal records and shared moral codes. Reputation makes a stranger carry their past with them, turning one-shot meetings back into a repeated game so the same inequality holds at scale.

<figure id="coop-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Cooperation versus defection phase map as a function of temptation to cheat and chance of meeting again"></canvas>
<p><label for="coop-delta">Chance of meeting again (δ)</label> <input id="coop-delta" type="range" min="10" max="95" step="5" value="75" style="vertical-align:middle"></p>
<p><label for="coop-tempt">Temptation to cheat (T)</label> <input id="coop-tempt" type="range" min="4" max="10" step="0.5" value="5" style="vertical-align:middle"></p>
<p><output for="coop-delta coop-tempt" aria-live="off"></output></p>
<figcaption>Payoffs fixed at mutual cooperation R = 3 and mutual distrust P = 1. Left: the phase map separating where cooperation wins (green) from where cheating wins (orange). Right: total payoff over 20 rounds for staying honest versus cheating on round one and triggering retaliation.</figcaption>
</figure>
<script src="why-societies-converge-on-the-same-basic-rules.js"></script>

The model covers basic coordination rules, not every moral question. Cultures still disagree sharply over family structure, status, ritual and rights, because many different customs can clear the same stability bar. And whenever the shadow of the future collapses, as in a dying institution, an anonymous online mob or a society expecting war, $\delta$ falls below the line and trust unravels fast.

Basic moral rules show up everywhere for the same reason wheels are round. Once people have to live together past today, almost nothing else works.
