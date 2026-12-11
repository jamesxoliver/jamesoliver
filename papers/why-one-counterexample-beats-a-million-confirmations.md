---
subject: epistemology
claim: Routine confirmations barely move belief because many competing stories predict them, while a single failed prediction cuts sharply against the hypothesis that made it.
---

# Why One Counterexample Beats a Million Confirmations

<figure id="falsify-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Posterior belief climbing slowly under routine confirmations versus dropping sharply on a single counterexample"></canvas>
<p><label for="fal-conf">Routine confirmations</label> <input id="fal-conf" type="range" min="0" max="40" step="1" value="15" style="vertical-align:middle"></p>
<p><label for="fal-miss">Failed risky predictions</label> <input id="fal-miss" type="range" min="0" max="3" step="1" value="1" style="vertical-align:middle"></p>
<p><output for="fal-conf fal-miss" aria-live="off"></output></p>
<figcaption>Starting from 50% belief. Each routine confirmation has a weak likelihood ratio (1.10) because competing explanations also predict it. Each failed risky prediction has a strong ratio (1/12). Watch how many easy confirmations it takes to climb, and how fast one sharp miss knocks the curve back down.</figcaption>
</figure>
<script src="why-one-counterexample-beats-a-million-confirmations.js"></script>

You can spend fifty years counting white swans across Europe and still never prove that every swan is white. The first sailor who spots one black swan in Australia settles the question in an afternoon. That asymmetry is strange when you stop to think about it. Nature makes it almost impossible to prove a broad rule by piling up examples, yet hands you a clean disproof on a single sighting.

In pure logic the reason is blunt. A universal claim says every case obeys the rule, so confirming it demands checking every case everywhere. A single exception breaks "every" on the spot.

Real life is messier than pure logic because measurements can be noisy and single sightings can be mistakes. Even there, the exact same asymmetry shows up inside Bayes' rule. When you observe a piece of evidence $E$, your odds in favor of a hypothesis $H$ update by one multiplier, the likelihood ratio:

$$\frac{P(H \mid E)}{P(\neg H \mid E)} = \frac{P(H)}{P(\neg H)} \cdot \frac{P(E \mid H)}{P(E \mid \neg H)}.$$

Look closely at that fraction on the right. The top asks how likely the evidence is if your idea is right. The bottom asks how likely the same evidence is if your idea is wrong.

Now see why most confirmations are weak. Suppose you think a new vitamin prevents colds. Your friend takes it and does not get sick this week. If the vitamin works, staying healthy this week is likely (say ninety percent). If the vitamin does nothing, staying healthy in any random week is also likely (say eighty-five percent). The ratio is $0.90 / 0.85 \approx 1.06$. You barely learned anything, because a boring world where the vitamin does nothing predicts almost the exact same observation.

Now flip it. Suppose a theory makes a sharp, risky prediction: "This medicine cures the infection in ninety-five percent of patients within three days." You give it to a patient and nothing happens. If the theory is right, that failure had only a five percent chance. If the medicine is useless, failure is routine (say eighty percent). The likelihood ratio is $0.05 / 0.80 = 1/16$. One clean miss cuts your odds by a factor of sixteen.

That is why Karl Popper told scientists to hunt for tests that could kill their own ideas instead of tests that flatter them. Collecting easy confirmations feels productive, like stacking bricks, while each brick adds almost zero information. One honest attempt to break the idea tells you more in an hour than a hundred friendly examples tell you in a year.

This does not mean a single messy observation should make you throw away a well-tested physical law. When a lab sees a neutrino appear to outrun light, the odds of a loose fiber-optic cable are much higher than the odds that relativity is broken. You check the cable first. What the asymmetry does mean is that evidence is only as strong as what it rules out. A prediction that cannot fail cannot teach you anything when it succeeds.

Knowledge grows less like stacking stones and more like carving marble. You find out what is true by chipping away what breaks.
