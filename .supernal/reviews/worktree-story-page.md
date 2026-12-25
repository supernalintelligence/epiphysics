---
task: TASK-tidy-narwhal-grove
branch: worktree-story-page
reviewed_patch_id: 44fb0acf1120dafa0baaf042aa04a2f3bafbf4e7
reviewer_model: opus
reviewer_agent_id: a7d5629e6a9903387
reviewer_output_sha256: 6c569975c49145c7b37415e12091dcf711cb4ac9597cf31a8f1da7adb605c0dd
author_session_id: ""
verdict: fixed
findings: { critical: 0, high: 1, medium: 7, low: 12 }
resolved: { fixed: 14, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 11, lines: 1112 }
review_scope: fix
full_review_commit: "8a44e23"
full_reviewer_agent_id: "adb5af657a29422e1"
full_reviewer_output_sha256: 3a94830988a41c2e2f4293581843331fe038e0e600ae1b4624987b2a57d85b99
---
## Conclusion
Ready to land: yes
One full review and one review of the fixes. The one high finding is fixed. The open medium and low findings are fixed in the small commit after this record.

## Checks run, and what each covered
At 94d2420: jest over src/components/story, 14 tests passed. At 8bf8b64: jest over src/components/story and src/components/home, 27 tests passed. The type check reports no error in the story or home files; the repo has 39 older errors elsewhere. Lint is clean on the story files. With the control effect removed, the control test fails. Headless Chrome captures of all 10 chapters on desktop and three on a 390 px phone with reduced motion: no console error, no sideways scroll.

## Not verified
A production build, other browsers, and a real screen reader. Nothing was pushed or deployed.

## Findings
- [high] [fixed] The copying-accuracy slider did nothing after generation 40.
- [medium] [fixed] Reduced-motion time charts lost their start and settled twice.
- [medium] [fixed] The results section showed one study and dropped its limits.
- [medium] [fixed] The supply model claimed loops regrow after a cut, which no page supports.
- [medium] [fixed] The repair readout blamed wear when there was none, and did not explain a loss by chance.
- [medium] [fixed] Two tests passed with the behavior they name broken.
- [medium] [fixed] Control outcomes were not announced to screen readers.
- [low] [fixed] The open chain restarted without saying so.
- [low] [fixed] Table header said the analogue sets the threshold.
- [low] [fixed] Repair was named as a third part beside bonds and loops.
- [low] [fixed] Keystone controls remove dots while the theory names bonds.
- [low] [fixed] The pause button changed its label and its pressed state.
- [low] [fixed] The level slider announced numbers.
- [low] [fixed] The plan cited sections without lines.
- [medium] [open] The outcome is announced before slow models finish.
- [low] [open] Scrolling within 1.5 seconds of a control can announce the next chapter.
- [low] [open] A test comment says drawing code runs.
- [low] [open] Two published TP bridge reports are missing from the results list.
- [low] [open] The supply model holds or dissolves at the same 40% setting, depending on direction.
- [low] [open] One citation in the plan has no line.

## Reviewer report
Adversarial pass on 8a44e23..94d2420, by reading only (nothing run). No critical or high findings. One medium, five low. Paths are under /Users/ianderrington/git/ianderrington/epiphysics/.worktrees/story-page/.

**MEDIUM: screen-reader announcement comes before the outcome.** src/components/story/StoryStage.tsx:25-30
- The readout is spoken once, 1.5 s after a control is used. The comment says this is "after the model has responded".
- With normal motion, 1.5 s is about 45 ticks. Heat falls 3.5% per tick (models.ts:97-98), so a fully burning flame needs about 110 ticks (3.7 s) to go out.
- The user hears "No new wax. The loop is losing heat." and never "The flame is out." Copies likewise announces about generation 3 of 40.
- Story.test.tsx "announces the outcome of a control once" misses this. It mocks reduced motion, where 590 ticks run at once.

**LOW: scrolling can trigger a wrong announcement.** StoryStage.tsx:26-30
- The timer depends only on `acted` and reads `model.current` when it fires. If the active chapter changes within 1.5 s of a control use, the new chapter's readout is spoken. This contradicts the "Scrolling stays silent" comment.

**LOW: test comment overstates coverage.** src/components/story/Story.test.tsx:82-84
- It says "the page's own drawing code runs". The mocked ResizeObserver never fires, so `width` stays 0 and `paint()` returns at StoryStage.tsx:47. The `{}` context would throw if drawing ran. The stepping code is exercised; canvas drawing is not.

**LOW: results list is incomplete.** src/components/story/Story.tsx:114-121, chapters.ts:147
- "What has been run so far" / "Other published results" covers all seven pages in docs/experiments/results/. It omits two non-draft reports that docs/experiments/index.md links: tp_bridge_report.md ("Instrumentation, Results, and Readiness") and tp_bridge_public_validation_report.md, which reports real training runs. Add them or narrow the heading.

**LOW: supply model gives opposite outcomes at one slider value.** src/components/story/models.ts:244
- At 40% imports the internal loop tends to exactly the 0.6 threshold. Approached from above, it holds after a cut. Raised from the default 70% imports, it stays just under 0.6 while the readout rounds to 60%, then dissolves after a cut. The comparison predates this diff; the new "holds" branch keeps it.

**LOW: citation without lines.** docs/planning/story-page.md, last table row
- `persistence_reversal.md` has no line number there; the prediction is at line 104. CLAUDE.md asks for page and lines.

**Checked, no problem found**
- The chapter text, statuses, domain thresholds, energy values and four falsification claims match the cited theory passages.
- The six added result titles match their pages, and the "four planned experiments" claim matches index.md.
- The copies restart, time-axis labels, chance-loss readout and single wake effect read correctly.

