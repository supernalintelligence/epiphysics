---
task: TASK-bold-orca-channel
branch: worktree-no-proverbs
reviewed_patch_id: 0427080d57d47a3b28e0141fa303bad76791fd28
reviewer_model: opus
reviewer_agent_id: a6917caa48b18beea
reviewer_output_sha256: 9a6501a408b5e761714343be1f9632d5fad4fd194078c0d6688752b5bfcbd9d8
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 1, medium: 0, low: 6 }
resolved: { fixed: 5, skipped: 2 }
skip_class: ""
skip_reason: ""
size: { files: 3, lines: 75 }
---
## Conclusion
Ready to land: yes
A fresh reviewer, working from the provenance rule in CLAUDE.md, passed the range ending at 6ba3363 after one round of fixes.

## Checks run, and what each covered
The author session compared the disputed lines (decision_and_trajectory.md L447, theory L90 and L241), looked at the first-screen and phone dark-mode screenshots, and read the final diff. The builder reported `npm run vercel-build` passing, 12 of 12 tests in src/components/home, and screenshots at 1280x800 and 390x844 in light and dark using the site's own theme key.

## Not verified
Browsers other than headless Chromium. Deployed behaviour. No push or release.

## Findings
- [high] [fixed] "models guided by physics" had no docs source; the owner's own word "representations" is the theory's term.
- [low] [fixed] "emotional associations" and "resistance to acceleration" wording restored.
- [low] [fixed] "only a formal analogy" changed to the theory page's wording.
- [low] [fixed] Tests added for the team and choosing cards.
- [low] [fixed] Four generic sayings and the habit framing removed.
- [low] [skipped] "guided by physics" is a loose summary of the theory index. reason: reviewer rated it a nit and it is the owner's own wording.
- [low] [skipped] Second sentence of the choosing card fits a person or institution more surely than an AI system. reason: reviewer rated it a nit and the page does show an AI system acting under partial observation.

## Reviewer report
First report, range 41bcf69..90290e4. Verdict: fix first.
Provenance table: belief card rests on docs/theory/01_generalized_mechanics.md L278-280 (L39 for institutional inertia); team card on docs/applications/efficiency_limits.md L79-101, L180; choosing card on docs/applications/decision_and_trajectory.md L42, L193-205; payment card on control-exchange-decision-pilot.md L14-18 and both results pages.
1. important, ResearchHome.tsx:65 and :97: "models guided by physics" is in the hero and the intro and no docs page uses the phrase. The earlier review wrongly said it matched the theory page.
2. nit, :37: "an AI system" not supported by the decision page's examples.
3. nit, :21: "feelings" replaces the page's "emotional associations"; "push off course" narrows "resistance to acceleration".
4. nit, :97: "only a formal analogy" turns "a powerful formal analogy" into a dismissal.
5. nit, the decision page calls "deeply held beliefs are hard to change" tautological unless the mechanism is stated; the card states the mechanism.
6. nit, no tests for the changed team and choosing card bodies.
Nothing from the Physics of Common Sense book remains: "borrow", "habit" and every saying are gone. No em dashes, no "not X, it's Y" lines.

Second report, range 90290e4..6ba3363. Verdict for 41bcf69..6ba3363: land as is.
1. Mostly fixed: "representations" rests on docs/theory/00_prelude.md L39 and L150 and docs/theory/index.md L57; no page says "guided by physics", a loose summary of index L57 and now a nit.
2. Dispute settled: decision_and_trajectory.md L447-451 shows an AI system acting while it cannot see everything; L455 leaves open whether it acts on a real belief state, so the second sentence fits a person and an institution more surely. Nit, not blocking.
3. Fixed: "speed up, slow down or turn" rests on theory L241; "emotional ties" on L278.
4. Fixed: the intro uses the words of docs/theory/index.md L57.
6. Fixed: tests check the full text of the team and choosing cards and the belief card's physics sentence.
The home tests pass 12 of 12 at 6ba3363.
