---
subject: mathematics
claim: Any consistent rulebook strong enough to talk about its own statements can be forced into a diagonal contradiction, proving it can never decide every truth about itself.
---

# Why No Consistent Rulebook Can Prove Everything

At the start of the twentieth century, mathematicians tried to write down one complete rulebook for all of mathematics: a finite list of axioms and deduction rules that would never prove a falsehood and would eventually prove every true statement. In 1931 Kurt Gödel proved that project is impossible. Five years later Alan Turing proved the same barrier for computers: no program can inspect every other program and always tell you whether it finishes or loops forever. The question is why both limits are forced by logic itself rather than by a lack of cleverness.

The answer is a single trick called diagonalization. Whenever a list of rules or programs is rich enough to describe items on its own list, you can build a new item that inspects its own row and does the exact opposite. That rebel item cannot sit anywhere on the list without contradicting itself.

We state the argument first as Turing's halting proof and then read the same structure in Gödel's theorem.

**Definition 1.** A *halting decider* $H(P, x)$ is a program that takes the code of any program $P$ and any input $x$, always finishes in finite time and outputs `halt` if $P(x)$ stops and `loop` if $P(x)$ runs forever.

**Theorem 1 (Turing).** *No halting decider $H$ can exist.*

*Proof.* Suppose such a program $H$ existed. Build a new rebel program $D(P)$ that runs $H(P, P)$ on a program's own code and does the opposite. If $H(P, P)$ says `halt`, then $D(P)$ enters an infinite loop. If $H(P, P)$ says `loop`, then $D(P)$ immediately halts. Now feed $D$ its own code and ask what $D(D)$ does. If $D(D)$ halts, then $H(D, D)$ must output `halt`, which forces $D(D)$ to loop forever. If $D(D)$ loops forever, then $H(D, D)$ must output `loop`, which forces $D(D)$ to halt. Both cases are impossible, so no such $H$ exists. $\square$

**Theorem 2 (Gödel).** *Any consistent formal system $F$ strong enough to express basic arithmetic contains a true statement $G$ that $F$ cannot prove.*

The proof uses the same self-reference. Gödel showed how to encode formulas and proofs as integers, allowing arithmetic to talk about provability inside $F$. Using that encoding, he constructed a sentence $G$ that asserts: *"There is no proof of $G$ in $F$."* If $F$ could prove $G$, then $G$ would be false, so $F$ would prove a falsehood and be inconsistent. Therefore if $F$ is consistent, $F$ cannot prove $G$. Because $F$ cannot prove $G$, what $G$ says is true.

**Corollary 1.** *Adding the missing statement as a new axiom never finishes the rulebook.*

If you append $G$ to $F$ to make a stronger rulebook $F'$, the same construction builds a new unprovable true sentence $G'$ for $F'$. You can climb out of any single trap by stepping to a larger system, while the diagonal trap reappears at every higher rung.

<figure id="diag-figure">
<canvas style="width:100%;aspect-ratio:1.95/1;box-sizing:border-box;border:1px solid currentColor" aria-label="Interactive six by six diagonalization grid showing why a rebel row that flips every diagonal cell can never match any row in the table"></canvas>
<p><button type="button" id="diag-rand">Randomize table</button></p>
<p><output aria-live="off"></output></p>
<figcaption>A table of six programs tested on six inputs (H = halts, L = loops). Click any cell to flip it. The rebel program D along the bottom flips every highlighted diagonal cell (Pᵢ on its own code). No matter how you edit the table, D differs from every row Pᵢ in column i and can never appear in the list.</figcaption>
</figure>
<script src="why-no-consistent-rulebook-can-prove-everything.js"></script>

The theorems apply only to formal systems strong enough to express arithmetic (or universal computation). Smaller systems can be both consistent and complete: Euclidean geometry (as formalized by Tarski) and arithmetic with addition alone (Presburger arithmetic) are both decidable. The theorems also say nothing about black holes, quantum physics or everyday human opinion. They are strict results about self-referential formal languages. They would fail only if a consistent axiomatic system capable of multiplication and addition produced a valid proof of its own Gödel sentence.

The moment a rulebook grows rich enough to talk about itself, it can ask a question whose answer contradicts any verdict it tries to give.
