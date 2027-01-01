# Discrete Maths — Second IA Starter Sheet

**Paper:** Tue 5 Jan 2027, 9:00–10:30 AM — Discrete Mathematical Structures and Graph Theory (25MC251). Seated by 8:40 AM.
**Status:** This is the one Second IA subject with no material in your files yet, so this sheet covers the standard core topics for this subject (logic, relations/functions, counting, inclusion–exclusion, recurrences, graph theory). **Your exact module list is not verified** — send me the syllabus page / module list photo and I will cut this to exactly your modules and drop anything extra. Nothing here is a fabricated previous-year question; examples are practice I made.

How to use it: read one section, cover the worked answer, redo it on paper, then do the check at the end. If a check fails, that section is the one to grind first.

---

## 1. Logic — connectives, equivalence, implication

- `p → q` is false **only** when p is true and q is false. Every other row is true.
- Contrapositive of `p → q` is `¬q → ¬p` — always equivalent. Converse `q → p` and inverse `¬p → ¬q` are **not**.
- `p → q ≡ ¬p ∨ q`. This one identity solves most equivalence questions.
- De Morgan: `¬(p ∧ q) ≡ ¬p ∨ ¬q`, `¬(p ∨ q) ≡ ¬p ∧ ¬q`.
- Quantifier negation: `¬∀x P(x) ≡ ∃x ¬P(x)`; `¬∃x P(x) ≡ ∀x ¬P(x)`. Flip the quantifier, negate the inside.

**Worked:** Negate "∀x ∃y (x + y = 0)".
Flip each quantifier, negate the statement: `∃x ∀y (x + y ≠ 0)`.

**Rules of inference (name them in the answer):** Modus ponens — p, p→q ⊢ q. Modus tollens — ¬q, p→q ⊢ ¬p. Hypothetical syllogism — p→q, q→r ⊢ p→r. Disjunctive syllogism — p∨q, ¬p ⊢ q.

## 2. Relations — the property checklist

For a relation R on a set, test in this order:
- **Reflexive:** (a,a) ∈ R for every a.
- **Symmetric:** (a,b) ∈ R ⇒ (b,a) ∈ R.
- **Antisymmetric:** (a,b) and (b,a) both in R ⇒ a = b.
- **Transitive:** (a,b), (b,c) ∈ R ⇒ (a,c) ∈ R.

**Equivalence relation** = reflexive + symmetric + transitive. It splits the set into **equivalence classes** (a partition — disjoint, covering everything).
**Partial order (poset)** = reflexive + antisymmetric + transitive. Drawn as a **Hasse diagram**: smaller below, lines only for immediate covering, no loops, no transitive edges.

**Worked:** R on {1,2,3,4} where aRb iff a ≡ b (mod 2). Reflexive ✓ (a−a=0 even), symmetric ✓, transitive ✓ → equivalence relation. Classes: {1,3} and {2,4}.

**Zero-one matrix:** M[i][j] = 1 if (i,j) ∈ R. Reflexive ⇔ all diagonal 1s. Symmetric ⇔ M = Mᵀ. Composition R∘S corresponds to Boolean matrix product.

## 3. Functions

- **One-to-one (injective):** different inputs → different outputs. Prove: assume f(a)=f(b), derive a=b.
- **Onto (surjective):** every output value is hit. Prove: for arbitrary y, find x with f(x)=y.
- **Bijective:** both — only then does an inverse exist.
- Composition: (g∘f)(x) = g(f(x)) — f first, g second. Order matters; g∘f ≠ f∘g in general.

**Worked:** f(x) = 2x+1 on integers→integers. Injective: 2a+1=2b+1 ⇒ a=b ✓. Onto? y=0 needs x=−1/2, not an integer ✗. So injective, not surjective, no inverse on ℤ.

## 4. Counting — sum, product, permutations, combinations

