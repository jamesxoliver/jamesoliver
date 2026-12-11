---
subject: biology
claim: Each step up a food chain loses roughly nine tenths of its energy to heat and metabolism, shrinking available biomass geometrically and capping ecosystems at four or five tiers.
---

# Why Apex Predators Are Rare

Walk across an African savanna and count what you see. You see miles of grass, thousands of grazers and only a handful of lions. Dive into the open ocean and the same ratio holds. Tons of plankton feed shoals of small fish, which feed fewer tuna, which feed a tiny number of sharks.

That pyramid is set by thermodynamics. Every time energy climbs one link in a food chain, most of it leaves as heat, movement and waste. A grazing animal eats grass, burns roughly nine tenths of those calories staying warm, walking, breathing and digesting. It locks only about one tenth into new tissue. Whatever eats the grazer pays the same tax again.

Write $E_0$ for the solar energy plants capture across a patch of land or sea. Write $\eta$ for the fraction passed from one tier to the next. At trophic level $n$, the energy left over shrinks geometrically:

$$E_n = E_0 \cdot \eta^n$$

With the biological average $\eta \approx 0.1$, each step up divides the available energy budget by ten. One hundred thousand units of plant energy support roughly ten thousand units of herbivores, one thousand units of small predators, one hundred units of larger predators and ten units of apex predators. By the fifth link, you are down to one ten-thousandth of the original harvest.

<figure id="trophic-pyramid">
  <canvas width="640" height="320" aria-label="Interactive trophic energy pyramid showing exponential energy loss across five levels"></canvas>
  <p>
    <label for="tp-eff">Transfer efficiency (<span id="tp-eff-val">10%</span>):</label>
    <input id="tp-eff" type="range" min="5" max="25" step="1" value="10">
  </p>
  <p>
    <label for="tp-base">Base plant energy (<span id="tp-base-val">100,000</span> units):</label>
    <input id="tp-base" type="range" min="20000" max="200000" step="10000" value="100000">
  </p>
  <figcaption>Each trophic step retains only the fraction $\eta$ of the energy below it. Lower the transfer efficiency or base productivity and the top tier vanishes first.</figcaption>
</figure>
<script src="why-apex-predators-are-rare.js"></script>

This explains why food chains almost never grow past four or five links. There is no biological rule forbidding a predator that hunts only tigers or great white sharks. There is just not enough energy left at tier six to sustain a breeding population across a habitat of finite size.

It also explains why top predators are always the first species to disappear when an ecosystem shrinks. Cut the base plant area in half and every tier above it loses half its energy budget, pushing the scarcest tier below the minimum needed to survive. A lion is a compressed summary of ten thousand acres of grass.
