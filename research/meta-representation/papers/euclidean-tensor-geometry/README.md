---
title: "Euclidean tensor geometry and faithful research representations"
date: 2026-12-01
tts:
  enabled: false
feedback:
  enabled: false
---

# Euclidean tensor geometry and faithful research representations

Independent review of the original reading: see REVIEW.md (2026-12-01). The December 2 theorem application below has author checks and executable regression tests; it has no independent review.

OpenAI's *Euclidean geometry in the asymptotic spectrum of tensors* (November 24, 2026, 86 pages) connects rules for transforming tensors to Euclidean geometry. Its most useful lesson for Epiphysics is that the internal structure of a relation matters. Knowing which sites are connected does not determine what they share.

The paper assigns a mathematical price to tensors. A binary wire between two sites costs their distance. A single bit shared among the vertices of a triangle costs half its perimeter. Three independent binary wires along the triangle's edges cost its full perimeter. Figure 1, on page 2, makes this distinction explicit.

Epiphysics should preserve the paper's own objects, operations, assumptions and theorem dependencies before translating them into its research vocabulary. The accompanying `entities.json` records these objects and a structured statement of Theorem 1.1. The bounded adapters below execute the triangle examples and check one clause's applicability. The record has not been imported into the public research graph, and no theorem proof was checked locally.

## Source and reading scope

- Primary source: [OpenAI manuscript and source files](https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026).
- Local input: the `paper.pdf` downloaded on December 1, 2026. Its SHA-256 is `7800f8d812fefb03a080baf10662fa905cb932aaa3da94c8897eb8477fc385e5`.
- Full conversion: all 86 pages were extracted with Poppler, retaining page boundaries. Formula layout in that extraction is imperfect. Equations below were reconstructed from the relevant PDF pages; pages 2 and 25 were also inspected as rendered images.
- This guide covers the introduction, definitions, main theorem statements, shared-label law, placement rules and proof outline. It does not certify every step of the 86-page proof or rerun the Lean development.
- The paper's date is its declared publication date. The local file hash binds this reading to particular bytes; it is not an independent historical timestamp.

## What the mathematics describes

A tensor here is a multilinear object with a finite-dimensional vector-space factor at each party. For example, the binary wire is

\[
E_{ab}(2)=e_0\otimes e_0+e_1\otimes e_1.
\]

The two ends carry the same label. Contracting one end against another tensor can move that tensor's index to the other site. In this note's own words, not the paper's, a party is an index grouping and a site is where that grouping is placed. Neither word denotes a person or a company in the mathematical definition. [Sections 2.1 and 2.2, pages 7 and 8.]

The coefficient field \(k\) and the placement space \(K\) have different roles. The tensor entries belong to any field \(k\). Its indices are placed in a real Hilbert space \(K\). A finite field of coefficients does not make the geometry a finite field geometry.

The permitted transformations are local linear maps, one at each party. Write \(X\leq Y\) when these maps take \(Y\) to \(X\). This direction is important: \(Y\) supplies \(X\). A spectral point \(F\) respects that order and obeys

\[
F(X\otimes Y)=F(X)F(Y),\qquad
F(X\oplus Y)=F(X)+F(Y),\qquad
F(0)=0,\quad F(1)=1.
\]

The tensor product groups corresponding factors at each party. The direct sum places alternatives in separate local blocks. Ordinary addition is a third operation, with different rules. [Tensor product and direct sum: Section 2.1, page 7. Ordinary sum: pages 3 and 9, eq. 2.3.]

Taking a logarithm turns the product rule into an additive cost rule. On a finite set of sites \(S\) of positive diameter, the theorem constructs compatible prices of the form

\[
H(T;x)=W(S)\log_2 F_S(T).
\]

Here \(W(S)\) is the normalized mean width of the convex hull. Enlarging the set of available sites, while adding trivial factors at unused sites, leaves an existing tensor's price unchanged. [Theorem 1.1, page 2.]

## The shared-label result

Define

\[
\Delta_S(q)=\sum_{j=1}^{q}\bigotimes_{s\in S}e_j.
\]

