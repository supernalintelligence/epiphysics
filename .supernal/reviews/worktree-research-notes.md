---
task: TASK-plain-eagle-estuary
branch: worktree-research-notes
reviewed_patch_id: 65257a54ab96c41cd8dd721bfe6fc07c8a410d5b
reviewer_model: opus
reviewer_agent_id: a4a13534856cf234f
reviewer_output_sha256: 22d6ca327515ee0cd8c64957927458ca8ea70920fdbaacc3ac59b170b23bc229
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 3, low: 4 }
resolved: { fixed: 4, skipped: 3 }
skip_class: ""
skip_reason: ""
size: { files: 50, lines: 147 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range ending at 433915d after one round of fixes.

## Checks run, and what each covered
A builder compared published routes before and after (67 to 72, only the five additions) and ran the preprocess tests (8 of 8) and the two content verifiers at 2fe0d91. The author session ran the preprocess step after the last fix: the five new pages are in the content file, no scratch pad content is, and the seven rows carry the new status.

## Not verified
Full build and rendering of the new pages before landing. Accuracy of the five notes against the current theory beyond the builder's reading. Deployed behaviour.

## Findings
- [medium] [fixed] Seven research index rows pointing into the scratch pad now read "Working note, not on the site".
- [medium] [fixed] Three links on the gap analysis page repointed to the scratch pad.
- [medium] [fixed] The fixes were uncommitted at the second look; committed as 433915d.
- [low] [fixed] Regenerated public/content-data.json left out of the commit.
- [low] [skipped] The five notes keep their March prose, with em dashes and "the framework". reason: the owner asked to publish notes that make sense, not to rewrite them; reported to the owner.
- [low] [skipped] No code stops a titled file in the scratch pad from being published. reason: not requested; the CLAUDE.md line states the convention.
- [low] [skipped] CONTRIBUTING.md points audit trails into the scratch pad. reason: it follows where the audits folder moved.

## Reviewer report
Review of 8fe8f8c..712ff60 in `.worktrees/research-notes` (three commits: 44 working notes moved into `docs/research/scratch-pad/`, five notes given frontmatter so the site publishes them, two new `CLAUDE.md` lines).

- [medium] `docs/research/index.md` still has seven table rows that point into `scratch-pad/`: Assessment & Next Steps, Autoresearch Connection, Carrying Capacity and X, Causal Representation Learning, Autoregressive & Causality, Attention as Coupling, Model Topology Theory. The site's link step (`scripts/preprocess-content-simple.js:65`) turns links to unpublished pages into plain text. So visitors see rows marked "Active" or "Core" for documents they cannot open. This also conflicts with the new `scratch-pad/README.md`, which says these notes "are not published on the site and they are not a source to cite". Fix: remove those rows, or replace them with one line that points to the scratch pad as unpublished working notes.
- [medium] The published page `docs/research/gap_analysis_universal_prediction_2026-06-10.md` has three relative links that now point at missing files: line 111 (`./empirical_test_design.md`), line 120 (`./causal_representation_learning_connection.md`) and line 145 (`./ASSESSMENT_AND_NEXT_STEPS_2026-03-30.md`). On the site they become plain text, so nobody gets a 404, but the links are broken in the repo. The README's note about stale paths covers notes inside the scratch pad, not this page. Fix: point the links at `./scratch-pad/...`, or reword them.
- [low] Only frontmatter was added to the five newly published notes. The body text was not changed. `benchmark_causal_analysis_program.md` has 35 em dashes. `representation_derivation_problem.md` says "the framework" 5 times and `empirical_validation_proposal.md` twice, against the naming rule. `benchmark_causal_analysis_program.md` opens with "We don't need to run new experiments". The notes carry March status labels such as "Draft for review", and the March notes they would sit beside are now in the scratch pad. Nothing here is false, but no humanize pass was done before publishing.
- [low] The new `CLAUDE.md` line says files in the scratch pad have "no frontmatter titles added there". It works because the site publishes any file with a `title`. Nothing in the code stops a titled file in `scratch-pad/` from being published, so the rule relies on authors following it.
- [low] `CONTRIBUTING.md` now points to `docs/research/scratch-pad/audits/` for audit trails, which means future audit trails go into the folder labelled "not a source to cite". That may be what was intended, but it is worth stating.

**What I checked:**
- The full diff. All 44 moves are pure renames with no content change.
- No file that was published before the change was moved (none had a `title` at 8fe8f8c), so no live address breaks.
- No file in `scratch-pad/` has a `title`, so none will be published.
- The two brainstorm files that have site pages stay in `brainstorms/`.
- The five published notes have `title`, `draft: false`, `tts:` and `feedback:`.
- The five notes have no relative links, no personal names, emails or local paths, and none of the old names.
- `scripts/verify-research-progress.mjs`, `verify-public-research-map.mjs`, `research/meta-representation/` and `src/` do not reference any moved path.
- The theory page and arXiv sources that mention "AUDIT.md" mention it in prose only, not as a link.
- How the site treats links to unpublished pages (`preprocess-content-simple.js:36-102`).

**What I did not verify:**
- I did not run the preprocessing step or the build, so I have no rendered output of the five pages (LaTeX, tables).
- I did not read the five notes in full for accuracy or for agreement with the current theory.
- I could not confirm the owner quote dated 2026-11-30 in the new analogy rule.
- I did not check whether `public/content-data.json` needs regenerating in the commit.

Ready to land: no

---

Review of 8fe8f8c..HEAD in `.worktrees/research-notes`. There is no new commit. HEAD is still 712ff60, so the committed diff is the same one I reviewed above and both medium findings still stand at HEAD. The fixes for them exist only as uncommitted changes in the working tree.

- [medium] Nothing new is committed. `git log 712ff60..HEAD` is empty. The working tree has uncommitted edits to `docs/research/index.md`, `docs/research/gap_analysis_universal_prediction_2026-06-10.md` and `public/content-data.json`. Landing HEAD as it is ships the two medium problems from my first review.
- [low] The uncommitted `index.md` edit fixes the first medium finding. All seven rows that point into the scratch pad now say "Working note, not on the site" instead of "Active", "Core", "Exploratory", "Hypothesis" or "Speculative". The published notes keep their status labels.
- [low] The uncommitted `gap_analysis_universal_prediction_2026-06-10.md` edit fixes the second medium finding. Its three links (lines 111, 120 and 145) now point to `./scratch-pad/...`, and all three targets exist.
- [low] The `public/content-data.json` change is regenerated output: `generatedAt` is 2026-12-01 and `contentCount` went from 43 to 72. It looks like the result of running the content preprocess step, not a hand edit. It is a one-line change to a whole generated file that also picks up content from before this branch (the old snapshot was dated June). Leave it out of the commit, unless the repo expects this file to be committed when it changes.
- [low] The three low findings on committed content from my first review still stand: no prose pass on the five published notes, nothing in the code that keeps titled files in the scratch pad off the site, and the `CONTRIBUTING.md` audit-trail path.

**What I checked:**
- `git rev-parse HEAD` and `git log`: no commits after 712ff60.
- `git status`, and the full uncommitted diff under `docs/`.
- The first 300 characters of the `content-data.json` change.
- The committed diff from 8fe8f8c to 712ff60, as reported in my first review.

**What I did not verify:**
- I did not run the preprocess step or the build myself, so I have not seen the index or the gap-analysis page rendered.
- I did not check whether `content-data.json` is expected to be committed.

**To land:** commit the two `docs/` edits. Then this review becomes a yes, apart from the low items.

Ready to land: no

---

Review of 433915d, and of the combined diff from 8fe8f8c to HEAD (433915d) in `.worktrees/research-notes`. The new commit fixes both medium findings from the earlier rounds, and the working tree is now clean.

- [low] Fixed: `docs/research/index.md` now gives all seven rows that point into the scratch pad the status "Working note, not on the site". The site turns those links into plain text, so visitors see these rows as unlinked and labelled, which matches the scratch pad README.
- [low] Fixed: `docs/research/gap_analysis_universal_prediction_2026-06-10.md` lines 111, 120 and 145 now point to `./scratch-pad/...`. All three files exist at HEAD.
- [low] The regenerated `public/content-data.json` was left out of the commit. HEAD still has the June snapshot and the working tree is clean.
- [low] Still open from the first review, none of them blocking:
  - The five newly published notes went out with their March prose unchanged: 35 em dashes in the benchmark note, and "the framework" 7 times across two notes.
  - Nothing in the code keeps a titled file in the scratch pad off the site; it relies on the `CLAUDE.md` convention.
  - `CONTRIBUTING.md` now points audit trails at the scratch pad.

**What I checked:**
- `git log 712ff60..HEAD` shows only 433915d, which changes 2 files (10 lines added, 10 removed).
- The full diff of 433915d.
- `git cat-file -e` confirms all eight scratch-pad link targets exist at HEAD.
- `git status` is clean.
- `public/content-data.json` at HEAD is unchanged from 8fe8f8c.
- The rest of the combined diff is the same as in my first review: pure renames, frontmatter on five notes, two `CLAUDE.md` lines, one `CONTRIBUTING.md` path.

**What I did not verify:**
- No preprocess run or build, so I have not seen the index, the gap analysis or the five new pages rendered.
- I did not read the five notes in full for accuracy against the current theory.
- I could not confirm the owner quote dated 2026-11-30 in the new `CLAUDE.md` analogy rule.

Ready to land: yes
