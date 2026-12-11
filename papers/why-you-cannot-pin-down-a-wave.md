---
subject: physics
claim: Heisenberg's uncertainty principle is not a flaw in our instruments but a basic property of waves, because squeezing a wave into a narrow spot in space forces it to contain a wide band of frequencies.
---

# Why You Cannot Pin Down a Wave

People often hear that Heisenberg's uncertainty principle happens because measuring an electron bumps into it and knocks it off course. That picture makes uncertainty sound like a clumsy microscope problem. If we just built a gentler sensor, we could measure a particle's exact position and exact momentum at the same time.

We cannot, even with an imaginary perfect sensor. The limit has nothing to do with clumsy instruments. It is a basic mathematical fact about waves.

Picture a pure sine wave rolling across a long rope. What is its wavelength? You can read it off to ten decimal places by measuring from crest to crest. Now ask a second question: *where* is the wave? Nowhere in particular. To have one exact wavelength, the wave has to repeat endlessly across the whole rope.

Now snap the rope once to send a single sharp pulse down the line. Where is the pulse? Right there, pinned down to a single inch. Now ask: what is its wavelength? It does not have one. By Fourier's theorem, the only way to cancel a wave everywhere except inside one tiny spike is to stack together sine waves of many different wavelengths so they reinforce inside the spike and cancel each other everywhere outside it.

The tighter you squeeze the wave in space ($\Delta x$), the wider the spread of wave numbers ($\Delta k$, where $k = 2\pi/\lambda$) you must mix together to build it. For any wave of any kind, whether sound, light, water or a quantum wavefunction, the product of the two widths has a hard floor:

$$\Delta x \cdot \Delta k \ge \frac{1}{2}.$$

In quantum mechanics, a particle's momentum is proportional to its wave number: $p = \hbar k$. Multiply both sides of the wave identity by $\hbar$ and Heisenberg's uncertainty principle drops straight into your lap:

$$\Delta x \cdot \Delta p \ge \frac{\hbar}{2}.$$

Musicians run into the same law in time and frequency. Play a pure note on a flute for two seconds and any listener can name the pitch cleanly, because the wave had time to complete hundreds of cycles. Now play a five-millisecond click. You know the exact instant the click happened, yet it has no definite pitch, because a five-millisecond burst has to be built from a smear of frequencies ($\Delta t \cdot \Delta f \ge \frac{1}{4\pi}$).

<figure id="uncert-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="A wave packet in space on the left and its Fourier frequency spectrum on the right showing their inverse width tradeoff"></canvas>
<p><label for="uncert-dx">Spatial width Δx</label> <input id="uncert-dx" type="range" min="15" max="100" step="1" value="45" style="vertical-align:middle"></p>
<p><output for="uncert-dx" aria-live="off"></output></p>
<figcaption>Left: a Gaussian wave packet in space with width Δx. Right: the exact Fourier spectrum of wave numbers needed to build it, with width Δk = 1/(2Δx). Squeeze the pulse narrower on the left and watch the required band of frequencies widen automatically on the right.</figcaption>
</figure>
<script src="why-you-cannot-pin-down-a-wave.js"></script>

Squeezing a wave does not hide its momentum behind a curtain. A localized pulse does not possess a single wavelength until it spreads out. That is why firing electrons through a narrower slit makes them fan out wider on the far screen. No future upgrade to our microscopes will ever beat $\hbar/2$.

You cannot pin down a wave's location and its wavelength at the same time for the same reason you cannot hear the pitch of a single clap.
