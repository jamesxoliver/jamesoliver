# jamesoliver.xyz — North Star & Editorial Standard

> *"If the proof is correct, then no other recognition is needed."* — Grigori Perelman  
> *"A society grows rich when men plant trees whose shade they know they will never sit in."* — Greek proverb

## 1. The North Star
The goal of this site is **alignment with reality** — ergo, **"the proof is correct."**

- No credentials, no branding, no bio fluff, no status games, no journal prestige, no filler.
- Either a mechanism holds up when you test it against reality, or it gets cut. If it holds up, it needs no other recognition.
- Every piece should be both **accessible** (a sharp high-schooler gets it in 60 seconds) and **rigorous** (a specialist reads it and nods "yes, that is exact").
- Plain, minimal, durable HTML meant to still work and still be true thirty years from now.

## 2. The Unifying Spine
Things treated as separate fields — physics, mathematics, engineering, biology, economics, psychology, epistemology, language, music — are local applications of the same few global mechanisms:

1. **Counting & Geometry** — scale, combinatorics, averaging, dimension, and denominators.
2. **Recursion** — compounding, thresholds, geometric decay, and multiplicative asymmetry.
3. **Persistence** — rate balance (removal vs. arrival), energy gaps, activation barriers, and topological integers.
4. **Coupling & Lag** — feedback loops, delay vs. prediction lead, bottlenecks, and shared shocks.
5. **Compression & Tradeoffs** — finite resolution, boundaries as gradients, scope vs. precision, and conjugate limits.

## 3. The Discovery Method: Contrast & Count
1. **Pin the two opposite extremes** (e.g., atmosphere vs. balloon; wind vs. coal; money ledger vs. campfire; cheetah vs. human) to strip out middle noise and expose the governing axis.
2. **Ask three questions:** What appears at the top and rarely at the bottom (candidate drivers)? Bottom only (candidate traps)? Both ends (cross it off)? Keep only causes observable *before* the outcome.
3. **Walk back across the whole population by counting**, starting from the base rate with explicit `n`.
4. **Add one condition at a time** and inspect three buckets: *in the bucket*, *everyone else*, and *failed just this step* (catches rare-but-lethal veto cliffs).
5. **Check subgroups** (Simpson's paradox guard), **test on fresh/out-of-sample data**, **stop at a minimum bucket size**, and **inspect the exceptions** to find the next mechanism.

## 4. Page Structure & Gold Standards
Every published paper in `papers/<slug>.md` follows one layout:

1. YAML frontmatter with `subject:` and a single-sentence plain-English `claim:` (no LaTeX in `claim:`).
2. `# Title` (H1 — `build.py` automatically renders `claim:` right beneath it).
3. **Interactive `<figure>` visual + `<script src="<slug>.js">` immediately under `# Title`** — the reader should feel the mechanism before reading a word of math. Visuals must simulate a real equation or physical relationship (no made-up slider weights).
4. **Clear substance** in natural Feynman prose — concrete opening, real mechanism, equation only when it earns its keep.
5. **Explicit assumptions & where it breaks** — separate the math that cannot fail from the empirical assumption about the world, and state the exact boundary or condition that would falsify it.

Gold-standard references in this repo:
- `papers/entropy-is-a-count.md`
- `papers/ideal-gas-law.md`
- `papers/language-is-compression.md`
- `papers/every-boundary-is-a-gradient.md`

## 5. Strict House Style (Papers)
- Zero `##` section headings inside paper prose.
- Zero semicolons (`;`), zero em/en/double dashes (`—`, `–`, `--`).
- Zero `, and` (Oxford commas / comma-before-and).
- Zero `"not X but Y"` phrasing, zero intensifiers (`very`, `extremely`, `completely`, `at all`, `literally`, `truly`), zero AI-isms.
- Inside `<figure>`, place at most one `<label>` + `<input>` control per `<p>` line so mobile layouts never wrap awkwardly.
- Never publish filler or obvious textbook summaries — keep the bar high and cut ruthlessly.
