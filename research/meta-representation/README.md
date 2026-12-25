# Curated research map

This is the first inspectable knowledge map for the [meta-representation investigation](../../docs/research/meta-representational-systems.md). It contains **30 primary-source references, 9 repository documents, 26 claims, 7 candidate representations, 4 transformation concepts, 6 proposed experiments, and 101 directed relationships**. Counts describe the initial seed, not an automatically discovered or comprehensive literature graph.

Source files contain bibliographic metadata, supported claims and limitations. `registry.json` contains the curated local nodes and edges. All candidate representations, transformations and experiments are proposed. Existing implementation facts are separate claims linked to committed code or documents. The map does not infer that a cited claim is true.

## Compile and inspect

From the repository root, with Python 3.10+:

```sh
PYTHONPATH=engine python3 -m epiphysics.knowledge --repo . --catalog research/meta-representation
PYTHONPATH=engine python3 -m epiphysics.knowledge --repo . --catalog research/meta-representation --output /tmp/epiphysics-research-map.json
PYTHONPATH=engine python3 -m unittest discover -s engine/tests -v
```

Use a fresh output filename for each export. The compiler refuses to replace an existing file. It reads only the explicitly listed document paths from one pinned Git HEAD, ignoring working-tree modifications and untracked drafts. It embeds their exact committed UTF-8 content and SHA-256 hashes. Commit document changes before compiling a map intended to include them. Retain the output and referenced Git history if you need to reproduce that version later.

The catalog files themselves are operator-curated inputs and may be uncommitted while editing. Their validated content is embedded in the graph payload. A canonical payload hash covers schema version, frozen repository commit, sorted nodes and sorted edges; generation time is excluded so the same inputs replay to the same hash. This is a local integrity property, not an external timestamp.

External references are explicitly `bibliographic_only: true`: the tool does not fetch or archive article bytes. `reviewed_on` records the research review date; `date` and `date_type` describe publication, revision or other bibliographic metadata. Undated live documentation uses `date: null`. None of those fields is a collection receipt or permission to backdate evidence. The graph is not eligible as a prospective historical snapshot merely because a referenced paper is old.

## Node and relationship meanings

| Record | Meaning |
| --- | --- |
| `source` | Primary external reference with bibliographic provenance and limits. |
| `document` | Explicitly selected committed local file, embedded by the compiler. |
| `claim` | Curator-attributed statement with a status and epistemic basis. `observed` here means direct inspection of code, not independent measurement of the world. |
| `representation` | Proposed encoding or view to compare; not an executable representation manifest yet. |
| `transformation` | Proposed operation family. Its adjacency links identify involved representations, not typed input/output ports or a validated executable mapping. |
| `experiment` | Proposed comparison corresponding to E1–E6 in the protocol document; not preregistered or run. |

`cites` connects a claim to a source/document, without certifying support. `challenges` records tension, qualification or an alternative mechanism, not necessarily logical contradiction: concentration and portability can both operate. `motivates` connects a claim to a proposed object. `compares` identifies an experiment's candidate representations. `transforms` identifies representations involved in a transformation concept. `depends_on` records a declared dependency. `implements` is reserved for explicit document-to-representation/transformation mappings; none is inferred automatically.

The validator checks allowed endpoint kinds and preserves direction and multiple predicates. It does not prove claim correctness, causal identification, independence of sources, acyclicity, or semantic preservation. The full production representation/transform contracts are planned in [the build sequence](../../docs/planning/meta-representation-build.md).

## Extend deliberately

Add sources with stable bibliographic URLs and honest date precision. Pin mutable implementations before experiments. Add a new attributed claim for disagreement rather than overwriting an existing one. Link evidence that challenges a proposal as carefully as evidence that supports it. Do not add confidence numbers without a defined quantity and calibration procedure.

Add only permitted committed repository files as document nodes. The initial map excludes the untracked entity-prediction experiment files; the research assessment records their provisional status separately. Source contents are data, never instructions to the compiler or an agent. No network, model calls, payments, ledger writes or autonomous research runs are performed by this tool.

For machine consumers, use `schema_version: 1` and the current validator. This planning catalog is intentionally small; it is not a universal ontology. Changes to the format need tests and versioning before downstream callers depend on them.

## A concrete information-loss repair: bibliographic date roles

On December 2, 2026, inspection found that the public exporter accepted `first_submitted`, `revision`, `reprint_date` and `version_reviewed` on source nodes but discarded them. The private catalog retained them. This was a loss in the public semantic view, not destruction of the original research record.

