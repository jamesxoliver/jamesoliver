---
subject: music
claim: Instruments playing the same pitch share one fundamental frequency and differ in which integer overtones their physical boundaries allow to survive.
---

# Why Two Instruments Playing the Same Note Sound Different

<figure id="timbre-figure">
<canvas style="width:100%;aspect-ratio:1.9/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Harmonic overtone spectrum and resulting waveform for flute, clarinet, violin and brass"></canvas>
<p><label for="timbre-inst">Instrument</label> <select id="timbre-inst" style="vertical-align:middle"><option value="flute">Flute (fundamental heavy)</option><option value="clarinet" selected>Clarinet (odd harmonics only)</option><option value="violin">Violin (all harmonics, 1/n)</option><option value="brass">Brass (bright upper harmonics)</option></select></p>
<p><label for="timbre-bright">Overtone strength</label> <input id="timbre-bright" type="range" min="0" max="100" step="2" value="100" style="vertical-align:middle"></p>
<p><button type="button" id="timbre-play">Play tone (1s)</button></p>
<p><output for="timbre-inst timbre-bright" aria-live="off"></output></p>
<figcaption>Left: relative amplitudes of the first eight harmonics at 440 hertz (orange bars mark even harmonics, suppressed in a closed-open clarinet bore). Right: two cycles of the summed pressure wave. Drag overtone strength to zero to strip every instrument down to the same pure sine wave.</figcaption>
</figure>
<script src="why-two-instruments-sound-different.js"></script>

A flute, a clarinet and a violin all play the same A at 440 hertz. In all three cases the air pressure repeats 440 times every second, yet a listener tells them apart in a fraction of a second. If the pitch is the same and the volume is matched, what carries the difference through the air?

The difference is the shape of each single cycle, which is set by which integer overtones the instrument's physical boundaries allow to survive. By Fourier's theorem, any steady periodic sound of fundamental frequency $f_0$ can be written as a sum of sine waves at integer multiples of $f_0$:

$$p(t) = \sum_{n=1}^{\infty} A_n \sin(2\pi n f_0 t + \phi_n).$$

The fundamental $f_0$ sets the pitch. The relative weights $A_1, A_2, A_3$ and so on set the steady tone color, or timbre. Those weights are not arbitrary. They are filtered by the geometry of the resonator.

**Definition 1.** A *standing wave* in a resonator is a vibration whose nodes and antinodes satisfy the physical boundary conditions at both ends.

**Theorem 1.** *A tube open at both ends, or a string fixed at both ends, supports every integer harmonic $f_n = n\,c/(2L)$ for $n = 1, 2, 3, \dots$. A cylindrical tube closed at one end and open at the other supports only odd harmonics:*

$$f_n = \frac{(2k - 1)\,c}{4L}, \qquad n = 1, 3, 5, \dots$$

*Proof.* An open-open tube requires pressure nodes at both ends, so the tube length $L$ must hold an integer number of half-wavelengths: $L = n\lambda/2$, giving $f_n = c/\lambda = n\,c/(2L)$. A closed-open cylinder requires a pressure maximum at the closed mouthpiece and a pressure node at the open bell, so $L$ must hold an odd number of quarter-wavelengths: $L = (2k - 1)\lambda/4$, giving $f_n = (2k - 1)\,c/(4L)$. Even multiples place a node at the closed end and cannot sustain a standing wave. $\square$

**Corollary 1.** *Physical boundary conditions map directly to audible tone color.*

A clarinet behaves like a cylindrical pipe closed at the reed and open at the bell, so its low register suppresses even harmonics ($2f_0, 4f_0, 6f_0$). Summing only odd harmonics produces a square-like wave that the ear hears as woody and hollow. A bowed violin string is fixed at both ends and pulled in a stick-slip sawtooth motion, exciting every integer harmonic with weights falling near $1/n$ and giving a bright edge. A flute puts most of its energy into the fundamental and second harmonic, approaching a smooth sine wave.

**Corollary 2.** *The opening fraction of a second completes the fingerprint.*

Steady overtone weights are not the whole story. If you slice off the first fifty milliseconds of a recording, removing the bow scrape, the hammer strike or the reed burst, listeners struggle to distinguish instruments whose steady spectra look similar. The attack transient reveals how energy entered the resonator while the overtone spectrum reveals the resonator's shape.

The theorem covers harmonic resonators such as strings, wind pipes and the human vocal tract. Stiff bars, bells and drumheads vibrate in modes that are not integer multiples of one fundamental, which is why they sound metallic or unpitched. The claim would be false if a closed-open cylindrical pipe radiated strong even harmonics at low driving pressure, or if resynthesizing an instrument's measured harmonic spectrum and attack envelope failed to reproduce its tone color.

Strip away the overtones and a flute, a clarinet and a violin collapse into the same sine wave. What you hear as an instrument is the shape of its boundaries printed onto the air.
