---
subject: music
claim: Consonance is overtone alignment rather than energy conservation and no fixed keyboard can tune every interval to pure ratios because powers of three never equal powers of two.
---

# Why Simple Ratios Sound Consonant

Play two piano keys next to each other and the sound grinds. Play two keys seven semitones apart, which is a fifth. The sound locks together cleanly. People sometimes say consonant notes reinforce each other's energy while dissonant notes waste it. That is false. Two waves at different frequencies neither create nor destroy energy over time. Their average powers simply add. The question is what actually makes simple frequency ratios sound smooth and why a piano has twelve keys in an octave.

The answer lives in the overtones of real instruments and the anatomy of the inner ear. A vibrating string or air column does not move at one frequency alone. Alongside its fundamental frequency $f_1$, it vibrates at integer multiples $2f_1, 3f_1, 4f_1$ and so on. When a second note sounds at frequency $f_2 = r\,f_1$, its overtones land at $n\,r\,f_1$.

**Definition 1.** Two notes at frequencies $f_1$ and $f_2 = r\,f_1$ share an *overtone coincidence* whenever $m\,f_1 = n\,f_2$ for positive integers $m$ and $n$.

**Theorem 1.** *When the frequency ratio $r = p/q$ is a fraction in lowest terms, every $q$-th overtone of the upper note coincides with the $p$-th overtone of the lower note.*

*Proof.* Multiplying $f_2 = (p/q)f_1$ by $q$ gives $q\,f_2 = p\,f_1$. Multiplying by any positive integer $k$ gives $(k q)f_2 = (k p)f_1$. $\square$

In an octave ($2/1$), every overtone of the upper note lands directly on an overtone of the lower note. In a fifth ($3/2$), every second overtone of the upper note locks onto every third of the lower. In a fourth ($4/3$), every third locks onto every fourth.

When two overtones sit close in frequency without matching, they fall inside the same critical bandwidth on the basilar membrane of the ear and beat rapidly against each other. Slow beats sound like a gentle shimmer. Rapid beats between about twenty and one hundred hertz sound rough and tense. Simple integer ratios lock many overtones together and push the remaining ones far apart, dropping roughness to sharp local minima.

That raises a second question: if pure integer ratios sound cleanest, why are modern pianos tuned slightly out of tune?

**Theorem 2.** *No positive number of pure fifths ($3/2$) can ever equal an integer number of octaves ($2$).*

*Proof.* Suppose $(3/2)^m = 2^n$ for positive integers $m$ and $n$. Multiplying both sides by $2^m$ gives $3^m = 2^{m+n}$. The left side is odd for every positive integer $m$ while the right side is even, which is impossible. $\square$

Twelve pure fifths come close to seven octaves: $(3/2)^{12} \approx 129.75$ against $2^7 = 128$, leaving a gap of about $1.36\%$, known as the Pythagorean comma. Twelve-tone equal temperament divides the octave into twelve equal steps of $2^{1/12}$, shaving two cents off every fifth so the circle closes and a musician can change keys freely.

<figure id="ratio-figure">
<canvas style="width:100%;aspect-ratio:1.9/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Overtone alignment and sensory roughness across frequency ratios from unison to octave"></canvas>
<p><label for="ratio-val">Frequency ratio</label> <input id="ratio-val" type="range" min="100" max="200" step="1" value="150" style="vertical-align:middle"></p>
<p><button type="button" id="ratio-play">Play interval (1s)</button></p>
<p><output for="ratio-val" aria-live="off"></output></p>
<figcaption>Top: the first six harmonics of two notes. Green bars mark aligned overtones and orange bars mark clashing overtones inside the ear's critical band. Bottom: the Plomp and Levelt sensory roughness curve across one octave, dipping at 5:4, 4:3, 3:2 and 2:1. Click anywhere on the curve to jump to a ratio.</figcaption>
</figure>
<script src="why-simple-ratios-sound-consonant.js"></script>

The mechanism depends on harmonic overtones. Instruments with stiff metal bars or bells, such as Indonesian gamelan, produce non-integer overtones, so their roughness minima shift away from $3/2$ and their scales shift with them. That confirms the model: consonance tracks overtone alignment rather than magic numbers. It would be false if instruments with stretched, non-integer spectra still reached minimum roughness at $3/2$ instead of at the ratios matching their own partials.

Harmony is not energy saved in the air. It is overtones landing on the same frequencies inside the ear.
