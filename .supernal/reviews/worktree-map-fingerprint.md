---
task: TASK-plain-eagle-estuary
branch: worktree-map-fingerprint
reviewed_patch_id: 20105d821d53ebd3212532eb5ae35238d4a69cf3
reviewer_model: sonnet
reviewer_agent_id: a110783ade348aca3
reviewer_output_sha256: 461ddcc9a69e25dd478f2bb79056c01a17124f0f42196a1f3312e4911596780f
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 1, low: 2 }
resolved: { fixed: 1, skipped: 2 }
skip_class: ""
skip_reason: ""
size: { files: 1, lines: 2 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range 50d3eea..28874ce on the first round.

## Checks run, and what each covered
The author session compared the old and new exports (identical apart from commit fields and hashes: 61 nodes, 70 edges), reproduced the missing pin in a depth 10 clone, ran vercel-build in a depth 10 clone of f8af622 (passed) and the research map tests at 28874ce (19 of 19).

## Not verified
Full build at 28874ce before landing. The host's clone depth setting. Deployed behaviour.

## Findings
- [medium] [skipped] The pin can age out again after about six more releases. reason: a release step now checks it in a depth 10 clone (recorded in the release notes memory); a code guard or host setting was not part of this release.
- [low] [skipped] The commit messages do not name catalogHash or the 12 node commit fields. reason: landed history is not rewritten; this record states it.
- [low] [fixed] ian-dev lacked the fingerprint update; this landing adds it.

## Reviewer report
Review of commits 50d3eea..28874ce in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/map-fingerprint`

The range fixes the cause of the failed map pin, and I found nothing that blocks landing.

**Findings**

- [medium] Nothing stops this failure from happening again. The old pin `da42322` needed clone depth 11 from the failed production head `f5fd706`, more than the host's usual depth of 10. The new pin needs depth 4 from `28874ce`. By the merge topology, each further two-merge release adds about one level, so it would age out after about six more releases if not refreshed. A full local clone cannot show this. A release check that verifies the pin in a depth-10 clone would catch it before deployment. This weakness predates the range.
- [low] The commit messages of `28874ce` and `b5312e5` are imprecise. 12 of the 61 nodes differ in their `commit` field, and `catalogHash` also changed, which neither message names clearly. Carrying the origin annotations forward is still correct: apart from `commit`, all nodes match, and edges and limits are identical.
- [low] Local `ian-dev` is at `f8af622`, which lacks the fingerprint fix. There the reviewed hash (`9bd4...`) does not match the export (`40cc...`), so the evidence test's assertion would fail and all claims would show "Origin not reviewed". Land `28874ce` before pushing or promoting `ian-dev`.

**What I checked**

- **Diff:** all four changed files. No visitor-facing wording or documents changed. The new review file correctly says `b5312e5` was not reviewed when it was recorded.
- **Hashes:** I recomputed `payloadHash` and `catalogHash` for the old and new exports, and both match. The four catalog file hashes were used in both calculations and are unchanged. All 12 document hashes match at the pinned commit and at `28874ce`.
- **Counts:** 61 nodes, 70 edges and 20 claims.
- **Shallow clone:** in a throwaway depth-10 clone of `28874ce` in the scratchpad, the pinned commit is present. Content preprocessing, `verify-research-progress.mjs` and `verify-public-research-map.mjs` all passed there.
- **Tests:** the exporter tests passed (17 of 17). The research map Jest suites passed in the throwaway clone (3 suites, 19 tests).
- **Reachability:** `50d3eea` is in `origin/ian-dev`, `origin/main` and `origin/production`, based on local refs.
- **Production failure:** GitHub shows a failed Vercel status for `f5fd706`. The `da42322..f5fd706` count of 63 commits is correct.
- **Stale content file:** the map verifier fails if run directly in the worktree, because the committed `public/content-data.json` lacks the 12 document routes. It passes after preprocessing, which the build runs first.

**What I did not verify**

- The full `next build`, image migration, lint and type check were not run.
- I did not read the Vercel deployment logs. The cause of the failure is inferred from the clone depth and the commit message.
- I did not confirm the host's depth setting of 10 from its configuration or documentation.
- I did not simulate the future merge commits or fetch remote refs.
- I did not run tests at `f8af622`, or check the skip record's patch id against the landing tool's method.
- I did not check the live site or render the map page.

I edited, committed and pushed nothing in the repo. `doc-validation.log` is untracked in the worktree and is not part of the range.

Ready to land: yes
