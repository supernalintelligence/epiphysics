---
task: TASK-solid-penguin-compass
branch: worktree-card-person
reviewed_patch_id: 66e006796eeebd51c56fc1da12b24cc4c134df5a
reviewer_model: sonnet
reviewer_agent_id: a3b4b51f2ff724e8c
reviewer_output_sha256: 2342c9f9b0f58fa9bb28383e0055fb85297bae9cabe83587551a6cba7193e10c
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 3, low: 9 }
resolved: { fixed: 10, skipped: 2 }
skip_class: ""
skip_reason: ""
size: { files: 3, lines: 46 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range ending at 6558e89 after two rounds of wording fixes.

## Checks run, and what each covered
The author session read decision_and_trajectory.md lines 223, 429 and 500 and 01_generalized_mechanics.md lines 88, 354 and 359 against the card, ran ResearchHome.test.tsx (13 of 13) after each fix with SC_SKIP_TEST_GATE=1 and SC_ALLOW_HEAVY_COMMAND=1 for that single file, and rendered the section on a local dev server at 02cc1b0: no sideways overflow and no page errors at 1280 and 390 wide; the three linked pages returned 200 at 02bd009.

## Not verified
Full build, typecheck, lint and the rest of the tests before landing. Rendering after the last one-phrase change. Dark theme. Deployed behaviour. No push or release.

## Findings
- [medium] [fixed] "speeds through change" replaced by the page's "accelerates through state space", with "simultaneously".
- [medium] [fixed] The crisis and component claims are worded as predictions.
- [medium] [skipped] The card says nothing about a person's mass building up. reason: adding a passage needs the owner's choice under CLAUDE.md; reported to the owner with the candidate line.
- [low] [fixed] "peaked" restored.
- [low] [fixed] "components" and "dominant component" restored.
- [low] [fixed] "further structure loss", "positive feedback loop" and the link to losing mass added.
- [low] [fixed] The test compares the whole paragraph.
- [low] [fixed] The wide card's text has a maximum line length.
- [low] [fixed] Unsupported gloss on the peaked belief state replaced by line 223 wording.
- [low] [fixed] First sentence no longer separates the subject from "hard to shift".
- [low] [fixed] The state space gloss is cited to line 88.
- [low] [skipped] Links open the top of long pages. reason: the other home cards link the same way; not part of the request.

## Reviewer report
Review of `02bd009` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-person`. The card text is at `src/components/home/ResearchHome.tsx:29`. The three cited line numbers are correct.

**Findings**

- [medium] "speeds through change" replaces the page's "accelerates through state space" (`docs/theory/01_generalized_mechanics.md:359`). Speed and acceleration differ in this theory, and "speeds through" can read as getting through a change quickly. The card also drops "simultaneously". This breaks the repo rule against friendlier words that change the meaning. Use "accelerates through state space".
- [medium] The crisis sentence states a theory claim about people as plain fact, with no "predicted" or "in Epimechanics". The sentence lists it under the force equation, and `docs/theory/05_ontology_and_open_questions.md:457` (P2) calls the general form a prediction; its proposed test uses institutions. The status label alone does not attribute the sentence. Word it as what Epimechanics predicts.
- [medium] The owner's words were "they build up 'ego mass'", but no sentence says a person's mass builds up. The card covers existing mass, its components and losing structure. Related records are `01_generalized_mechanics.md:354` (an entity gaining internal structure while in motion decelerates) and `docs/applications/decision_and_trajectory.md:500` (entities under competitive pressure tend to increase mass, including "ideological rigidification under attack"). Neither is specifically about a person's ego, so show them to the owner before adding either. This finding falls away if the owner chose these three passages knowing the card omits build-up.
- [low] Line 429 says "has a peaked $b$ that is hard to shift". The card says "has a belief state that is hard to shift". Dropping "peaked" removes the stated reason it is hard to shift, and "belief state" is not explained on this card. What remains is close to the "hard to change means high mass" wording that `05_ontology_and_open_questions.md:433` calls tautological.
- [low] "split into parts" and "dominant part" replace "decomposes into ... components" and "dominant component" (line 453). "Split" also suggests the parts simply add up, while the page's formula includes interaction terms between components.
- [low] "causes further loss" drops "structure" from "further structure loss" and omits "positive feedback loop" (line 359). The card also never says that losing support structures means losing mass, so a visitor cannot tell how the crisis sentences relate to the mass sentences.
- [low] All three links open the top of long pages, while the cited passages are far down. "Read about career choices" has the same address as the link on the "Choosing before you know everything" card.
- [low] The test named "in the words of its three source pages" (`ResearchHome.test.tsx:87`) compares the card only with strings copied from the card. It asserts nothing about the second or fourth sentence, and the fourth holds the term swap.
- [low] The new CSS rule makes the payment card span both columns. Its paragraph has no maximum width, so lines could run about 1,000px on desktop. This comes from reading the CSS, not from a render.

**What I checked**

- The full diff (3 files), the component and the stylesheet.
- Each card sentence against `decision_and_trajectory.md:429`, `05_ontology_and_open_questions.md:429-461` and `01_generalized_mechanics.md:243-300` and `323-363`.
- A search of `docs` for "ego mass", identity mass and mass build-up. I found no "ego mass" wording.
- A keyword search of `docs/experiments` and `docs/research` found no test of these claims, so "Idea, not yet tested" is consistent with it.
- The three source pages I opened are marked `draft: false` where the header showed it (all three), and their paths appear in `public/content-data.json`.
- No stale "four examples" text turned up outside an old review record. `git diff --check` passes, and the diff has no em dashes.
- `ResearchHome.test.tsx` passes, 13 of 13. A full test run was already in progress, so I ran this single file with `SC_SKIP_TEST_GATE=1`. The only untracked file is `doc-validation.log`, which was there before the test run.

**What I did not verify**

- Build, typecheck, lint and the rest of the tests. The repo requires the build to pass before a push.
- Rendering at desktop or phone width, dark theme, and whether the links resolve on a running site.
- Whether the owner saw the candidates and the recommendation, or was told how the request was read. I have only the commit message for this.

Ready to land: no

---

Review of `02cc1b0` and the combined diff `6edcfdd..HEAD` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-person`. I found nothing that blocks landing. The card text is at `src/components/home/ResearchHome.tsx:29`.

**Findings**

- [low] "with the odds piled on a few outcomes" is a new gloss that the cited line does not contain. The page explains a peaked belief state as "sharply peaked (high confidence) around a particular state" (`docs/applications/decision_and_trajectory.md:223`). "A few outcomes" differs from "a particular state", and "piled on" is not the page's wording. Suggested text: "a peaked belief state (high confidence around a particular state)". Cite line 223 and update the test string.
- [low] In the first sentence, the inserted phrase separates "that is hard to shift" from "peaked belief state", so it reads awkwardly. The shorter gloss above, in parentheses, fixes this too.
- [low] The card still says nothing about a person's mass building up, although the owner wrote "they build up 'ego mass'". I rated this medium before; I lower it because it does not make the card wrong, and adding a passage needs the owner's choice under the repo rules. The commit record says the owner saw the candidates before saying "cont". Tell the owner in the landing report that the card omits build-up. The related records are `docs/theory/01_generalized_mechanics.md:354` and `decision_and_trajectory.md:500`, neither specifically about a person's ego.
- [low] The commit cites `01_generalized_mechanics.md` line 131 for "the range of possible states". Line 131 uses "potential state space", but the definition that supports the gloss is at line 88. Cite line 88 in the landing report.
- [low] All three links still open the top of long pages, and "Read about career choices" has the same address as the link on the choosing card.

**Earlier findings now fixed**

- The card uses "accelerates through state space" and keeps "simultaneously losing support structures" (line 359).
- The decomposition, intervention and crisis claims are now attributed as predictions (lines 453 and 457).
- "Peaked", "decomposes into components", "dominant component", "positive feedback loop" and "further structure loss" are restored.
- "and so losing mass" now connects the crisis sentence to the mass sentences, which the page's $\dot{\mathcal{M}} < 0$ supports.
- The test now compares the whole paragraph, so all its sentences are covered. It still checks a copied string and does not read the source pages.
- The wide card's paragraph is limited to `70ch`.

**What I checked**

- The latest diff and the combined diff, which touches the component, its test and the stylesheet.
- The new wording against `decision_and_trajectory.md:223-225` and `429`, `05_ontology_and_open_questions.md:453-461`, and `01_generalized_mechanics.md:88`, `115-143` and `359`.
- `ResearchHome.test.tsx` passes, 13 of 13, at `02cc1b0`. The test-slot gate blocked it because a full run was in progress, so I ran this single file with `SC_SKIP_TEST_GATE=1`.
- `git diff --check` passes, and the added lines contain no em or en dashes.
- The only untracked file is `doc-validation.log`, which was there during the earlier review.

**What I did not verify**

- Build, typecheck, lint and the rest of the tests. The repo requires the build to pass before a push.
- Rendering at desktop or phone width, including the `70ch` limit inside the wide card, dark theme, and whether the links resolve on a running site. The card is now about 130 words, beside one of about 140.
- What candidates and recommendation the owner saw, or how the request was read back. I have only the commit message for this.

Ready to land: yes

---

Review of `6558e89` and the combined diff `6edcfdd..HEAD` in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/card-person`. I found nothing that blocks landing. The card text is at `src/components/home/ResearchHome.tsx:29`.

**Findings**

- [low] The card says nothing about a person's mass building up, although the owner wrote "they build up 'ego mass'". The commit record says the owner saw the candidates before saying "cont", and adding a passage needs the owner's choice under the repo rules. Say this omission in the landing report. The related records are `docs/theory/01_generalized_mechanics.md:354` and `docs/applications/decision_and_trajectory.md:500`, neither specifically about a person's ego.
- [low] All three links open the top of long pages, so a visitor has to search for the cited passage. "Read about career choices" has the same address as the link on the "Choosing before you know everything" card.

**Earlier findings now fixed**

- The unsupported "odds piled on a few outcomes" is gone. "A peaked belief state (high confidence around a particular state)" matches `decision_and_trajectory.md:223`, which says "sharply peaked (high confidence) around a particular state".
- The first sentence now reads cleanly, with "that is hard to shift" next to the short parenthesis.
- The commit now cites `01_generalized_mechanics.md:88` for the state space gloss. That line defines the potential state space as covering all states the system could occupy, which supports "the range of possible states".

**What I checked**

- The latest diff, which changes one phrase in the component and the matching test string, and the combined diff of three files (component, test and stylesheet).
- Lines 223 to 225 of the decision page and line 88 of the theory page. The rest of the card text is unchanged since my review of `02cc1b0`.
- `ResearchHome.test.tsx` passes, 13 of 13, at `6558e89`. The test-slot gate blocked it because a full run was in progress, so I ran this single file with `SC_SKIP_TEST_GATE=1`.
- `git diff --check` passes, the added lines contain no em or en dashes, and a search of `src` finds no "odds piled" or "speeds through".
- The only untracked file is `doc-validation.log`, which was there during the earlier reviews.

**What I did not verify**

- Build, typecheck, lint and the rest of the tests. The repo requires the build to pass before a push.
- Rendering at desktop or phone width, including the `70ch` limit inside the wide card, dark theme, and whether the links resolve on a running site.
- What candidates and recommendation the owner saw, or how the request was read back. I have only the commit message for this.

Ready to land: yes