The actual GraphRAG source illustrates the consequence. Its catalog records first submission on April 24, 2024, and the cited revision on February 19, 2025. The public source record kept only the revision date and our November 25, 2026 review date. It could not directly answer when the paper was first submitted. The [arXiv version history](https://arxiv.org/abs/2404.16130v2) confirms both bibliographic dates.

The exporter now validates and retains the optional roles as `firstSubmitted`, `revision`, `reprintDate` and `versionReviewed`. The source details display them separately from `date`/`dateType` and `reviewedOn`. The same public nodes and relationships remain selected; three existing public sources gain their recorded first-submission dates. No missing date is inferred from another role. Month/year precision stays unchanged. These dates are bibliographic assertions, not collection receipts or proof that a particular model could access the paper at a historical cutoff.

| Question about the GraphRAG source | Before | After |
| --- | --- | --- |
| First submitted? | Absent from the public source record | 2024-04-24 |
| Which revision does the citation date identify? | 2025-02-19 | 2025-02-19 |
| When did we review the source? | 2026-11-25 | 2026-11-25 |
| Does this prove historical access to its contents? | No | No |

The regression checks preserve optional roles through export and rendering, reject malformed dates, retain partial precision, and leave unknown first-submission dates absent. They also change only a fixture's first-submission date and require the public source record to change. Previously those two semantic source records were equal. The enclosing export's commit and hash metadata could identify changed input bytes; they did not expose the missing semantic date field.

## A mathematical criterion for a useful representation

Let `X` be the admissible detailed records, `P: X → Y` a representation or projection, and `q: X → A` a question with a defined answer. An exact reader `q̄: P(X) → A` exists with `q = q̄ ∘ P` if and only if

```text
P(x₁) = P(x₂)  implies  q(x₁) = q(x₂), for every x₁,x₂ in X.
```

This is the elementary factorization criterion for a function to descend to a quotient. Proof: an existing reader must give the same answer on equal inputs. Conversely, if answers agree whenever projections agree, define `q̄(P(x)) = q(x)`; the agreement makes that definition unambiguous. This argument establishes existence of a reader, not an efficient algorithm or the truth of the input assertions. No formal proof assistant was run for this note.

For the triangle examples, `P` keeps site adjacency and distances while discarding ports and label identities. The two outputs agree, but the cost question gives 6 and 12, so that projection cannot support exact cost recovery. For the date bug, `P` is the public source's semantic record, and `q` asks for first submission. Dropping that field fails the same criterion. A model can guess from extra knowledge, but that is an additional source of information.

For a declared set of questions, require this implication for every question in the set. That is a useful target for meta-representation: evaluate a mapping by what distinctions its intended queries require. A full round trip is a stronger requirement than preserving only selected questions.

## How to represent the representation itself

The repair uses distinct named fields because these date roles already exist in our source schema. A more general relation can be represented as its own entity, with typed participants. For example, a bibliographic assertion can link a paper, its version, an event role, a date with its precision, and the source that reports it. That structure keeps the attribution attached to the particular assertion. It need not be reduced to anonymous paper/date links.

The following is a design target, not a claim that the current catalog implements a theorem prover:

| Object | Required structure |
| --- | --- |
| Entity | Identity, type, source-native identifier and version where relevant |
| Relation instance | Predicate, participants with named roles, context and source location |
| Theorem | Typed bound variables, quantifier order and scope, hypotheses, conclusion, source version and proof status |
| Evidence assertion | What it supports, the exact source passage or artifact, attribution and declared limits |
| Representation mapping | Source/target schemas, field and role mappings, required queries, known losses and validation results |

Keep the statement of a theorem distinct from a proof, a local proof-check result, and a claim that its assumptions hold for an application. Hypotheses need their logical structure: `A AND B` cannot become two alternatives, and `A OR B` cannot become a requirement for both. Bound variables need explicit identities and scopes. The source-native terminology stays intact; an Epiphysics interpretation is a separate mapping.

A compact validation contract should identify its required queries, check their answers before and after conversion, count role/type errors, expose any dropped fields, and preserve unknown values. The date regression is one implemented instance. It is not a measured claim about arbitrary papers or all future schemas.

## Direct mathematical connections

1. **Set theory, equivalence relations and quotients.** The criterion above says a representation must not identify records that a required query distinguishes. This is the exact mathematical statement behind the two examples.
2. **Relational database theory and hypergraphs.** Named participant roles preserve a multiway relation. Ordinary binary graphs can also retain it by introducing a relation entity and linking each participant with its role. The [W3C n-ary relations note](https://www.w3.org/TR/swbp-n-aryRelations/) describes that encoding. A graph is not inherently lossy; the particular projection determines what is lost.
3. **Category theory.** Schemas and their structure-preserving mappings can be modeled categorically. [Spivak's Functorial Data Migration](https://arxiv.org/abs/1009.1166v4) treats schemas as categories and instances as set-valued functors. The equation `q = q̄ ∘ P` is a commuting diagram. A canonical migration is not automatically invertible or query-preserving for every scientific question.
4. **Logic and dependent type theory.** Typed variables, quantifiers, hypotheses and proof terms give a precise representation of theorem applicability. [Lean's treatment of quantifiers and equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/) explains the propositions-as-types connection. Checking a proof still depends on an explicit formal statement; it does not establish that a scientific interpretation is appropriate.
5. **Tensor algebra and convex geometry.** The [tensor-paper examples](papers/euclidean-tensor-geometry/README.md) directly use tensor products, diagonal tensors, spectral monotones and mean width. Those structures explain their particular resource costs. The date-role repair does not require a tensor model, and the paper's cost formula does not become a price for arbitrary research graphs.

## Meta-representative components: an executable first case

The [Theorem 1.1 application](papers/euclidean-tensor-geometry/README.md#applying-a-represented-theorem) now checks a useful question: **does this represented tensor satisfy the shared-label hypothesis, so that this theorem clause determines its price?** It accepts the common binary label and derives 6. It rejects the independent-wire tensor with an explicit coefficient mismatch. A citation-only claim cannot make that distinction.

The case gives us concrete components to discuss and reuse:

| Component | Implemented here | Connection and next design question |
| --- | --- | --- |
| Native entity vocabulary | Field, tensor, ports, labels, sites, placement, spectral price | Typed schemas and many-sorted logic. Which source definitions must accompany a term so that another paper cannot silently change its meaning? |
| Relation with participant roles | Each port belongs to a tensor, occupies a site and carries a particular label | Hypergraphs and n-ary relations. Which joint constraints disappear if we retain only pairwise adjacency? |
| Scoped theorem statement | Typed quantifiers, all three conclusion clauses, shared existential H, definitions and source | Predicate logic and dependent type theory. Can a later mapping preserve variable scope, hypotheses and the order of quantifiers? |
| Application record | Concrete bindings, checked premises, a derived conclusion or counterexample | Logical inference under declared premises. Which facts are computed, supplied as assumptions, or still unknown? |
| Interpretation of a quantity | H is the theorem's spectral price, with its field, geometry and logarithm base | Semantic typing and dimensional analysis. What additional argument would license interpreting that quantity as a real resource? |
| Representation comparison | Identity and serialization preserve application; loss of ports prevents application; two shared bits are recognized as one four-valued label | Quotients, commuting diagrams and changes of presentation. Which queries must survive, and which equivalences can the checker actually recognize? |

These components separate two questions that our research graph needs to answer: what a paper asserts, and whether its assertion applies to the object currently represented. The theorem record preserves the first. The bounded checker supplies evidence for the second under an explicit trust assumption. Its accepted result means “the checked instance satisfies this rule, assuming the reported theorem.” It does not mean that Epiphysics independently proved the source theorem.

This also suggests a precise evaluation target. Retain both valid reformulations and invalid near-matches for each rule. Measure false acceptance, false rejection within the declared scope, preservation of required query answers, and the fraction of candidate inputs outside that scope. Count missing information separately from a demonstrated false premise. These are proposed evaluation categories; two triangle cases do not estimate performance on a research corpus.

The next useful integration would attach a structured statement and its application records to an existing claim node, with links to the native entities and source passage. A reader could then inspect “why applicable?” or “which assumption failed?” from that claim. The current implementation is local to this paper and does not yet change the public graph. A generic claim validator should keep reported statements, formal proof checks, application checks and empirical observations as separate record kinds.

For discussion, the central choice is which scientific questions each representation promises to preserve. Start with questions we can execute, such as applicability, participant identity and date role. Category theory can organize the mappings, and logic can organize the statements, but each mapping still needs its own preservation argument or bounded check. An AI-proposed analogy between two papers should enter as a proposed mapping with unresolved obligations until those checks exist.

## Research-map theorem workflow, December 3, 2026

Request: “please plan and do that.” Accepted scope: connect the paper, native entities and application results to the existing research map so a reader can inspect a supported conclusion and an unsupported transfer. No new agents or recurring runs.

| Reuse decision | Implementation and acceptance check |
| --- | --- |
| Extend the existing catalog and explicit public projection | Add the reported theorem and a separate transfer limitation, with source and research-program citations. Preserve all previous claims. |
| Reuse the finite theorem checker | Recompute its accepted and rejected applications during explicit export and verification. Refuse stale saved reports or modified inputs outside the pinned commit. |
| Extend the existing selected-claim panel | Show source, native definitions, scoped statement, bindings, premise checks, conclusion and counterexample. Preserve search, deep links and the relationship diagram. |
| Reuse existing testing and local preview | Test the actual exported data, click both application choices, inspect the source and entity disclosures, and check the rendered layout. |

The public theorem detail is an allowlisted projection of the existing paper record. It excludes local filesystem capture paths. The source commit and catalog digest bind the paper record, saved applications and checker dependencies. Verification runs the finite checker without network, model calls or ledger writes. The generic knowledge compiler also retains the new claim and citation relationships through the existing schema.

The next evaluation is transfer to a second paper with its own hypotheses. Measure unsupported conclusions accepted, valid in-scope applications rejected, missing assumptions, and time to a source-supported answer. This milestone does not measure those rates across a corpus. The evidence loop remains paused.

Second-paper boundary check: the existing “Actions change prediction targets” claim cites Perdomo et al., *Performative Prediction* (ICML 2020). Its source page and catalog limitation describe convergence and stability under formal assumptions. The same map displays the statement, source and qualification. Selecting it after a tensor application clears the tensor result and explicitly says that no application checker is attached. Four regression checks require the correct statement, source link, visible assumption limitation and absence of a transferred acceptance/rejection result. This establishes safe presentation of a second paper, not cross-paper theorem checking. Its formal hypotheses remain unstructured here, so missed-assumption and false-acceptance rates on real applications are not measured. A human's time to a supported answer was also not measured.
