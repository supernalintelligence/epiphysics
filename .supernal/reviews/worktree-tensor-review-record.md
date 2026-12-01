---
task: TASK-stellar-raccoon-ridge
branch: worktree-tensor-review-record
reviewed_patch_id: efa96c902f137d4c9c29ebcc5129622910e9534f
reviewer_model: opus
reviewer_agent_id: a3d7bd5343bae9688
reviewer_output_sha256: 42a4352f299301af1c72545db05d7a06d97f7e8a22f982661d503b2c073610ef
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 0, low: 12 }
resolved: { fixed: 8, skipped: 4 }
skip_class: ""
skip_reason: ""
size: { files: 3, lines: 103 }
---
## Conclusion
Ready to land: yes
A fresh reviewer reviewed the reading note against the PDF and then the fix commits; the range ending at 749757a passed.

## Checks run, and what each covered
The reviewer confirmed the PDF hash (also against a copy fetched from GitHub), checked every theorem, definition, equation and page citation, entities.json (valid JSON, unique ids, resolving references), and the REVIEW.md text. The author session checked pages 9, 30 and 84 with pdftotext and validated entities.json.

## Not verified
Proofs of Sections 3 to 4 and 7 to 16, peer review of the paper, a local Lean build, the earlier session's rendered-image checks.

## Findings
- [low] [fixed] Ordinary addition cited to page 7; it is on pages 3 and 9.
- [low] [fixed] Gaussian formula location (pages 1 and 28).
- [low] [fixed] Incomplete page lists for Theorems 1.1 and 1.2 (pages 30, 84).
- [low] [fixed] Party as index grouping marked as the note's own shorthand; the vector space belongs to the tensor at each party.
- [low] [fixed] The spectral flat condition about binary wires added.
- [low] [fixed] Self-reference and self-improving research agent marked as the note's own words.
- [low] [fixed] REVIEW.md said a second check without naming who ran it.
- [low] [fixed] The note had no review record.
- [low] [skipped] The most useful lesson sentence is the note's opinion. reason: marked as the note's own reading.
- [low] [skipped] Local dimension 4 per site is the note's own derivation. reason: already marked as derived.
- [low] [skipped] Rendered image check cannot be verified. reason: stated in REVIEW.md.
- [low] [skipped] REVIEW.md has no frontmatter. reason: it sits in research, not docs.

## Reviewer report
Review of the Euclidean tensor geometry reading note (`README.md` and `entities.json`, commit ba28a14), checked against `/Users/ianderrington/Downloads/paper.pdf`.

To the owner's question: the earlier session did read the PDF and write a note, but it landed the note with no review. Its review record says "verdict: skipped" and "Not verified: Everything". This is the first independent review.

Findings:
- [low] The note says "Ordinary addition is a third operation, with different rules" and cites Section 2.1, page 7. Ordinary sums are on page 3 and in the "Ordinary sums" paragraph on page 9 (eq. 2.3). Page 7 only defines the tensor product and the direct sum.
- [low] The Gaussian formula `W(S)=sqrt(2π) E max_{s∈S}<g,s>` is cited to "Theorem 5.3 and Section 5.2, pages 25 to 27". That exact form is on page 1 and again on page 28. Page 25 gives the support-function form `sqrt(2π) E s_K(G)`. The two are equivalent, so the content is correct and only the location is off.
- [low] `entities.json` has some incomplete page lists:
  - `egt:theorem_1_2` lists pages 3, 29, 78–83. Lemma 7.1 (field transfer, page 30) is missing, and so is page 84, where the proof of Theorem 1.2 ends.
  - `egt:theorem_1_1` lists only page 2. Its completion proof is on page 84.
  - README line 96 says Sections 7–16 run to page 83. Section 16 runs to page 84.
  - The file's `json_structure_check` says page ranges "passed", but these gaps were not caught.
