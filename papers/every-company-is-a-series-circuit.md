---
subject: economics
claim: Procurement, operations, presentation and distribution sit in series rather than in parallel, so a failure at any single stage caps or collapses total output regardless of how strong the other three are.
---

# Every Company Is a Series Circuit

<figure id="series-circuit">
  <canvas width="640" height="320" aria-label="Interactive four-valve series circuit showing procurement, operations, branding and sales multiplying into delivered output"></canvas>
  <p>
    <label for="sc-inputs">Procurement (inputs) (<span id="sc-inputs-val">0.85</span>):</label>
    <input id="sc-inputs" type="range" min="0" max="1" step="0.05" value="0.85">
  </p>
  <p>
    <label for="sc-ops">Operations (assembler) (<span id="sc-ops-val">0.85</span>):</label>
    <input id="sc-ops" type="range" min="0" max="1" step="0.05" value="0.85">
  </p>
  <p>
    <label for="sc-brand">Branding (presentation) (<span id="sc-brand-val">0.85</span>):</label>
    <input id="sc-brand" type="range" min="0" max="1" step="0.05" value="0.85">
  </p>
  <p>
    <label for="sc-dist">Sales (distribution) (<span id="sc-dist-val">0.85</span>):</label>
    <input id="sc-dist" type="range" min="0" max="1" step="0.05" value="0.85">
  </p>
  <figcaption>Drag any single valve toward zero while keeping the other three high. The additive average still looks healthy, while actual series output collapses and the single open switch identifies the failure mode.</figcaption>
</figure>
<script src="every-company-is-a-series-circuit.js"></script>

Picture a garden hose with four valves in a row. Every drop of water has to pass through the first valve, then the second, then the third, then the fourth to leave the nozzle. Shut any one valve and zero water reaches the end, regardless of how wide open the other three are.

Every product or company, whether built out of atoms or bits, runs through four sequential gates. Systems engineering calls them inputs, assembler, presentation and distribution. Business calls the exact same four departments procurement, operations, branding and sales. Budgets and status updates often treat those four departments as separate scores that add up. Physically they sit in series.

Holding three stages strong while dropping the fourth produces four familiar disasters that people usually treat as unrelated mysteries:

1. **Missing procurement (out of stock):** The factory works, buyers want the product and shelves are ready, yet key parts or raw ingredients fail to arrive. In software, the equivalent is relying on generic inputs anyone can copy, leaving no barrier once competitors show up.
2. **Missing operations (production hell):** Supply, brand and buyer demand all exist, like an automaker buried under preorders it cannot assemble on schedule or a viral app whose servers collapse under traffic. Orders turn into backlogs while quality breaks down.
3. **Weak branding or presentation (the ugly utility):** Supply, working operations and distribution are intact, like a bare classifieds board or a clunky legacy terminal. Customers tolerate it out of habit or lock-in until a rival matches the first three stages with a clean surface and takes the margin.
4. **Missing distribution (the hidden gem):** Strong inputs, tight operations and sharp presentation sit on an unvisited address or an empty shelf where buyers never encounter them.

Two simple equations govern any sequential chain depending on what flows through it. When the stages measure physical capacity $c_i$ (units a factory can assemble or trucks a dock can ship), throughput obeys Liebig's law of the minimum:

$$Y_{\text{cap}} = \min(c_1, c_2, c_3, c_4)$$

Widening a valve that is already wider than the tightest pinch adds zero flow. When the stages instead measure reliability, quality or the fraction of potential demand surviving each step $s_i \in [0, 1]$ (known in economics as Kremer's O-ring production model), the stages multiply with industry-specific exponents $\alpha_i > 0$:

$$Y = s_1^{\alpha_1} s_2^{\alpha_2} s_3^{\alpha_3} s_4^{\alpha_4}$$

Taking the derivative with respect to any single stage gives the exact payoff of improving it:

$$\frac{\partial Y}{\partial s_i} = \alpha_i \frac{Y}{s_i}$$

The stage strength $s_i$ sits in the denominator. When exponents are comparable, the return on effort is inversely proportional to how strong a stage already is. Lifting a weak stage from $0.10$ to $0.20$ doubles total output. Spending the same effort pushing a strong stage from $0.80$ to $0.90$ adds only $12.5\%$. That is why polishing three strong departments rarely rescues a stalled company.

The same structural law wears four different labels across disciplines. Physics calls it a series circuit. Ecology calls it Liebig's law of the minimum, where plant growth stops at whichever single nutrient runs out first. Manufacturing calls it the bottleneck. Economics calls it O-ring production.

Three boundaries mark where the simple equal-weight formula stops holding. First, the four exponents $\alpha_i$ differ sharply across categories. A lock-in marketplace or financial terminal carries a small exponent on presentation and large exponents on inputs and distribution, which is why an ugly interface can remain profitable for decades so long as usability stays above zero. A restaurant or consumer good carries a large exponent on presentation. Second, the series law applies only to sequential gates. Redundant suppliers or independent sales channels run in parallel, so their capacities add rather than multiply and remove single-point failure. Third, real firms compete against alternatives rather than against zero. A company rarely needs a valve to reach zero to lose its customers. Leaving one valve pinched is enough once a competitor opens it wider.

A product is an electrical loop in disguise. Keep all four switches closed and every gain compounds across the whole chain. Leave one open and the strength of the other three buys nothing.