- **Sum rule:** choose from disjoint cases → add. **Product rule:** sequence of choices → multiply.
- Permutations (order matters): P(n,r) = n!/(n−r)!.
- Combinations (order doesn't): C(n,r) = n!/(r!(n−r)!).
- Combinations **with repetition:** C(n+r−1, r). (Stars and bars.)
- Binomial theorem: (x+y)ⁿ = Σ C(n,k) xⁿ⁻ᵏ yᵏ.

**Worked:** 5 identical balls into 3 boxes, boxes may be empty: n=3 types, r=5 → C(3+5−1, 5) = C(7,5) = 21.

**Pigeonhole principle:** n+1 items into n boxes ⇒ some box has ≥2. Generalised: N items into k boxes ⇒ some box has ≥ ⌈N/k⌉.
**Worked:** 13 people ⇒ two share a birth month (13 into 12). Birthday-grouping questions are exactly this.

## 5. Inclusion–exclusion and derangements

|A ∪ B| = |A| + |B| − |A ∩ B|
|A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B|−|A∩C|−|B∩C| + |A∩B∩C|

Pattern: add singles, subtract pairs, add triples — alternating signs.

**Derangement** Dₙ = arrangements where nothing is in its right place:
Dₙ = n! · (1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n!)
D₁=0, D₂=1, D₃=2, D₄=9, D₅=44. Also Dₙ = (n−1)(Dₙ₋₁ + Dₙ₋₂).

**Worked:** In 1–100, how many divisible by 3 or 5? ⌊100/3⌋=33, ⌊100/5⌋=20, both = ⌊100/15⌋=6 → 33+20−6 = **47**.

## 6. Recurrence relations

Second-order linear homogeneous with constant coefficients: aₙ = p·aₙ₋₁ + q·aₙ₋₂.
Characteristic equation: r² − pr − q = 0.
- Two distinct roots r₁, r₂: aₙ = A·r₁ⁿ + B·r₂ⁿ.
- Repeated root r: aₙ = (A + Bn)·rⁿ.
Find A, B from the two initial conditions.

**Worked:** aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀=1, a₁=5. Characteristic r²−5r+6=0 ⇒ r=2,3. aₙ = A·2ⁿ + B·3ⁿ. a₀: A+B=1. a₁: 2A+3B=5 ⇒ B=3, A=−2. **aₙ = 3·3ⁿ − 2·2ⁿ.** Check a₂ = 27−8=19; recurrence: 5·5−6·1=19 ✓.

First-order: aₙ = p·aₙ₋₁ + f(n) — solve homogeneous part A·pⁿ, add a particular guess shaped like f(n).

## 7. Graph theory

- **Handshaking lemma:** Σ deg(v) = 2|E|. So the number of odd-degree vertices is always even.
- **Euler circuit** (uses every edge once, returns to start): connected (ignoring isolated vertices) and **every vertex even degree**.
- **Euler trail** (not returning): exactly **0 or 2** odd-degree vertices; trail starts/ends at the odd ones.
- **Hamilton cycle:** visits every **vertex** once and returns — no simple degree test; Dirac's theorem: min degree ≥ n/2 (n≥3) guarantees one.
- **Isomorphism:** same vertex count, edge count, and degree sequence are necessary but **not sufficient** — check structure (cycles, adjacency).
- **Planar:** Euler's formula V − E + F = 2 (connected planar graph). K₅ and K₃,₃ are the two non-planar building blocks (Kuratowski).
- **Tree:** connected + acyclic ⇔ n vertices, n−1 edges ⇔ exactly one path between any two vertices.
- **MST:** Kruskal — sort edges, add cheapest that forms no cycle. Prim — grow one tree, always add cheapest edge leaving it. Both give minimum total weight; ties can give different trees, same weight.
- **Dijkstra:** shortest paths from one source, non-negative weights; repeatedly settle the unsettled vertex with smallest tentative distance.
- **Huffman / prefix codes:** repeatedly merge the two smallest frequencies; weighted tree, no code is a prefix of another.

**Worked:** House-with-roof (square + triangle on top): bottom corners degree 2, top corners degree 3 each (wall + ceiling + roof edge), apex degree 2. Exactly two odd-degree vertices (the top corners) ⇒ an **Euler trail exists** — you can draw it without lifting the pen, but you must start at one top corner and end at the other; no Euler circuit, so you cannot return to the start.

---

## Checks — answer these on paper before looking below

1. Is `¬(p → q)` equivalent to `p ∧ ¬q`? Why?
2. Negate: "∃x ∀y (x·y = x)".
3. R on ℤ: aRb iff a ≤ b. Which of reflexive/symmetric/antisymmetric/transitive hold? What kind of relation is it?
4. f(x) = x² from ℝ→ℝ: injective? surjective? What changes if domain and codomain are both [0,∞)?
5. How many 4-digit PINs have all digits different? (Leading zero allowed.)
6. In 1–200, how many numbers are divisible by 4 or 6?
7. Solve aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀=1, a₁=6. (Careful — repeated root.)
8. A graph has degree sequence 3,3,2,2,2. How many edges? Can it have an Euler trail? An Euler circuit?
9. 25 students, 4 grades possible — prove at least 7 students share a grade.
10. Why does Kruskal reject an edge even if it is cheap? Name the data structure from your DSA lab that tests this.

### Answer key
1. Yes. p→q ≡ ¬p∨q, negate: p∧¬q (De Morgan).
2. ∀x ∃y (x·y ≠ x).
3. Reflexive ✓, symmetric ✗, antisymmetric ✓, transitive ✓ → partial order (poset), not equivalence.
4. Neither on ℝ→ℝ (f(2)=f(−2); −1 never hit). On [0,∞)→[0,∞): both — bijective, inverse √x.
5. P(10,4) = 10·9·8·7 = 5040.
6. ⌊200/4⌋=50, ⌊200/6⌋=33, both ⌊200/12⌋=16 → 50+33−16 = 67.
7. r²−4r+4=0 ⇒ r=2 repeated. aₙ=(A+Bn)2ⁿ. a₀=A=1; a₁=(1+B)·2=6 ⇒ B=2. aₙ=(1+2n)2ⁿ.
8. Sum=12 ⇒ 6 edges. Two odd-degree vertices ⇒ Euler trail yes (between the two degree-3 vertices), circuit no.
9. ⌈25/4⌉ = 7 by generalised pigeonhole.
10. It would form a cycle; tested with union–find / disjoint sets (or DFS cycle check).

---

## What I still need from you
The exact module list for 25MC251 (photo of syllabus page is enough). With that I will: cut topics outside your modules, expand the ones inside to 2/5/10-mark answer format, and add a mock. Until then, sections 2, 5, 6 and 7 are the highest-yield starting point — relations, inclusion–exclusion, recurrences and Euler/MST questions are the most mechanical marks in this subject.
