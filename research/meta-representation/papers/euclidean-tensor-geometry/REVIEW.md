# Review of this reading note

## Who and when

- Date: 2026-12-01.
- Reviewer: a fresh independent reviewer. It had no part in writing the note.
- Files reviewed: `README.md` and `entities.json` in this folder, as landed in commit ba28a14.
- Source: the local `paper.pdf`, SHA-256 `7800f8d812fefb03a080baf10662fa905cb932aaa3da94c8897eb8477fc385e5`.
- The note was first landed with no review. This is its first independent review.

## Verdict

Ready to rely on: yes

This means the definitions, the theorem statements and the page citations were checked against the PDF. It does not mean the proofs were audited.

## What was checked

- Source identity. The PDF hash matches. A copy downloaded from the URL in `entities.json` has the same hash. The `text_sha256` in `entities.json` matches a fresh `pdftotext -layout` extraction.
- Theorem 1.1 (page 2) and Theorem 1.2 (page 3).
- The spectral point laws and the direction of `X ≤ Y` (page 7).
- Moving an index (eq. 2.2), the scale δ(S), H(0) = −∞, and price zero for a nonzero tensor at one site (page 8).
- The ordinary sum bound, eq. 2.3 (page 9).
- The cut-rank example with pairs (2,1) and (1,2) (pages 2 and 3).
- Proposition 5.2 (page 23), Theorem 5.3 (page 25) and Theorem 6.1 (page 27).
- The mean width normalization (pages 1 and 25) and half the perimeter for a planar convex polygon (page 27).
- Definition 8.1, eq. 8.1 and Lemma 8.2 (pages 30 and 31).
- The diagonal contradiction (pages 5, 83 and 84).
- Figure 1: P/2 for one shared bit and P for three independent edge bits (page 2).
- The direction of every inequality, and which space each object lives in (field k for coefficients, real Hilbert space K for placements). All were correct.
- `entities.json`: valid JSON, unique ids, every `egt:` reference resolves.
- The formalization claim, against `lean/docs/379.md` in the source repository. The note states its scope correctly: finite dimensions are formalized, the infinite-dimensional extension is not.
- Every Epiphysics mapping is marked as a proposal. No wording from "The Physics of Common Sense" was found.
- The note is not on the website. It sits in `research/`, not `docs/`, and the paper is not listed in `research/meta-representation/public-map-policy.json`.

## Findings

All findings are low severity. The author session then re-checked each one against its own text extraction of the PDF.

1. Ordinary addition was cited to Section 2.1, page 7. Page 7 defines only the tensor product and the direct sum. Ordinary sums are on page 3 and in the "Ordinary sums" paragraph on page 9 (eq. 2.3). Status: fixed.
2. The Gaussian formula for W(S) was cited to pages 25 to 27. That exact form is on page 1 and again on page 28. Page 25 gives the support-function form. The two forms are equivalent, so only the location was wrong. Status: fixed.
3. Some page lists were incomplete. Status: fixed.
   - Theorem 1.2 left out Lemma 7.1 ("Field transfer", page 30) and page 84, where its proof ends.
   - Theorem 1.1 listed only page 2. Its proof is completed on page 84.
   - The README said Sections 7 to 16 end on page 83. Section 16 ends on page 84.
   - The earlier `json_structure_check` in `entities.json` says page ranges passed. It did not catch these gaps. That field records the earlier check and is left as it was.
4. "A party is an index grouping" is the note's own paraphrase. Page 7 says "a finite set J of at least two parties", each with one finite-dimensional vector space. Page 8 says a placement assigns indices to parties. Status: fixed.
5. The spectral flat entry left out the page 3 condition that its binary wires "cost their Euclidean lengths". Status: fixed.
6. "Self-reference" and "self-improving research agent" are not the paper's words. The paper says "diagonal argument" (pages 5 and 77). The note's sentence is a disclaimer, not a claim, but the paper does not raise the comparison. Status: fixed.
7. "Its most useful lesson for Epiphysics" (README introduction) is the note's view. It rests on page 2: "Figure 1 illustrates why it matters which labels are shared." Status: left as is. The sentence already says the lesson is for Epiphysics.
8. The local dimension 4 per site in the independent-edge example is the note's own derivation from two binary legs per site. Page 2 does not state it, but it is correct. Status: no change needed. The README and `entities.json` already say it comes from grouping the legs.
9. The README says pages 2 and 25 were also inspected as rendered images. The reviewer could not check this. Status: left as is.

## What was not verified

- The proofs of Sections 3 and 4 and Sections 7 to 16. Lemma 5.4 and the mean width proof steps were only skimmed. Nobody has audited the proofs.
- Whether the paper has been peer reviewed. It sits under `preprints/` in its source repository.
- A local Lean build. None was run.
- The earlier session's inspection of rendered page images.

## What may and may not be said

May say:

- An OpenAI preprint dated 24 November 2026 states, in its Theorem 1.1 (page 2), that over any field there are prices for tensors placed in a real Hilbert space. In these prices a binary wire costs its length, and a bit shared by finitely many sites costs the normalized mean width of their convex hull. For a triangle that is half the perimeter.
- OpenAI reports that Lean checks the finite-dimensional version.
- Each quoted statement should carry its page number.

May not say:

- That the theorem is verified, peer reviewed, or checked by us.
- That the infinite-dimensional case is formally verified.
- That the paper supports any claim of Epimechanics or Epiphysics, or any "Epiphysics role" mapping. Those mappings are untested proposals.
- Anything that treats "price" as money, cost, entropy or mass.
- That the diagonal argument means anything outside mathematics.

To put the note on the website, it would have to move into `docs/`, keep only the paper's own wording plus the mapping rows marked as proposals, and pass this repo's provenance review.
