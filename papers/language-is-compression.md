---
subject: language
claim: Language cuts a world that looks continuous at human scale into discrete words, trading scope for precision and fixing a frame around what gets noticed.
---

# Language Is Compression

<figure id="spectrum-figure">
<canvas style="width:100%;aspect-ratio:3/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Continuous visible spectrum above discrete color word buckets"></canvas>
<p><label for="spectrum-n">Number of words</label> <input id="spectrum-n" type="range" min="2" max="24" step="1" value="6" style="vertical-align:middle"></p>
<p><output for="spectrum-n" aria-live="off"></output></p>
<figcaption>The visible spectrum as our eyes see it above the same range cut into discrete words. Fewer words widen the scope of each label and increase the error at every cut. More words buy precision by shrinking what each word covers.</figcaption>
</figure>
<script src="language-is-compression.js"></script>

At human scale light runs smoothly from violet to red with no line anywhere between them. Even though a beam arrives as discrete photons at microscopic resolution, every eye averages them into the same unbroken band of wavelengths. English cuts that apparent band back into red, orange, yellow, green, blue and violet, while other languages place the cuts elsewhere or use one word for green and blue. The question is why language puts boundaries where our senses see none and what those boundaries do to thought.

A thought cannot travel directly from one brain to another. It has to pass through sound in the air or marks on a page. Continuous signals smear under noise and cannot be copied cleanly. Discrete symbols survive the trip because a listener only has to tell one symbol from another. A word works by collapsing a wide range of things into one token. Digital audio runs the same loop: air is discrete molecules at microscopic scale, a microphone averages them into a smooth pressure wave and a converter chops that wave back into discrete numbers so it can survive storage and copying.

That collapse always throws detail away. Cutting a range of width $W$ into $N$ discrete words fixes both the scope of each word and the worst error at any boundary:

$$\text{scope} = \frac{W}{N} \qquad\qquad \text{precision} = \frac{N}{W} \qquad\qquad \text{max error} = \frac{W}{2N}$$

Scope and precision are exact reciprocals, while the worst boundary error is half the scope. Doubling the number of words halves the span each word covers and halves the worst error at a cut, while adding one bit to the $\log_2 N$ bits a choice of word can carry. The word tree covers oaks, pines, saplings and birches. Every word trades scope for precision. A broad word like work can mean digging a ditch, holding a job, painting a wall or force times distance, so it says little until context narrows it. A narrow word points to one thing and fits nowhere else. Adding modifiers or definitions buys precision back by shrinking what the word can stand for.

Once a mind has separate words for red and orange, it starts treating the cut as a feature of light instead of a feature of the word. The same mistake happens everywhere else. One person is a parent, a coworker, a neighbor and an animal at the same time. Each label is a valid slice taken inside its own comparison, the way one number gives different ratios against different denominators. Many arguments come from two people comparing the same thing against different references and mistaking the two answers for a contradiction.

A word also carries the point of view that named it. Calling light a wave points your eye toward interference. Calling it a particle points your eye toward single hits on a screen. One puppet casts different shadows depending on where you hold the lamp. Renaming moves the lamp so different parts of the same thing come into view.

Words work because they keep enough of the pattern for another mind to rebuild what you meant. They fail when we forget that the cuts belong to the word.
