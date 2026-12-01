---
task: TASK-jolly-swan-glacier
branch: worktree-remove-unraveling
reviewed_patch_id: 8d34a5e4ec358273b602c1a5465593d991c08a04
reviewer_model: sonnet
reviewer_agent_id: a2e33b16522092864
reviewer_output_sha256: ab3321947da69e79dd38806a7939facb69f3eef6fb840a6f54d4be5016ce7a3f
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 0, low: 3 }
resolved: { fixed: 0, skipped: 3 }
skip_class: ""
skip_reason: ""
size: { files: 2, lines: 8 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the commit ending at a3da296 on the first round.

## Checks run, and what each covered
The author session ran the home page tests (13 of 13) and searched the component for the removed words. The reviewer read the diff, searched src, and ran the home test file.

## Not verified
Full build, rendering of the card, and the other test suites before landing.

## Findings
- [low] [skipped] The commit message cites theory line 354 for the removed claim; the claim is at line 359 (line 354 is the rocket sentence). reason: landed history is not rewritten; this record states it.
- [low] [skipped] The theory page and the research page still carry the unraveling claim. reason: the owner's words covered the home card; fixes to the theory pages are a separate task for the owner's review.
- [low] [skipped] An older review record mentions the removed text. reason: historical record, left as is.

## Reviewer report
Review of commit a3da296 ("remove the unraveling sentences and link from the person card", worktree `remove-unraveling`).

**Findings**
- [low] The commit message cites `docs/theory/01_generalized_mechanics.md` line 354. The "person in crisis ... unraveling" claim is at line 359. Line 356 is the trajectory image caption. This is a wrong line number in the message only and has no effect on behavior.
- [low] The theory page still carries the unraveling claim: lines 356 and 359 of `01_generalized_mechanics.md`, line 555 of `05_ontology_and_open_questions.md`, and the trajectory SVG labels. The owner's words ("remove unravling yes") applied to the home card, and the commit does not touch these. Whether the claim should also go from the theory page is a separate decision for the owner. This is not a blocker for this commit.
- [low] `.supernal/reviews/worktree-card-person.md` records the earlier addition of these sentences. It is a historical record and should stay as it is.

No blocking issues found:
- The change matches the request. Two sentences leave `body`, and the `moreLinks` entry "Read about crisis and unraveling" leaves the card.
- The remaining text is unchanged from the previous wording. No new claim, saying or analogy was added, so the repo's visitor-facing provenance rule is not affected.
- The "Idea, not yet tested" label is kept, and the other two links are kept.
- The test update is consistent with the removal. It asserts the new exact body text, no "unravel" or "in crisis" in the card, and no link with "crisis" in its name.
- The removed link target `/theory/01_generalized_mechanics` is still linked from another card (`ResearchHome.tsx` line 22), from the mobile menu and from the embedded map. Nothing is orphaned.

**Checked**
- Full diff, including `git status` in the worktree (only the untracked `doc-validation.log`).
- `src/` search for other references to the removed text or link. The only hit is the new test assertion.
- Targeted run of `npx jest src/components/home/ResearchHome.test.tsx`: 13 of 13 pass, including "keeps every link the page had".
- Theory page lines 350 to 360, to confirm the removed sentences paraphrase the line 359 claim.
- That `docs/research/scratch-pad/mass_vs_momentum_accumulation.md`, cited in the commit message, exists.
- The commit message carries the required Co-Authored-By line.

**Not verified**
- Full `npm run build`, as instructed.
- Visual rendering of the card.
- The `public/content-data.json` generated file. It matched none of my searches for "unravel" or the removed link, but I did not regenerate it.
- The content of the scratch-pad note beyond its existence.
- Other test suites (only the home test file ran).

Ready to land: yes
