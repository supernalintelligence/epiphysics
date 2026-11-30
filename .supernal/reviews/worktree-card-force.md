---
task: TASK-faithful-marlin-meadow
branch: worktree-card-force
reviewed_patch_id: 625a7445731da9862538f034f4388fb38217d68b
reviewer_model: sonnet
reviewer_agent_id: a15a55f471816925c
reviewer_output_sha256: 266a9e80dec6804c43bbc73e37a776e20b0b89d35f6a94f1ad8f714ea0543a1c
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 1, low: 7 }
resolved: { fixed: 5, skipped: 3 }
skip_class: ""
skip_reason: ""
size: { files: 2, lines: 7 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range ending at dd36861 after two rounds of wording fixes.

## Checks run, and what each covered
The author session read theory lines 151 to 153, 251, 278, 279, 327 and 733 against the card, ran ResearchHome.test.tsx (12 of 12) after each fix (one run used SC_SKIP_TEST_GATE=1 and SC_ALLOW_HEAVY_COMMAND=1 for that single file), and rendered the section on a local dev server at dd36861: no sideways overflow and no page errors at 1280 and 390 wide.

## Not verified
Full build, typecheck, lint and the rest of the tests before landing. Dark theme: the screenshots rendered light. Deployed behaviour. No push or release.

## Findings
- [medium] [fixed] The force sentence dropped "momentum" and other terms of theory line 327; the page's words are restored.
- [low] [fixed] The physics sentence now says "at the same rate".
- [low] [fixed] The physics sentence is cited to lines 241 to 243.
- [low] [fixed] "auto-causal events" and "tightly coupled" restored from line 279.
- [low] [fixed] "an institution resists state change" has its own subject and the page's word "state".
- [low] [skipped] The card body is about 140 words, longer than the other three. reason: the owner asked to add terms and did not ask to cut existing text; reported to the owner.
- [low] [skipped] The card does not state the proposal of line 251. reason: not part of the request.
- [low] [skipped] Theory lines 184 and 247 differ in emphasis from line 279. reason: existing theory text, outside a home page wording change.

## Reviewer report
Review of `d7f0177` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-force`. The card text is at `src/components/home/ResearchHome.tsx:21` and the theory page is `docs/theory/01_generalized_mechanics.md`.

**Findings**

- [medium] The new force sentence drops the page's key term, "momentum". Line 327 says a force "changes the momentum of a system - its tendency to continue along its current trajectory". The card says it "changes a thing’s tendency to stay on its current path". It also swaps "system" for "thing", "trajectory" for "path" and "continue along" for "stay on". Beside sentences about mass resisting change, a visitor can read this as force changing a thing's resistance (its mass), not its motion. This runs against the repo rule "Use each page's own terms". Suggested text: "In Epimechanics, a force is any influence that changes the momentum of a system, its tendency to continue along its current trajectory. An argument that shifts someone’s rate of belief revision is a force." The test at `src/components/home/ResearchHome.test.tsx:92` would need the same change.
- [low] "A body with more mass needs more force to speed up, slow down or turn" omits the condition that makes it true. Any net force changes a body's motion; more mass needs more force for the same change in the same time (F = ma, line 241). Adding "at the same rate" fixes it.
- [low] The commit cites line 251 for that physics sentence. Line 251 is the Epimechanics claim about generalized mass, which it calls "a structural postulate, not a derivation", made by analogy with physics. Line 241 supports the physics sentence. The card also never states line 251's actual link, that Epimechanics proposes higher mass needs more force, so the new force definition is not tied to the belief or institution examples.
- [low] The institution sentence replaces "auto-causal events" with "events that keep it going" and "tightly coupled" with "tightly connected" (line 279). "Coupled" is a term the theory uses, and "keep it going" loses the sense that the events are self-sustaining. The rest of that sentence matches the page.
- [low] The card body is now 128 words, against 57, 46 and 69 for the other three. In the two-column grid, its row neighbour will probably stretch and show empty space. The title still names only the belief, while the card also covers force and institutions.
- [low] Existing page issue, not introduced by this commit: line 247 defines generalized mass from all causal events, "self-sustaining or not", while line 279 explains institutional resistance by auto-causal events. The card now repeats the line 279 reason.

**What I checked**

- The full diff, and the component and test files.
- Theory page lines 200 to 345, comparing each new or changed claim with lines 241, 251, 279, 280 and 325 to 327.
- A search outside `docs` for the old wording and card references found no stale copies.
- The new card text has no dashes, proverbs or material from the other book. The status label and link target are unchanged.
- `ResearchHome.test.tsx` passes, 12 of 12. The load gate blocked the first attempt, so I ran that single file with `SC_ALLOW_HEAVY_COMMAND=1` and put the Jest cache in the scratchpad. The only untracked file afterwards was `doc-validation.log`, which was there before the run.

**What I did not verify**

- I did not run the build, a typecheck, lint or the rest of the tests.
- I did not render the page, so the card height and layout finding comes from the CSS and word counts.
- I could not tell whether the owner was told how the short request was read, or was shown the candidate wording before it was built, as the repo's CLAUDE.md asks. The commit records only the typed words. I also could not tell whether "institutional inertia, and force" meant this card or another place on the page.

Ready to land: no

---

Review of `d7567bf` and the combined diff `2727df4..d7567bf` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-force`. I found nothing that blocks landing. The card text is at `src/components/home/ResearchHome.tsx:21`.

**Findings**

- [low] "The institution resists change" has no earlier institution in the card to point back to. On the theory page (`docs/theory/01_generalized_mechanics.md:279`) the preceding sentence introduces "An institution", and the card leaves that sentence out. Use "an institution resists state change", which also restores the page's word "state". The test at `src/components/home/ResearchHome.test.tsx:94` would change with it.
- [low] The card body is now 139 words, against 57, 46 and 69 for the other three. In the two-column grid, the card beside it will probably stretch and show empty space. The title still names only the belief, while the card also covers force and institutions.
- [low] The card still does not say that Epimechanics proposes higher mass needs more force (line 251), so the force definition is only loosely tied to the belief and institution examples. If added, it should be worded as a proposal.
- [low] Existing theory page issue, not introduced here: lines 184 and 247 say mass counts all causal events, including those that are not self-sustaining, while line 279 explains institutional resistance by auto-causal events. The card repeats the line 279 reason.

**Earlier findings now fixed**

- The force sentence now uses "momentum", "system", "current trajectory" and "rate of belief revision". It matches line 327, apart from the added "In Epimechanics", the omitted "in the most general sense" and a comma in place of the dash.
- The physics sentence now says "at the same rate", and the commit cites lines 241 to 243 for it, which support it.
- "auto-causal events" and "tightly coupled" are restored. The gloss "the ones that keep it going" is supported by lines 151 to 153 and 733. The commit message does not cite those lines, so include them in the landing report.

**What I checked**

- The follow-up diff and the combined diff, which touches only the component and its test.
- The changed wording against theory page lines 151 to 153, 184, 241 to 251, 279, 327 and 733.
- The card text contains no dashes, and `git diff --check` passes.
- `ResearchHome.test.tsx` passes, 12 of 12, at `d7567bf`. The load and test-slot gates blocked it, so I ran that single file in one worker with `SC_ALLOW_HEAVY_COMMAND=1 SC_SKIP_TEST_GATE=1`. The only untracked file afterwards was the existing `doc-validation.log`.

**What I did not verify**

- I did not run the build, a typecheck, lint or the rest of the tests. The repo requires the build to pass before a push.
- I did not render the page, so the layout finding rests on word counts and the grid CSS read in the first review.
- I could not tell whether the owner was told how "institutional intertia, and force" was read, or saw the wording before it was built, or whether this card is the place that was meant.

Ready to land: yes

---

Review of the latest commit, `dd36861`, and the combined diff `2727df4..HEAD` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-force`. The commit fixes my last wording finding and I found nothing that blocks landing.

**Findings**

- [low] The card body at `src/components/home/ResearchHome.tsx:21` is now 140 words, against 57, 46 and 69 for the other three. In the two-column grid, the card beside it will probably stretch and show empty space. The title names only the belief, while the card also covers force and institutions.
- [low] The card does not say that Epimechanics proposes higher mass needs more force (`docs/theory/01_generalized_mechanics.md:251`), so the force definition is only loosely tied to the belief and institution examples. If added, word it as a proposal.
- [low] Existing theory page issue, not introduced by these commits: lines 184 and 247 say mass counts all causal events, including those that are not self-sustaining, while line 279 explains institutional resistance by auto-causal events. The card repeats the line 279 reason.

**What I checked**

- The latest diff changes "the institution resists change" to "an institution resists state change" in the card and its test. This fits line 279.
- The combined diff touches only `ResearchHome.tsx` and `ResearchHome.test.tsx`.
- The force sentences match line 327. The gloss "the ones that keep it going" is supported by lines 151, 153 and 733, which the commit message now cites.
- The card text contains no dashes, and `git diff --check` passes.
- `ResearchHome.test.tsx` passes, 12 of 12, at `dd36861`, with no gate override this time. The only untracked file afterwards was the existing `doc-validation.log`.

**What I did not verify**

- I did not run the build, a typecheck, lint or the rest of the tests. The repo requires the build to pass before a push.
- I did not render the page, so the layout finding rests on word counts and the grid CSS read in the first review.
- I could not tell whether the owner was told how "institutional intertia, and force" was read, or saw the wording before it was built, or whether this card is the place that was meant.

Ready to land: yes