Every site in \(S\) carries one common \(q\)-valued label. The manuscript's main formula is

\[
H(\Delta_S(q))=W(S)\log_2 q.
\]

Mean width averages the lengths of projections of the convex hull, with a normalization that gives a segment its own length. Equivalently, with \(g\) a standard Gaussian in a finite-dimensional span,

\[
W(S)=\sqrt{2\pi}\;\mathbb E\max_{s\in S}\langle g,s\rangle.
\]

Translation does not change this expectation. The normalization is essential: an unnormalized average projection length is a different quantity. [Gaussian formula: pages 1 and 28. Translation: page 1. Support-function form and normalization: Theorem 5.3 and Section 5.2, pages 25 to 27.]

| Configuration | Price for a binary label | Source |
| --- | --- | --- |
| One site | 0 for a nonzero local tensor | Section 2.2, page 8 |
| Two sites | Their Euclidean distance | Theorem 1.1, page 2 |
| One common bit at three sites | Half the triangle perimeter | Figure 1, page 2 |
| Three independent edge bits on the same triangle | Full triangle perimeter | Figure 1, page 2 |
| A common bit on a planar polygon | Half the convex hull perimeter | Section 5.2, page 27 |

The two triangle examples have different local tensor formats. The shared-bit tensor has one binary leg per site. Each site in the independent-edge construction receives two binary legs, which form a four-dimensional local factor when grouped. A faithful representation must keep those legs and their shared-label identities.

The mean-width formula applies to diagonal tensors sharing a label. It does not say that every tensor placed at the same sites has the same price. The paper establishes an existence result for compatible prices on general tensors; this does not by itself supply a practical algorithm to evaluate arbitrary tensors.

## Why the proof is difficult

Matrix rank across a cut supplies a simple spectral point. Averaging logarithms of cut ranks can recover geometric wire lengths, but the resulting function need not preserve direct-sum additivity. The paper gives two wires whose cut-rank pairs are \((2,1)\) and \((1,2)\). Their geometric-mean values are each \(\sqrt{2}\), while the direct sum has value 3 instead of \(2\sqrt{2}\). A plausible distance formula alone is insufficient. [Section 1.1, pages 2 and 3.]

Part I derives constraints on geometry from the tensor operations: a triangle inequality, interpolation, convexity, and nonpositive curvature. Once a whole Euclidean flat is available, the shared-label price is forced to equal mean width. Section 6 then constructs prices invariant under isometries of the placement space. [Pages 7 to 28.]

Parts II and III address existence of flats of every finite dimension. The proof assumes a largest flat dimension. That assumption excludes larger cubes, which supplies routing and network-compression constructions. Borrowed wires and a spectral bound on error permit substitution of approximate gates. A final diagonal argument constructs a computation whose error is exactly an identity tensor, contradicting a bound requiring its price to be strictly smaller. [Proof outline, pages 3 to 5; Sections 7 to 16, pages 29 to 84.]

The paper calls this step a diagonal argument (pages 5 and 77). The words "self-reference" and "self-improving research agent" are this note's own; the paper does not raise that comparison. This use of self-reference proves a mathematical existence statement by contradiction. It does not specify a general self-improving research agent. The approximation error is a tensor measured by a spectral price, rather than a probability of an incorrect answer.

## What formal verification currently covers

The maintainers' [formalization scope](https://github.com/openai/math/blob/main/lean/docs/379.md), inspected on December 1, 2026, reports constructions of prices in every finite Euclidean dimension and a mean-width result on convex Euclidean charts satisfying the stated CAT(0) and joint-convexity conditions. It explicitly leaves the paper's extension to infinite-dimensional real Hilbert spaces unformalized.

These are maintainers' statements about the formal development. No Lean build was run for this reading. A theorem, its formalized substatement, its hypotheses, and a successful local proof-check receipt must therefore remain distinct records.

The companion papers apply this machinery to arithmetic complexity and combinatorics. Those application claims need their own source and proof-scope records. They are not established for Epiphysics merely by cataloging this foundational paper.

