---
subject: psychology
claim: Decisions made in the middle of painful effort are biased by immediate discomfort, so reliable execution requires moving the stop-or-continue choice upstream before the cost arrives.
---

# Why Decisions Fail Mid-Effort

<figure id="upstream-dec">
  <canvas width="640" height="295" aria-label="Interactive effort curve showing mid-effort discomfort spike crossing the quit threshold"></canvas>
  <p>
    <label for="ud-noise">Mid-effort discomfort spike (<span id="ud-noise-val">65%</span>):</label>
    <input id="ud-noise" type="range" min="10" max="100" step="5" value="65">
  </p>
  <p>
    <label for="ud-mode">Decision rule (<span id="ud-mode-val">Live mid-effort voting</span>):</label>
    <input id="ud-mode" type="range" min="0" max="1" step="1" value="0">
  </p>
  <figcaption>Toggle between live mid-effort voting (0) and an upstream commitment (1). Live voting quits the instant transient discomfort crosses perceived value. Upstream commitment rides through the trough to the payoff.</figcaption>
</figure>
<script src="why-decisions-fail-mid-effort.js"></script>

Almost nobody quits a marathon before the starting gun. Almost nobody breaks a diet while writing the grocery list. People break commitments in the exact middle of the effort, when discomfort peaks and the reward still sits far away.

A brain evaluating whether to continue *during* the effort is running a corrupted sensor. Right at the middle of hard work, perceived pain spikes while distant payoffs feel abstract and heavily discounted. If the stop-or-continue switch stays live in real time, the brain keeps re-running the vote every thirty seconds until a temporary spike of fatigue wins one vote and terminates the whole run.

Moving the decision upstream changes the geometry of the choice. Decide the exit rule *before* you start, when your evaluation of long-term value is calm and undistorted. During execution, you stop debating whether you feel like continuing and only check whether an objective stop condition was hit.

Upstream commitment has one clear failure mode: if new information arrives mid-effort showing the goal itself was wrong or physically dangerous, blind pre-commitment turns into sunk-cost stubbornness. Good upstream rules pre-specify objective abort conditions rather than forbidding all exits.

Odysseus tying himself to the mast was an engineering fix, not a display of willpower. He knew his mid-effort brain would make a bad trade, so he moved the steering wheel upstream while he could still see straight.