## Full review report
Review of 8a44e23 (/story): no critical findings, 1 high, 6 medium, 7 low. I read the code and theory pages. I ran no tests or builds, and did not view the page in a browser. I did run models.ts in a throwaway scratch script, and "confirmed" below means that script showed it.

**HIGH**

1. **The copying-accuracy slider stops working, and Start again undoes the change.** `models.ts:278` returns for good at generation 40, about 19 s in.
   - After that, "Lower the accuracy and see how much of the gain is lost" (`chapters.ts:91`) does nothing.
   - `Story.tsx:50` resets accuracy to .98 on Start again, so the reader cannot rerun with a lower value.
   - With reduced motion, the 680-tick settle reaches generation 40 on arrival, so the slider does nothing once the chapter is active. Confirmed: 96% before and after moving accuracy to 0.
   - Fix: restart the run inside `copyModel` when `c.fidelity` changes.

**MEDIUM**

2. **Reduced-motion time charts are flat and mislabelled.**
   - `SETTLE` = 680 (`StoryStage.tsx:8`) exceeds `HISTORY` = 600 (`models.ts:8`), so the start is discarded while the axis still says "start".
   - A chapter change settles twice, because the effects at lines 22 and 23 both call `wake(true)`.
   - Confirmed: "original parts" is 0% across the whole chart, so the decline is never visible.
   - With motion on, "start" is also wrong after 20 s.
   - Fix: settle once per change, with fewer than 600 ticks, and relabel the axis once history rolls.

3. **"What has been run so far" shows one study of several.** `Story.tsx:113-115` renders two rows, both from the first-evidence-reader run.
   - `docs/experiments/results/` has seven pages. The other six are marked `draft: false`, including two decision comparisons, a retrieval probe and a dated delivery.
   - It also drops the source's qualifiers: "Six questions ran once", "the final acceptance process also failed", and "no accepted score" (`research-progress.json`, `scope` and `limits`). "5 answers included the required evidence" therefore reads better than the record.
   - Fix: render `progress.scope` and `limits`, title it as the first reader test, and link the other results.

4. **The supply model adds an unsupported claim.** `models.ts:258` says "The remaining loops are above the threshold, so they regrow", and the model regrows them to 100% within seconds.
   - `02_5_entity_interaction.md:76-80` says only that below P_min the core loops cannot be maintained. Line 194 says restoring a lost loop "takes years".
   - Fix: hold `own` steady above the threshold and say "so the entity can still maintain itself".

5. **The repair readout can contradict the outcome** (`models.ts:174`).
   - Wear 0 with repair 0 shows "Wear has caught up with repair. 100% of the bonds are intact." Confirmed.
   - With wear .8 and repair 1, 16 of 20 seeds dissolved within 100 s, while the readout says "Repair is faster than wear" until the last bond goes. The cited condition is repair ≥ internal entropy production (`02_5:70-72`).
   - Fix: handle wear = 0, and say a small ring can also be lost by chance.

6. **Two tests pass when the thing they name is broken** (`Story.test.tsx`).
   - Lines 35-42, "a control drives the picture": `getContext` returns null, so `wake` stays a no-op. The click passes only because it changes the active chapter and builds a new model. Deleting the `[controls]` effect (`StoryStage.tsx:23`) would not fail it.
   - Lines 26-33, "repeats the numbers and statuses": it checks that values exist, not which system they belong to, and checks only transition and domain names. Changing "Unsolved" to "Established" would pass.
   - Fix: mock a 2D context and change a control within the active chapter. Compare whole table rows, including status.

7. **Control outcomes are not announced.** The canvas is `aria-hidden` and the readout (`StoryStage.tsx:108`) is not a live region, so screen reader users hear nothing after using a control. Fix: add a visually hidden `aria-live="polite"` copy, updated shortly after a control change, not on every tick.

**LOW**

8. `models.ts:76`: the open chain restarts itself about every 5 s, beside text saying "nothing is left to start the next round" (`chapters.ts:19`). Stop it at the end, or label the repeat as a new push.
9. `Story.tsx:85`: the header "What sets the threshold" should be "Analogue of the minimum" (`02_5:82`, "P_min analogue"). Basal metabolic rate is the analogue, not the cause.
10. `Story.tsx:55`: "the same few parts: bonds, loops and repair". The theory's primitives are bonds and loops only (`01_5_causors.md:51,61`).
11. `chapters.ts:66,69-70`: the theory's keystones are bonds (`02_5:299`), but the controls remove dots. Say that removing a dot removes its bonds.
12. `Story.tsx:66`: the pause button changes both its label and `aria-pressed`, so it reads "Resume motion, pressed". Drop `aria-pressed`.
13. `Story.tsx:25`: the level slider announces 0 to 3. Add `aria-valuetext` (cells, people, firms, economy).
14. CLAUDE.md line 46 asks for page and lines in the commit or report. The commit and plan give sections only.

**Clean**
- **Provenance:** the energy values and their caveat, all four transition statuses, the prebiotic-chemistry status, the persistence-reversal status, the candle example, the Simon attribution, the religion layers, and "four planned experiments haven't been run" match their sources. The four "It fails if" entries are fair restatements.
- **CSS scope:** the `:has(.story)` rule matches only ancestors of the story, and it covers the body, main and wrapper divs that set `overflow-x: hidden`.
- **Effects and canvas loop:** observers, listeners and the animation frame are all cleaned up. The loop stops when hidden, off screen or paused.