## How Epiphysics should represent the paper's entities

Preserve a source-native representation first. In this paper that means tensors, vector spaces, indexed legs, sites, placements, local maps, spectral points, prices, and network contractions. The theorem statements are also representable entities, with hypotheses and dependencies. Label an Epiphysics interpretation as a separate claim about that representation.

| Native object | Data that must survive translation | Epiphysics role proposed here |
| --- | --- | --- |
| Tensor \(T\) | Field, ordered factors, dimensions and coefficient/support rule | A represented mathematical object |
| Party and site | Party identity, grouped legs, site assignment; these may differ | Typed boundaries and context |
| Common label | One identity used at all participating ports, its dimension and equality constraint | A multiway relation with explicit participants |
| Placement \(x\) | Which index goes where and the metric being used | A view of an unchanged coefficient array |
| Local restriction | Local maps, input/output formats and direction \(Y\to X\) | An admissible transformation with a preservation rule |
| Spectral point \(F\) | Normalization, direct-sum and product laws, monotonicity | A constrained measure, with its assumptions |
| Price \(H\) | Scale, logarithm base, placement and exceptional zero case | A typed quantity, separate from dollars or utility |
| Contraction network | Local tensors, ports, connected labels, boundary and evaluation rule | An executable composition when its factors are supplied |
| Theorem | Quantifiers, hypotheses, conclusion, source location and verification scope | A claim whose applicability can be checked |

A property graph can represent these objects by making relation instances and ports into nodes. A factor graph or hypergraph is another possible view. The requirement is to preserve multiway constraints and operations, rather than to select a graph package.

For Figure 1, a single relation instance binds the three ports to one label in the first tensor. Three separate wire relations bind three distinct labels in the second tensor. Collapsing both into three anonymous connected sites loses the distinction that determines their different prices.

## Applications to Epiphysics that need testing

The direct benefit is a concrete check for faithful representation: can we encode the paper's two triangle tensors, their operations and their price formulas without confusing them? This checks translation of known mathematics. It does not validate a new claim about the physical world.

A further research proposal is to compare representations under explicit transformation laws. If a representation merges entities, copies a variable, changes coordinates or substitutes a component, it should state what remains unchanged and which quantities can increase or decrease. This paper supplies examples of such laws with precise hypotheses. Epiphysics must establish the laws for each new domain.

For distributed computation, a tensor-network model could support resource lower-bound arguments if the workload, permitted operations and costs are encoded faithfully. Applying the same formulas to organizational control, monetary value, reputation or semantic similarity would require a new model and evidence. The paper supplies no identification of those quantities with spectral price.

An AI system can propose mappings and retrieve supporting passages. It should not convert the words “party,” “price,” “network,” or “self-reference” into agents, money, organizations, or recursive intelligence by name matching alone.

## First checks for the entity representation

The accompanying JSON records the definitions, theorems, typed operations, source locations and two Figure 1 examples. It does not modify the public research map or claim to satisfy the engine's runtime schema.

The first implementation checks should be:

1. Preserve the distinction between the shared label and the three independent labels, including the local factor dimensions.
2. Preserve restriction direction, and distinguish tensor product, direct sum and ordinary sum.
3. Recover the wire and triangle formulas with the paper's normalization and domain conditions.
4. Preserve price under common translation and under adding a copy of an already-shared label inside its convex hull. The latter uses the shared-label hypothesis.
5. Keep \(H(0)=-\infty\) distinct from the zero price of nonzero local tensors. Use a typed sentinel rather than invalid JSON `Infinity`.
6. Refuse to apply the diagonal mean-width formula to an arbitrary tensor or to treat a speculative cross-domain mapping as a theorem.

These checks were proposed during the reading. The bounded implementation below now executes the two triangle examples. It does not implement all six checks or evaluate arbitrary tensors.

## Executable triangle examples

Request: “Please make the two triangle examples executable in Epiphysics and show that our representation preserves their entities, relationships and different costs. Keep this bounded, no new agents and keep the loop stopped.”

