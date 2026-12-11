---
subject: biology
claim: Cutting a fixed mass of food into smaller particles multiplies its surface area as 3/r, accelerating enzymatic digestion and nutrient delivery past the rates human chewing evolved to produce.
---

# The Particle Size Principle

<figure id="particle-figure">
<canvas style="width:100%;aspect-ratio:2.2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="One fixed mass of food divided into smaller particles while exposed surface area multiplies"></canvas>
<p><label for="particle-n">Divisions per side</label> <input id="particle-n" type="range" min="1" max="16" step="1" value="1" style="vertical-align:middle"></p>
<p><output for="particle-n" aria-live="off"></output></p>
<figcaption>One fixed mass of food divided along each axis into smaller pieces. Total mass stays constant at 1× while total exposed surface area grows in direct proportion to the number of divisions.</figcaption>
</figure>
<script src="particle-size-principle.js"></script>

A sugar cube and the same weight of powdered sugar contain the same molecules. Drop both into water and the powder vanishes while the cube sits on the bottom. Digestion follows the same rule. Digestive enzymes can only break bonds on surfaces they can touch, while molecules locked inside an intact particle wait their turn. The question is what happens to metabolism when industrial milling shrinks food particles far below what teeth can produce.

The geometry is simple. For a sphere of radius $r$, surface area is $4\pi r^2$ and volume is $\tfrac{4}{3}\pi r^3$, so the ratio of surface area to volume is

$$\frac{A}{V} = \frac{3}{r}$$

For a cube of side $L$ the ratio is $6/L$, with the same inverse scaling. Divide each dimension by $n$ at constant mass and you multiply the exposed surface by $n$. Grind a whole almond or grain down to fine flour and you multiply the enzyme contact area by roughly a hundred.

For most of human history, teeth set the floor on particle size. Even thorough chewing rarely breaks fibrous plant tissue below roughly one millimeter, or 1,000 microns. Stone grinding pushed that floor down into the hundreds of microns. Steel roller mills reached tens of microns while modern industrial processing routinely produces particles below 50 microns.

Human hormone and gut timing evolved inside the chewed range. First-phase insulin release clears glucose arriving steadily over fifteen to thirty minutes, while intestinal transporters absorb at a finite rate. When milling strips away intact cell walls and multiplies exposed surface area by one or two orders of magnitude, digestible starch and sugar hit the gut wall far faster than whole food allows.

Controlled feeding studies show the effect directly. Whole apples, applesauce and apple juice carry the same sugar yet produce progressively sharper blood glucose spikes as structure disappears. Steel-cut oats, rolled oats and instant oats follow the same ladder while whole almonds release far less accessible lipid during digestion than finely ground almond flour. In a matched-nutrient ward trial, people given ultra-processed foods took in roughly 48 kilocalories per minute against 31 on whole foods (37 grams per minute against 30) and consumed about 500 extra calories a day, because pre-milled food requires less chewing and delivers energy faster.

Viscosity and intact fiber can still slow absorption, so particle size is one lever among several. Even so, the geometric rule holds across every digestible solid. Keeping total calories fixed while shrinking $r$ changes the speed at which the body has to handle them.
