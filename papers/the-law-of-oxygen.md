---
subject: engineering
claim: In any supply network structured as a tree, severing one upstream bottleneck cuts off all downstream units at once, while a distributed mesh survives single cuts.
---

# The Law of Oxygen

You do not need to shoot every soldier in an armored division to stop it from moving. Stop the fuel trains fifty miles behind the line and every tank becomes a cold iron pillbox by Thursday. In 1944 Allied bombers struggled for months to knock out German aircraft factories, which kept dispersing into caves and forests. The moment they shifted to synthetic fuel refineries, a tiny handful of choke points, the Luftwaffe ran out of aviation fuel and stayed on the ground.

That asymmetry is not just military lore. It is a basic theorem of directed graphs. Every complex capability sits at the leaves of a dependency tree. Power plants feed substations, which feed neighborhoods. Refineries feed rail hubs, which feed depots, which feed trucks.

When one upstream bottleneck supplies $N$ downstream units, attacking the leaves gives you one-to-one returns while cutting the upstream node gives you $N$-to-one leverage. Even better, in a chain of $k$ series dependencies where every link must work (fuel, spare parts, power, communications), the probability that the whole chain stays alive is the product of each link's survival probability:

$$R_{\text{series}} = \prod_{i=1}^{k} p_i.$$

The defender has to guard every single link in the chain. The attacker only needs to break one.

Now flip the topology from a centralized tree to a distributed mesh, where $k$ independent parallel paths can each carry the load. The system fails only if every single path fails at once:

$$R_{\text{parallel}} = 1 - \prod_{i=1}^{k} (1 - p_i).$$

Suddenly the math reverses. A centralized army or power grid is efficient in peacetime because sharing one giant refinery or one main trunk line saves money. That same tree shape makes it fragile under targeted disruption. A distributed insurgency or a decentralized microgrid wastes efficiency on duplication, yet survives almost any single strike because there is no single neck to squeeze.

<figure id="oxygen-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Interactive supply network comparing a centralized tree against a distributed mesh when nodes are clicked to knock them out"></canvas>
<p><label for="oxy-topo">Network shape</label> <select id="oxy-topo" style="vertical-align:middle"><option value="tree" selected>Centralized tree (shared bottlenecks)</option><option value="mesh">Distributed mesh (redundant paths)</option></select></p>
<p><button type="button" id="oxy-reset">Reset network</button></p>
<p><output for="oxy-topo" aria-live="off"></output></p>
<figcaption>Click any node (source, hub or frontline unit) to knock it out. In a centralized tree, knocking out one upstream hub starves half the frontline units in a single click. Switch to a distributed mesh and flow reroutes around single cuts.</figcaption>
</figure>
<script src="the-law-of-oxygen.js"></script>

Stockpiles, repair crews and backup generators buy time, which is why real systems soften the tree with buffers. Still, the underlying tradeoff never goes away. Centralization buys efficiency by creating choke points. Redundancy buys survival by paying for parallel paths.

If you want to protect a system, widen its bottlenecks. If you want to stop one, stop fighting its leaves and look for its oxygen.
