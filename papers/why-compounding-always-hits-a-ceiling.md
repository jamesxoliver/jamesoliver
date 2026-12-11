---
subject: mathematics
claim: Unconstrained compounding assumes zero drag, while any size-dependent limit bends exponential growth into a ceiling and any volatility drags multiplicative growth below its arithmetic average.
---

# Why Compounding Always Hits a Ceiling

Put a single bacterium in a flask of broth where the colony doubles every twenty minutes. After ten hours there are a billion cells. If nothing stopped the doubling, in two days the mass of bacteria would exceed the mass of the Earth. That never happens. Every real growth curve starts out looking exponential and then flattens. The question is what mathematical change turns an endless curve into a ceiling and why bumpy compounding loses to steady compounding even before the ceiling arrives.

Two simple equations govern both effects. Pure compounding assumes a constant fractional growth rate $r$ with zero loss:

$$N_{t+1} = (1 + r)\,N_t = N_0\,(1 + r)^t.$$

In any finite world, crowding, heat, friction or resource depletion grows alongside the system itself. Let the fractional drag rise in proportion to size as $r\,N / K$, where $K$ is the carrying capacity at which drag matches growth.

**Definition 1.** *Logistic growth* is compounding whose net fractional growth rate falls linearly with size, reaching zero at carrying capacity $K$:

$$\frac{dN}{dt} = r\,N\left(1 - \frac{N}{K}\right).$$

**Theorem 1.** *For any starting size $0 < N_0 < K$, logistic growth rises exponentially while $N \ll K$, reaches its fastest absolute growth at $N = K/2$ and approaches $K$ without ever crossing it.*

*Proof.* When $N \ll K$, the factor $(1 - N/K)$ is close to one, so $dN/dt \approx r N$. Differentiating $r N (1 - N/K)$ with respect to $N$ gives $r(1 - 2N/K)$, which is zero at $N = K/2$, positive below and negative above. Solving the differential equation yields

$$N(t) = \frac{K}{1 + \left(\frac{K - N_0}{N_0}\right)e^{-rt}},$$

which tends monotonically to $K$ as $t \to \infty$. $\square$

Early in the curve, $N \ll K$ hides the ceiling, so anyone extrapolating from early data mistakes a logistic curve for an endless exponential. Bacteria in a flask, market adoption of a new technology and chip density running into thermal walls all trace the same S-shape.

Even far below the ceiling, multiplicative compounding carries a second trap when the growth rate fluctuates.

**Theorem 2 (Volatility drag).** *For any two positive growth factors $a$ and $b$, the arithmetic mean always exceeds the geometric mean unless $a = b$:*

$$\frac{a + b}{2} - \sqrt{ab} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0.$$

*Proof.* Expanding $(\sqrt{a} - \sqrt{b})^2 = a - 2\sqrt{ab} + b \ge 0$ and dividing by two gives the identity directly. $\square$

**Corollary 1.** *Symmetric swings around an average rate always drag down compounded outcomes.*

Gain fifty percent in one period and lose fifty percent in the next. The arithmetic average return is zero percent. The compounded multiplier is $1.5 \times 0.5 = 0.75$, a loss of twenty-five percent. For any symmetric swing $\pm x$, two steps multiply by $(1 + x)(1 - x) = 1 - x^2 < 1$. Bigger swings shrink the geometric growth rate even when the average return on paper never changes.

<figure id="comp-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Comparison of unconstrained exponential growth, logistic growth with ceiling K and volatile compounding"></canvas>
<p><label for="comp-r">Growth rate r</label> <input id="comp-r" type="range" min="5" max="35" step="1" value="18" style="vertical-align:middle"></p>
<p><label for="comp-k">Carrying ceiling K</label> <input id="comp-k" type="range" min="40" max="200" step="10" value="100" style="vertical-align:middle"></p>
<p><label for="comp-vol">Per-step swing ±x</label> <input id="comp-vol" type="range" min="0" max="60" step="5" value="30" style="vertical-align:middle"></p>
<p><output for="comp-r comp-k comp-vol" aria-live="off"></output></p>
<figcaption>Twenty-five steps from a starting value of 5. Dashed blue: unconstrained exponential growth. Solid green: logistic growth bending into the ceiling K. Orange: alternating swings of ±x around the same arithmetic rate r, dragged downward by the arithmetic-geometric gap.</figcaption>
</figure>
<script src="why-compounding-always-hits-a-ceiling.js"></script>

Logistic growth assumes a fixed ceiling $K$ and immediate feedback. Real systems with delayed feedback can overshoot $K$ and oscillate or crash. New technology can raise $K$ to a higher shelf before a new ceiling appears. Theorem 2 is an algebraic identity and holds for every multiplicative process, from portfolio returns to population genetics. It would be false if a volatile sequence of positive multipliers compounded faster than a steady sequence with the same arithmetic mean.

Exponentials live on paper. In a finite world every growth curve bends into a ceiling and every swing along the way taxes the compound rate.