Run from the repository root, with Python 3.10 or later and no extra dependencies:

```sh
PYTHONPATH=engine python3 -m epiphysics.tensor_triangles
PYTHONPATH=engine python3 -m unittest discover -s engine/tests -p test_tensor_triangles.py -v
```

The saved [triangle-demo.json](triangle-demo.json) contains both complete executable graphs, their coefficients, per-label costs and round-trip results. The evaluator is in `engine/epiphysics/tensor_triangles.py`; its tests are in `engine/tests/test_tensor_triangles.py`.

### What is represented

The adapter reads the existing catalog's label instances and ports. It constructs a tensor product of binary shared-label diagonals over the rational numbers. This is a chosen instance of the paper's any-field result. It does not interpret the catalog's prose or extract a model automatically from the PDF.

Each graph contains a coefficient-field entity, a tensor entity, three sites, label entities and individual ports. Typed relations say that the tensor is over the field, has each port, and that each port is placed at one site and carries one label. A port's slot preserves the order of indices within its site. Source references point to Figure 1 on PDF page 2.

The sites are A=(0,0), B=(3,0), C=(0,4). These coordinates instantiate the paper's arbitrary triangle; they are not observational data. The three side lengths are 3, 4 and 5.

| Computed property | One shared label | Three independent wire labels |
| --- | --- | --- |
| Label entities | 1 | 3 |
| Ports | 3 | 6 |
| Local dimensions at A, B, C | 2, 2, 2 | 4, 4, 4 |
| Coefficients examined | 8 | 64 |
| Nonzero coefficients | 2 | 8 |
| Derived price | 6 | 12 |

The first tensor is `e0 ⊗ e0 ⊗ e0 + e1 ⊗ e1 ⊗ e1`. Its only nonzero assignments are `000` and `111`.

For the second, call the three independent wire labels `i`, `j` and `k`, each taking values 0 or 1. The tensor is the sum over all eight choices of `e(i,k) ⊗ e(i,j) ⊗ e(j,k)`. Each site's basis has four possibilities because it holds two bits. For example, `i=0, j=0, k=1` gives A=(0,1), B=(0,0), C=(0,1), with coefficient 1. The three wire labels need not agree with one another.

### Why the costs differ

For the common binary label, Theorem 1.1 gives `H = W × log2(2)`. In the plane, this triangle's mean width is half its perimeter, so `H = (3+4+5)/2 = 6`.

For the independent wires, each wire's cost is its length. Logarithmic price is additive on tensor products, so the total is `H = 3+4+5 = 12`. These laws appear in Theorem 1.1 and Figure 1 on page 2, and the spectral-point definition on page 7. The code computes distances from coordinates and label participants; it never reads the catalog's expected `price` string.

### What was checked, and what that establishes

The eight tests cover all 72 coefficients against separately written equality conditions, the numerical costs, coordinate translation and rotation, scaling and an equilateral triangle. A numerical integration of directional projection widths independently checks the planar mean-width calculation. Renaming node identifiers and reversing record order preserve the tensor's coefficients and cost. Changing the catalog's expected answers to deliberately false values has no effect on evaluation.

The demo uses the engine's existing graph validator, canonical JSON serializer and identity-transform implementation. It compares every entity, relation and attribute before and after transformation and serialization, then recomputes coefficients and costs from the restored graph. Both representations are preserved exactly.

For a negative control, the engine's existing projection removes everything except the sites. This remains a valid generic graph, but the tensor evaluator refuses to assign it a price because the tensor, ports and labels are missing. A separate check projects label participation to unordered pairs of sites. Both examples become the same set `{AB, AC, BC}` despite their different costs. Thus this particular projection demonstrably loses information needed for evaluation. Missing label links, unsupported operations and conflicting local dimensions are also rejected.

This establishes that the bounded adapter preserves and evaluates these mathematical examples through existing engine graph operations. The reported theorem supplies the price laws; executing those laws does not prove the theorem, validate Epimechanics, or establish a result about organizations or money. No ledger ingestion, public-site change, agent, scheduled loop or empirical experiment is part of this demo.

