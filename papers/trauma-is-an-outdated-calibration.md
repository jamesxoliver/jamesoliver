---
subject: psychology
claim: An alarm tuned to a dangerous room keeps firing in a safe one and fleeing every time it rings stops the brain from ever learning the room changed.
---

# Trauma Is an Outdated Calibration

<figure id="trauma-figure">
<canvas style="width:100%;aspect-ratio:2.1/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Optimal alarm threshold and threat belief over twenty safe encounters under avoidance versus staying"></canvas>
<p><label for="trauma-cost">Cost of missing a threat</label> <input id="trauma-cost" type="range" min="1" max="50" step="1" value="20" style="vertical-align:middle"></p>
<p><label for="trauma-stay">Chance of staying through alarm</label> <input id="trauma-stay" type="range" min="0" max="100" step="5" value="25" style="vertical-align:middle"></p>
<p><output for="trauma-cost trauma-stay" aria-live="off"></output></p>
<figcaption>Left: the optimal alarm threshold drops as missing a threat grows more costly than a false alarm. Right: twenty encounters in a safe room. Fleeing every time the alarm rings (dashed) freezes the threat belief in place. Staying through the cue (solid) lets safe observations pull the belief down.</figcaption>
</figure>
<script src="trauma-is-an-outdated-calibration.js"></script>

A smoke detector mounted over a stove goes off every time you sear a steak. Nothing is wrong with its circuit. Whoever set its threshold cared far more about missing a fire than about waving a towel at toast. A person who grew up in an unpredictable house carries the same kind of calibration. A raised voice, a late reply or a closed door sets off the alarm even in a safe room. The question is why an alarm set in one decade keeps ringing in another.

The answer is two rules working together. First, when missing a threat costs far more than a false alarm, the rational threshold sits near zero. Second, when the alarm makes you flee, appease or shut down, you leave before finding out whether the cue was harmless. Every avoidance spares you discomfort in the moment and censors the evidence that would have updated the threshold.

We model a cue whose meaning is uncertain. Let $p$ be the brain's prior probability that the cue signals danger. Missing a real threat carries a cost $C_{\mathrm{miss}}$ and reacting to a false alarm carries a cost $C_{\mathrm{fa}}$, with $C_{\mathrm{miss}} > C_{\mathrm{fa}}$.

**Definition 1.** The *alarm threshold* $p^*$ is the probability of danger above which reacting costs less in expectation than staying still.

**Theorem 1.** *The expected-cost-minimizing alarm threshold is*

$$p^* = \frac{C_{\mathrm{fa}}}{C_{\mathrm{miss}} + C_{\mathrm{fa}}}.$$

*Proof.* Staying still risks the threat and has expected cost $p\,C_{\mathrm{miss}}$. Reacting pays the false-alarm cost when the cue is safe, with expected cost $(1 - p)\,C_{\mathrm{fa}}$. Reacting is cheaper whenever $(1 - p)\,C_{\mathrm{fa}} < p\,C_{\mathrm{miss}}$, which rearranges to $p > C_{\mathrm{fa}} / (C_{\mathrm{miss}} + C_{\mathrm{fa}})$. $\square$

When missing a threat costs ninety-nine times as much as a false alarm, the optimal system fires whenever the chance of danger exceeds one percent. In a dangerous childhood, where a missed blow or a sudden blowup carries a steep cost, hypervigilance is sound calibration. The logic is intact. Only the room changes.

**Corollary 1.** *If the person avoids the situation whenever the alarm fires, moving to a safe room cannot update the prior.*

*Proof.* Suppose the environment shifts so the cue is now safe. If the person flees whenever the alarm rings, the observation is only that they fled and survived. That happens with probability one whether the cue was dangerous or safe, so the likelihood ratio of the observation is $1/1 = 1$. By Bayes' rule the posterior equals the prior, $p_{t+1} = p_t$. $\square$

Avoidance turns a safe room into a mirror of the old one. A person who leaves every party early never learns that staying was safe. A person who pushes partners away before they can leave never observes someone staying. The calibration locks itself in place by censoring its own test data.

**Corollary 2.** *Lowering the alarm requires uncensored safe trials rather than verbal argument.*

Telling a person that the room is safe updates what they can say out loud. Threat conditioning updates on prediction error, which is the gap between expecting harm and observing none. Staying through a cue while the alarm rings and seeing nothing bad follow delivers a likelihood ratio below one and pulls $p_t$ down. Each safe stay lowers the next alarm a little further.

The model covers learned threat responses: hypervigilance, phobias, relational withdrawal and triggered stress loops. It does not cover brain injury, genetic mood disorders or threats that are still present, where fleeing is still the right move. It would be false if people in safe environments reliably lowered their threat sensitivity through pure avoidance without exposure, or if raising the cost of a missed threat failed to lower detection thresholds in signal-detection experiments.

The alarm is loud because it was tuned to save you once and you have never stayed in the room long enough to retune it.
