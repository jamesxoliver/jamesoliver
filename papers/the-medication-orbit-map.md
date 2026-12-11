---
subject: biology
claim: Flat prescription lists hide prescribing cascades where one drug's side effects trigger a second and third drug, while grouping pills into causal orbits makes clinician-guided deprescribing legible.
---

# The Medication Orbit Map

Hand a patient a standard discharge sheet from a hospital and you get an alphabetical list: amlodipine, furosemide, omeprazole, potassium chloride, prednisone. Every pill sits on its own equal line. To the patient (and often to a rushed doctor seeing the chart for the first time) it looks like five separate diseases requiring five separate treatments.

Often it is one disease and four echoes.

Geriatricians call this a prescribing cascade, a pattern documented by Paula Rochon and Jerry Gurwitz since the 1990s. A patient starts a common blood-pressure pill like amlodipine. A common side effect of amlodipine is swollen ankles. At the next visit, the swollen ankles get misread as fluid overload, so a loop diuretic like furosemide gets added. Furosemide flushes out potassium, so potassium chloride gets added to replace it. One primary condition has quietly spawned three pills while the alphabetical list erases the arrows connecting them.

You can see the structure immediately if you stop drawing a flat list and draw concentric orbits instead:

- **Ring 1 (Root):** Drugs treating the actual underlying condition.
- **Ring 2 (First echo):** Drugs prescribed to manage a side effect of a Ring 1 drug.
- **Ring 3 (Second echo):** Drugs prescribed to manage a side effect of a Ring 2 drug.

Putting pills into causal orbits changes the conversation in the exam room. First, it makes **clinician-guided deprescribing** obvious: if a doctor swaps or tapers the Ring 1 drug (for instance, switching away from amlodipine), the Ring 2 and Ring 3 pills may no longer be needed. Second, it highlights hidden **safety dependencies**: you must never drop a Ring 3 pill on your own while its Ring 2 parent is still active (stopping potassium while still taking a loop diuretic can cause a dangerous heart rhythm while stopping high-dose steroids abruptly can trigger adrenal crisis).

<figure id="orbit-figure">
<canvas style="width:100%;aspect-ratio:1.9/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Comparison of a flat alphabetical medication list versus a causal orbit map showing prescribing cascades"></canvas>
<p><label for="orbit-case">Cascade</label> <select id="orbit-case" style="vertical-align:middle"><option value="bp" selected>Blood pressure cascade (3 pills from 1 condition)</option><option value="pain">Pain reliever cascade (4 pills from 1 condition)</option></select></p>
<p><label for="orbit-view">Display</label> <select id="orbit-view" style="vertical-align:middle"><option value="orbit" selected>Causal orbit map (rings)</option><option value="flat">Standard flat alphabetical list</option></select></p>
<p><output for="orbit-case orbit-view" aria-live="off"></output></p>
<figcaption>Toggle between a standard flat list and a causal orbit map. The orbit map shows which drugs treat the root condition (blue) and which ones exist only to offset side effects of an inner ring (orange and purple). Always review any change with a prescribing clinician.</figcaption>
</figure>
<script src="the-medication-orbit-map.js"></script>

Medicine already knows prescribing cascades happen, especially in older adults taking five or more medications. The reason they keep slipping through is a user-interface bug: electronic health records sort drugs alphabetically rather than causally. When you cannot see which pills depend on which, you end up managing the shadow of yesterday's prescription.

A flat list makes every pill look independent. An orbit map shows which ones are planets and which ones are moons.