- [low] "A party is an index grouping" (README line 34) and "finite index-grouping set J" (`egt:party`) are the note's own words. Page 7 says J is a finite set of at least two parties, each with one finite-dimensional vector space, and a placement assigns indices to parties (page 8). The meaning is close, but it is a paraphrase, not the paper's definition.
- [low] `egt:spectral_flat` (pages 3, 23) leaves out the page 3 condition that binary wires cost their Euclidean lengths.
- [low] Wording the paper does not use:
  - "self-reference" and "self-improving research agent" (line 98). The paper calls this a "diagonal argument" (page 77 and Section 16). The added sentence is a disclaimer, not a claim, but the paper never raises the comparison.
  - "Its most useful lesson for Epiphysics…" (line 12) is the note's opinion. It rests on Figure 1, page 2: "Figure 1 illustrates why it matters which labels are shared."
- [low] The local dimension 4 per site in the independent-edge example is the note's own derivation: two binary legs per site, grouped as Theorem 1.1 item 2 says. Page 2 does not state it, though it is correct.
- [low] "pages 2 and 25 were also inspected as rendered images" (line 22) cannot be checked.

What I checked:
- **Source identity:**
  - The PDF hash matches `7800f8d8…c385e5`.
  - I also downloaded the PDF through the GitHub API from the URL in `entities.json`, and its hash matches.
  - The GitHub history has one commit for that file, dated 2026-11-25.
  - The JSON `text_sha256` (`56bfc9b5…`) matches my own `pdftotext -layout` output.
  - The worktree files are the same as in ba28a14.
