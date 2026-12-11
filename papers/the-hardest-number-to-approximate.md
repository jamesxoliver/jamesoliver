---
subject: mathematics
claim: The golden ratio is the hardest irrational number to approximate with simple fractions, which is why plants use it to pack seeds without lining them up into wasted spokes.
---

# The Hardest Number to Approximate

<figure id="phi-figure">
<canvas style="width:100%;aspect-ratio:1.9/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Three hundred seeds placed at a chosen turn angle showing spokes at rational angles and uniform packing at the golden angle"></canvas>
<p><label for="phi-preset">Preset</label> <select id="phi-preset" style="vertical-align:middle"><option value="137.508" selected>Golden angle (137.508°)</option><option value="120">One third turn (120°)</option><option value="144">Two fifths turn (144°)</option><option value="135">Three eighths turn (135°)</option><option value="137.0">Near golden (137.0°)</option><option value="138.0">Near golden (138.0°)</option></select></p>
<p><label for="phi-angle">Turn angle</label> <input id="phi-angle" type="range" min="110" max="160" step="0.1" value="137.5" style="vertical-align:middle"></p>
<p><output for="phi-preset phi-angle" aria-live="off"></output></p>
<figcaption>Three hundred seeds placed at radius proportional to √n and angle n times the turn angle. Move the slider even half a degree off 137.5° and curved spokes open up. At exact simple fractions like 120° or 144°, the whole head collapses into straight lines.</figcaption>
</figure>
<script src="the-hardest-number-to-approximate.js"></script>

Look closely at the center of a sunflower head. Hundreds of seeds sit packed edge to edge with no radial gaps and no crowding at the rim. Each new seed grows at the center and gets pushed outward after a fixed turn angle from the seed before it. If the plant turned by a quarter of a circle ($90^\circ$), every fourth seed would land on the same ray and the head would form four thin spokes separated by empty wedges. The question is which single turn angle avoids spokes better than every other.

The answer is the golden angle, roughly $137.508^\circ$, which is a full turn divided by $\phi^2$ where $\phi = (1 + \sqrt{5})/2 \approx 1.618$. The reason has nothing to do with beauty or mysticism. It is a theorem about fractions: $\phi$ is the irrational number that stays farthest away from every simple fraction $p/q$.

Any positive real number $x$ can be written as a continued fraction by repeatedly taking its integer part and inverting the remainder:

$$x = a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{a_3 + \cdots}}}$$

Truncating this chain produces the best rational approximations $p/q$ to $x$. A large denominator $a_k$ means the remainder was tiny, so the fraction just before it was a close hit.

**Definition 1.** The *golden ratio* $\phi$ is the unique positive solution to $\phi = 1 + 1/\phi$, whose continued fraction has every denominator equal to one:

$$\phi = 1 + \cfrac{1}{1 + \cfrac{1}{1 + \cfrac{1}{1 + \cdots}}}.$$

**Theorem 1 (Hurwitz).** *For every irrational number $x$, there are infinitely many fractions $p/q$ satisfying*

$$\left|x - \frac{p}{q}\right| < \frac{1}{\sqrt{5}\,q^2}.$$

*No larger constant than $\sqrt{5}$ works for all irrationals. The number $\phi$ is the one that forces this worst-case bound.*

Because every integer $a_k$ in $\phi$'s continued fraction is as small as a positive integer can be, its remainders are always as large as possible. Stopping the chain at any step gives a ratio of consecutive Fibonacci numbers ($1/1, 2/1, 3/2, 5/3, 8/5, 13/8, \dots$), which converges more slowly than the continued fraction of any other irrational number.

**Corollary 1.** *Turning by the golden angle packs new growth more uniformly than any other fixed angle.*

Suppose a plant places seed $n$ at angle $n\theta$ and radius proportional to $\sqrt{n}$ so each seed gets equal area. Whenever $\theta / 360^\circ$ lies close to a simple fraction $p/q$, seeds separated by $q$ steps line up into $q$ curved or straight spokes, leaving gaps between them. Choosing $\theta = 360^\circ / \phi^2 \approx 137.508^\circ$ keeps $\theta/360^\circ$ as far as possible from every low-denominator fraction at once. As the head grows, the eye sees twin sets of spirals whose counts are consecutive Fibonacci numbers (such as 21 and 34, or 34 and 55), because those are the least-bad rational hits along the way.

The golden ratio does not govern everything spiral. Nautilus shells, hurricanes and spiral galaxies do not grow at $\phi$. The theorem explains phyllotaxis in sunflowers, pinecones and leaf arrangements because packing discrete elements around a center penalizes rational alignment. It would be false if another fixed turn angle produced tighter uniform packing across arbitrary seed counts than $360^\circ/\phi^2$, which direct computation refutes.

Sunflowers do not know geometry. They simply avoid lining up. The golden ratio is the number that refuses to line up with any fraction.
