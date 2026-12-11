---
subject: economics
claim: Systemic risk in a financial network scales with how much flow passes through a node rather than how many assets sit on its balance sheet.
---

# Too Integrated to Fail

<figure id="flow-figure">
<canvas style="width:100%;aspect-ratio:2/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Interactive network comparing the failure of a large low-flow vault against a small high-flow clearing conduit"></canvas>
<p><label for="flow-mode">Failed node</label> <select id="flow-mode" style="vertical-align:middle"><option value="vault">Large quiet vault (high assets, low flow)</option><option value="conduit" selected>Small clearing conduit (low assets, high flow)</option></select></p>
<p><label for="flow-spare">Spare rerouting capacity</label> <input id="flow-spare" type="range" min="5" max="60" step="5" value="20" style="vertical-align:middle"></p>
<p><output for="flow-mode flow-spare" aria-live="off"></output></p>
<figcaption>Both networks hold the same total assets. Failing the large quiet vault (left) leaves neighboring nodes within capacity. Failing the small clearing conduit forces massive flow onto neighbors, overloading them and freezing the network unless spare capacity is high.</figcaption>
</figure>
<script src="too-integrated-to-fail.js"></script>

Regulators love to rank banks by total assets on a balance sheet. A bank holding a trillion dollars looks ten times more dangerous than a firm holding a hundred billion. Then a mid-sized clearinghouse, money-market fund or payment rail freezes on a Tuesday afternoon and half the financial system locks up before Wednesday morning.

The mistake is confusing stock with flow. A giant vault holding quiet long-term bonds can lose half its value and hurt its own shareholders without stopping anyone else from paying payroll. A much smaller firm sitting in the middle of daily settlements, moving trillions of dollars of liquidity between hundreds of counterparties, is a different animal altogether. When a high-flow conduit stops, the money it was moving does not vanish peacefully. It has to reroute through the remaining pipes immediately.

Picture a financial network as a directed graph where node $i$ carries a daily flow $F_i$ while every surviving neighbor $j$ has a finite amount of spare liquidity capacity $S_j$. When node $i$ fails, its flow splits across its neighbors. If the extra load pushed onto neighbor $j$ exceeds its spare capacity $S_j$, then neighbor $j$ freezes too, dumping both $F_i$ and $F_j$ onto the next ring of nodes.

$$\text{Cascade triggers when } \Delta F_j > S_j.$$

That single inequality explains why size alone misses the real danger. A huge institution with low daily turnover and few connections fails locally. A small clearing conduit with high turnover and dozens of dependent counterparties triggers a nonlinear overload the moment spare capacity in the rest of the network is thin.

The same network geometry governs power grids, shipping straits and cloud providers. When a single undersea cable, substation or cloud region carries thirty percent of regional traffic, its book value is tiny compared to the economy riding on top of it. Modern banking rules (like Basel III interconnectedness scores) try to measure this, yet every new generation of plumbing invents a fresh central bottleneck outside the old perimeter.

To find out what can break a system, stop asking who owns the biggest pile. Ask who sits on the narrowest bridge.
