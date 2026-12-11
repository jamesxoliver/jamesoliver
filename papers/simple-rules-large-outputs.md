---
subject: physics
claim: A short rule applied over and over can generate an arbitrarily large and unpredictable output, so an intricate surface never proves an intricate rule.
---

# Simple Rules, Large Outputs

<figure id="ca-figure">
<canvas style="width:100%;aspect-ratio:1.85/1;box-sizing:border-box;border:1px solid currentColor" aria-label="An eight-bit cellular automaton rule table and the pattern it generates over time"></canvas>
<p><label for="ca-rule">Rule</label> <select id="ca-rule" style="vertical-align:middle"><option value="30">Rule 30 (chaotic)</option><option value="90">Rule 90 (fractal)</option><option value="110">Rule 110 (universal)</option><option value="184">Rule 184 (traffic flow)</option></select></p>
<p><label for="ca-steps">Steps (t)</label> <input id="ca-steps" type="range" min="4" max="64" step="2" value="44" style="vertical-align:middle"></p>
<p><output for="ca-rule ca-steps" aria-live="off"></output></p>
<figcaption>Top: all eight bits of the update rule, mapping each three-cell neighborhood to one output cell. Bottom: the grid unfolding from a single dark cell. The rule never grows past eight bits while the output expands as the square of the steps.</figcaption>
</figure>
<script src="simple-rules-large-outputs.js"></script>

Look at the shell of a cone snail, the swirls behind a bridge pier or a row of cells updated by a handful of switches. The surface looks messy enough to demand a thick book of laws. Yet a rule eight bits long can paint a pattern that no human eye can distinguish from noise. The question is why simple rules produce outputs that look complicated and what separates the two.

The answer is the gap between the size of a rule and the size of what it generates. A rule has a fixed description length $K$. An output grows as the rule runs step after step. People call a system complex when they mistake the size of the trajectory for the size of the generator.

Consider a one-dimensional line of cells, each either zero or one. At every step each cell updates based only on itself and its two immediate neighbors. There are $2^3 = 8$ possible three-cell neighborhoods, so an entire update rule is specified by eight bits.

**Definition 1.** The *rule length* $K$ is the number of bits needed to specify the update rule. The *output size* after $t$ steps is the number of cells generated, growing as $t^2$ from a single active cell.

**Theorem 1.** *A rule of fixed length $K$ can generate an output whose raw size grows without bound in $t$, so the ratio of raw output size to rule length diverges as $t$ grows.*

*Proof.* Starting from one active cell, the active region widens by two cells on each step, covering $(t + 1)^2$ cells after $t$ steps. Recording the grid cell by cell takes $O(t^2)$ bits while the rule itself remains $K = 8$ bits for every $t$. $\square$

**Corollary 1.** *Describing the surface bloats with the output while finding the generator keeps the description constant.*

If you try to fit the pattern by memorizing rows or listing surface correlations, the table grows with every step you add. If you discover the eight-bit rule, one byte predicts row ten and row ten thousand alike.

**Corollary 2.** *A short rule does not guarantee a shortcut to its future.*

Some eight-bit rules, such as Rule 90 (addition modulo two), admit algebraic shortcuts that jump straight to row $t$. Others, such as Rule 30 or Rule 110, show computational irreducibility: even with the full rule in hand, the fastest known way to find row $t$ is to run the rule step by step. Hard to predict is a statement about computation time, never a proof that the underlying rule is complicated.

The theorem does not say that every messy signal hides a short rule. A genuinely random string of $N$ bits has no generator shorter than about $N$ bits. What the theorem shows is the converse: an intricate surface never proves an intricate law. It would be false if fixed-length rules could only generate periodic or easily predictable patterns, which Rule 30 refutes by direct computation.

The pattern looks thick because it ran for a long time, while the rule that made it fits inside a single byte.
