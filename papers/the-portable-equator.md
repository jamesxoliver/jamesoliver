---
subject: biology
claim: Humans are equatorial primates whose naked bodies require 27 to 31 degrees Celsius and bright daytime light, so living at high latitudes or indoors depends on carrying an artificial equator around the body.
---

# The Portable Equator

Put a naked human outside in Minneapolis in January and frostbite begins in minutes while hypothermia follows within an hour. Put an Arctic fox in the same snow and it sleeps comfortably. Humans live from Singapore to Anchorage without fur or blubber. The question is how a hairless tropical primate spread across every continent and what breaks when we seal ourselves inside buildings.

Every mammal has a thermoneutral zone, the range of air temperatures where a resting body spends no extra energy to shiver or sweat. For a naked human that band is narrow and warm:

$$T_{\text{TNZ}} \in [27^\circ\text{C},\, 31^\circ\text{C}] \quad (81^\circ\text{F to } 88^\circ\text{F})$$

Outside that band, metabolic heating or cooling load grows with the gap $|T_{\text{amb}} - T_{\text{TNZ}}|$. The second baseline is light. Near the equator, daylight delivers roughly twelve hours of bright sun between $10{,}000$ and $100{,}000$ lux followed by twelve hours of darkness, anchoring cortisol in the morning and melatonin at night.

<figure id="equator-figure">
<canvas style="width:100%;aspect-ratio:2.0/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Ambient temperature and light compared against the human equatorial baseline"></canvas>
<p><label for="eq-lat">Latitude (winter solstice)</label> <input id="eq-lat" type="range" min="0" max="65" step="1" value="45" style="vertical-align:middle"></p>
<p><label><input id="eq-indoor" type="checkbox"> Inside an office</label></p>
<p><output for="eq-lat eq-indoor" aria-live="off"></output></p>
<figcaption>Winter solstice midday temperature and light by latitude compared against the naked human thermoneutral band (27 to 31 °C) and bright daylight. Moving indoors with clothing solves winter cold while cutting daytime light by roughly two orders of magnitude.</figcaption>
</figure>
<script src="the-portable-equator.js"></script>

Humans did not wait for genetic evolution to grow fur before leaving Africa. Regional traits such as lighter skin for vitamin D synthesis or altitude adaptations appeared over thousands of years, while the underlying body stayed tropical. Instead we used niche construction. Fire, pelts, wool, insulated houses and central heating all do one physical job: they trap a thin shell of equatorial air right next to the skin. A spacesuit on the Moon is the same invention taken to vacuum.

The catch is what happened when we moved inside to escape the cold. Standard indoor offices hold temperature close to comfort with clothing, while cutting daytime illumination from roughly $50{,}000$ lux outdoors down to $300$ lux indoors:

$$\frac{L_{\text{out}}}{L_{\text{in}}} \approx \frac{50{,}000\text{ lux}}{300\text{ lux}} \approx 170\times$$

At high latitudes in winter, short days and dim indoor rooms starve the circadian clock of its daytime signal, shifting melatonin timing and driving seasonal fatigue and mood drop. A spacesuit or a winter apartment keeps the body alive by rebuilding equatorial temperature. Rebuilding equatorial health requires matching the light cycle too.