- **Theorems and formulas against the page text:**
  - Theorem 1.1, including W(S) for S of positive diameter, item 2 (grouping indices and adding trivial slots at unused sites) and item 3 (homogeneity for t ≥ 0), page 2.
  - Theorem 1.2, page 3.
  - The spectral point laws, F(0)=0, F(1)=1, and the direction `X ≤ Y` meaning local maps take Y to X, page 7.
  - Eq. 2.2 (moving an index), the scale δ(S), H(0)=−∞, and price zero for a nonzero tensor at a single site, page 8.
  - The ordinary-sum bound, eq. 2.3, page 9. The note writes it with W(S); that is valid on a flat, where δ = W.
  - The (2,1)/(1,2) cut-rank example (√2 each, 3 for the direct sum against 2√2), pages 2–3.
  - Proposition 5.2: hypothesis z ∉ I, coefficients zero unless the marked labels agree, and the `≤` direction, page 23.
  - Theorem 5.3 (hypothesis: R^D embeds isometrically), page 25.
  - The normalization (a segment's mean width is its length; translation does not change it), pages 1 and 25.
  - Half the perimeter for a planar convex polygon, and copying a label inside conv(I) at zero extra price, page 27.
  - Theorem 6.1, page 27.
  - Definition 8.1, eq. 8.1 and Lemma 8.2 (`min(D,D_i) − 2km`, where k is the flat dimension), pages 30–31.
  - The diagonal contradiction `Z − Ẑ = I`, pages 5 and 83–84.
  - Figure 1: P/2 for one shared bit, P for three independent edge bits, page 2.
  - All of these are correct, including the direction of every inequality and which space each object lives in (field k for coefficients, real Hilbert space K for placements).
- **Reading scope:** The stated scope is honest. The note covers the introduction, the definitions, the theorem statements, Sections 5–6 and the proof outline. It says plainly that it did not audit the proof.
- **Formalization claim:** I fetched `lean/docs/379.md` through the GitHub API. It matches what the note says: Lean covers prices in every finite dimension and the mean-width result on a convex chart in a CAT(0) space. The paper's extension to infinite-dimensional Hilbert spaces is not formalized.
- **`entities.json`:**
  - It is valid JSON.
  - The 37 ids are unique.
  - Every `egt:` reference resolves.
  - Every entity has a page in the PDF that supports it, apart from the gaps listed above.
- **Additions in the Epiphysics translation:** Every mapping is marked as a proposal ("proposed_mapping", "need testing"). The note warns against reading "party", "price", "network" or "self-reference" as agents, money or organizations. I found no wording borrowed from "The Physics of Common Sense".
- **Visibility on the website:** The note is not on the site.
  - It sits in `research/`, not `docs/`.
  - The site's research map, built by `scripts/public-research-map.mjs`, shows only node ids listed in `research/meta-representation/public-map-policy.json`, and this paper is not listed there.
  - The note's frontmatter sets `tts` and `feedback` to disabled.

What I could not verify:
- The proofs: Sections 3–4 and 7–16, plus Lemma 5.4 and the mean-width proof steps, which I only skimmed. Nobody has audited them.
- Whether the paper has been peer reviewed. It sits under `preprints/`.
- A local Lean build.
- The earlier session's rendered-image checks.

What the owner may and may not say publicly:
- **May say:** "An OpenAI preprint dated 24 November 2026 states, in its Theorem 1.1, that over any field there are prices for tensors placed in a real Hilbert space in which a binary wire costs its length and a bit shared by finitely many sites costs the normalized mean width of their convex hull (half the perimeter for a triangle). OpenAI reports that Lean checks the finite-dimensional version." Every quoted statement should carry its page number.
- **May not say:**
  - that the theorem is verified, peer reviewed, or checked by us;
  - that the infinite-dimensional case is formally verified;
  - that the paper supports any claim of Epimechanics or Epiphysics, or any of the "Epiphysics role" mappings, which are untested proposals;
  - anything treating "price" as money, cost, entropy or mass;
  - that the self-reference argument means anything outside mathematics.
- **To put it on the site:** the note would have to move into `docs/`, carry only the paper's own wording plus the rows of the mapping table marked as proposals, and pass the repo's provenance review.

Ready to rely on: yes

---

Review of the three commits on `worktree-tensor-review-record` (f400948, 3a4eda6, a365e4e), checked against `~/Downloads/paper.pdf`.

All my findings are fixed correctly, `REVIEW.md` states my result and its limits accurately, and the edits add no new claim about the paper. Two small wording issues remain in `REVIEW.md`, neither of which blocks landing.

Findings:
- [low] `REVIEW.md` says "A second check against the PDF text confirmed each one." My review contains no such second check, so this describes a check by someone else (probably the coordinator). Either name who ran it or delete the sentence.
- [low] The new `egt:party` text says each party has "one finite-dimensional vector space". Page 7 says "A tensor has one finite-dimensional vector space at each party": the space belongs to the tensor at that party, not to the party itself. The original text had the same slip. It does not change any claim.
- [low] `REVIEW.md` has no frontmatter. The repo rule requiring `tts:`/`feedback:` frontmatter covers rendered content under `docs/`, and this file is in `research/`, so it matters only if the note moves to the site.

Each finding against the PDF:
1. **Ordinary sums:** now cited to pages 3 and 9, eq. 2.3. Correct.
2. **Gaussian formula:** now cited to pages 1 and 28, with the support-function form on pages 25 to 27. Correct.
3. **Page lists:** Theorem 1.1 now lists pages 2 and 84, and Theorem 1.2 adds pages 30 and 84. The README now ends Sections 7 to 16 on page 84. Correct. Leaving the old `json_structure_check` field as it was, and saying so, is fine.
4. **"Party" as "index grouping":** now marked as the note's own wording in both the README and the JSON. Correct.
5. **Spectral flat:** now includes the wire-length condition from page 3. Correct.
6. **"Self-reference":** the README now says the paper calls this step a diagonal argument (pages 5 and 77) and that "self-reference" is the note's own word. Correct. The old sentence is kept, now clearly marked as the note's own.
7. **Findings 7 to 9:** left as they were, with reasons. The reasons are accurate: README line 86 and the JSON example both already say the dimension comes from grouping the legs.

On `REVIEW.md` itself:
- It names the reviewed commit (ba28a14) and the PDF hash.
- The verdict reads "Ready to rely on: yes", followed by the limit that the proofs were not audited.
- The checked, not verified, may-say and may-not-say lists match my review. "Diagonal argument" replaces my "self-reference argument", which means the same thing.

`entities.json` is still valid JSON. The ids are unique, every `egt:` reference resolves, and every added page number matches the PDF.

What I checked: the full diff of all three commits. Only the three files under `research/meta-representation/papers/euclidean-tensor-geometry/` changed. I compared each changed citation and definition with the extracted page text (pages 3, 5, 7, 9, 28, 30, 77, 84) and re-ran the JSON validator.

What I could not verify: who ran the "second check" that `REVIEW.md` mentions. The paper's proofs, its peer-review status and a Lean build remain unverified, as `REVIEW.md` states.

Ready to land: yes
