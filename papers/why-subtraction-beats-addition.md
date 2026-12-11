---
subject: psychology
claim: We adapt fast to new gains and slowly to ongoing friction, so removing one persistent irritant raises baseline well-being more than adding many pleasures.
---

# Why Subtraction Beats Addition

<figure id="subtract-figure">
<canvas style="width:100%;aspect-ratio:2.1/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Twelve-month well-being comparing repeated adaptable pleasures against removing one chronic friction"></canvas>
<p><label for="sub-friction">Chronic friction size</label> <input id="sub-friction" type="range" min="1" max="10" step="1" value="6" style="vertical-align:middle"></p>
<p><label for="sub-gains">New pleasures added per year</label> <input id="sub-gains" type="range" min="0" max="6" step="1" value="3" style="vertical-align:middle"></p>
<p><output for="sub-friction sub-gains" aria-live="off"></output></p>
<figcaption>Twelve months of daily well-being. Dashed: adding new pleasures while keeping a chronic friction creates brief spikes that decay back to the floor. Solid: removing the chronic friction lifts the baseline once and holds it there.</figcaption>
</figure>
<script src="why-subtraction-beats-addition.js"></script>

Buy a nicer car and the lift lasts a few weeks before the cabin feels like normal air. Add thirty minutes of stop-and-go traffic to your daily commute and it still grinds on you three years later. People chase happiness by adding things to their lives and wonder why their baseline barely moves. The question is why removing one persistent irritant does more for daily well-being than adding ten pleasures.

The answer is asymmetric adaptation. The nervous system treats a new gain as a fresh contrast and quickly resets its baseline around it. It treats an ongoing friction such as bad sleep, loud noise, chronic conflict or a brutal commute as an active signal that never finishes resolving. One fades toward zero while the other holds a floor below zero.

Let $u(t)$ be daily well-being measured relative to a neutral baseline. Suppose a newly added gain of size $g$ fades at a fast adaptation rate $\lambda_+$:

$$\Delta u_+(t) = g\,e^{-\lambda_+ t}.$$

Suppose a chronic friction of size $f$ fades at a slower rate $\lambda_- \ll \lambda_+$ and never adapts past a non-zero floor $\phi f$, with $0 < \phi \le 1$:

$$\Delta u_-(t) = -\bigl(\phi + (1 - \phi)e^{-\lambda_- t}\bigr)\,f.$$

**Definition 1.** The *long-run effect* of a change is its limit as time grows large, $\lim_{t \to \infty} \Delta u(t)$.

**Theorem 1.** *In the long run, removing one chronic friction with floor $\phi f > 0$ raises baseline well-being more than any finite number of adaptable gains.*

*Proof.* For any finite sum of adaptable gains $\sum_{i=1}^n g_i e^{-\lambda_+ (t - t_i)}$ added at finite times $t_i$, every term decays to zero as $t \to \infty$. Removing a chronic friction eliminates a persistent drag of $-\phi f$, raising the long-run baseline by $+\phi f > 0$. $\square$

**Corollary 1.** *Maintaining a steady lift by addition requires an endless stream of new gains, while subtraction pays once.*

To hold a steady average lift $L$ using gains that decay at rate $\lambda_+$, you must add new gains at an average rate $\lambda_+ L$ forever. That is the hedonic treadmill. Removing one persistent friction with floor $\phi f = L$ delivers the same lift every day afterward with zero further input.

**Corollary 2.** *External conditions matter most where deprivation acts as a chronic friction.*

Poverty, unsafe housing, chronic pain and social isolation are not missing luxuries. They are unadapted daily frictions with a high floor $\phi f$. Clearing them raises well-being steeply. Once basic needs are met, extra purchases mostly enter the fast-adapting channel, which is why well-being rises rapidly out of poverty and flattens into a logarithm at higher incomes.

Not every positive addition adapts away. Close relationships, absorbing work and physical health generate fresh variation every day rather than sitting still like a purchase, so they carry a positive floor of their own. The claim covers static gains against ongoing irritants. It would be false if people adapted just as quickly to chronic sleep loss, street noise or a daily commute as they do to a new purchase or a raise.

You do not need ten better things to feel better. You usually need one bad thing to stop happening every day.