## Applying a represented theorem

Implemented December 2, 2026. Run:

```sh
PYTHONPATH=engine python3 -m epiphysics.tensor_theorem
PYTHONPATH=engine python3 -m epiphysics.tensor_theorem --json
PYTHONPATH=engine python3 -m unittest discover -s engine/tests -p 'test_tensor_*.py' -v
```

The [theorem record](entities.json) now preserves Theorem 1.1 as a tree of typed binders, scoped references, conjunctions and equations. Its outer structure is `for every k,K, there exists H satisfying all three clauses`. This order matters: one compatible price assignment must satisfy the clauses together. Allowing a new price function for every tensor would weaken the statement.

All three clauses remain represented: shared-label price, realization by spectral points on finite positive-diameter site sets, and invariance under labeled distances with homogeneity under nonnegative scaling. Definitions retain index grouping, padding unused sites, compatibility when the site set grows, and mean-width normalization. Source-native entities include the coefficient field, Hilbert space, tensor, legs, sites, placement, diagonal tensor, wire, spectral point, price and mean width. The PDF hash and page 2 location remain attached to the statement.

Only the shared-label clause has an application checker. It binds the field to the rationals and the placement space to Euclidean R², checks the tensor's complete coefficients in its supplied grouped basis, and derives the label dimension. It then substitutes these bindings into `H(Δ_S(q)) = W(S) log2(q)`. The choice of H is symbolic and conditional on the reported existence theorem. There is no constructed oracle for pricing arbitrary tensors.

### A valid application and a rejected application

The saved [theorem-applications.json](theorem-applications.json) records bindings, assumption checks, source identity, conclusions and a rejection witness for the same two triangle graphs.

| Check | Shared binary label | Independent edge wires |
| --- | --- | --- |
| Grouped dimensions | 2, 2, 2 | 4, 4, 4 |
| Candidate diagonal | Δ_S(2) | Δ_S(4) |
| Required nonzero coefficients | 2 | 4 |
| Actual nonzero coefficients | 2 | 8 |
| Shared-label clause applicable in this basis? | Yes | No |
| Conclusion from this application | H = 6 × log2(2) = 6 | None |
| Separate product-of-wires calculation | Not needed | H = 3 + 4 + 5 = 12 |

For the rejection, the checker returns the wire assignment `i_AB=0, j_BC=1, k_CA=0`. The grouped basis indices are A=(0,0)=0, B=(0,1)=1, C=(1,0)=2. The independent-wire tensor has coefficient **1** there. A diagonal tensor requires a common basis index at every site, so its coefficient at (0,1,2) is **0**. This concrete mismatch blocks the application. Rejection means that this application rule does not justify a conclusion; it does not refute the theorem or claim to rule out every change of basis.

The checker also accepts two common binary labels, each shared at all three sites: grouping their bits produces Δ_S(4), with price 12. This regression matters because a label-count shortcut would reject a legitimate representation. It also shows why matching a numerical price alone cannot establish that two tensors have the same structure.

### Assurance and limits

The exact coefficient comparison uses the existing finite binary-label evaluator. Distances and mean width use floating-point arithmetic. The current scope is three distinct planar sites, at most six binary ports, and tensors built from the supported shared-label products over Q. These are implementation limits. The paper permits more fields, geometries and tensors. The checker does not search for local basis changes.

The symbolic validator checks bound references, quantifier structure and operator arities. A pinned digest binds the reviewed theorem, source metadata and native entity definitions to this particular application rule. Neither operation proves the theorem or replaces a full type checker. Altering the pinned statement requires reviewing and updating the rule deliberately.

The regression checks cover accepted and rejected applications, an equivalent factorization, changed geometry, false asserted answers, altered theorem assumptions and definitions, and loss of ports or labels. Existing engine identity conversion and JSON serialization preserve the application result. Projecting to sites alone leaves insufficient information and is rejected. The public research catalog and its generic claim schema remain unchanged; this is a local executable theorem representation ready for a separately scoped integration.
