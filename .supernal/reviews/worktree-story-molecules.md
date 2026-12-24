---
task: TASK-clever-viper-comet
branch: worktree-story-molecules
reviewed_patch_id: 697bfeebaa94079efd137b1dca9864c7778f3864
reviewer_model: opus
reviewer_agent_id: afbc4c9c8f005687d
reviewer_output_sha256: c34618edce614364f343a2b077c6059f1e7a08713cb16da4ad16c734505bf99d
author_session_id: ""
verdict: fixed
findings: { critical: 0, high: 0, medium: 7, low: 11 }
resolved: { fixed: 15, skipped: 1 }
skip_class: ""
skip_reason: ""
size: { files: 20, lines: 512 }
review_scope: fix
full_review_commit: "b7e8c80"
full_reviewer_agent_id: "a83718f5e5bfeb903"
full_reviewer_output_sha256: 190b9f7d6c15941835838eb086845872f8c3a6d6e204c5499d9441d861aafdf3
---
## Conclusion
Ready to land: yes
One full review at b7e8c80 and one review of the fixes at 147c69f. The findings of the second review are fixed in a commit of at most 20 changed lines after this record, which no reviewer has read.

## Checks run, and what each covered
jest over src/components, src/config and the layout test: 101 tests passed before three one-line touch-ups, then 44 passed over story, home and config at 147c69f. The type check, run before those touch-ups, reports no error in the changed folders. Lint is clean. Headless Chrome captures of the new scenes, the transitions between them, the home page and all five example steps, across desktop, phone and phone landscape: no console error and no sideways overflow on the example page.

## Not verified
A production build, other browsers, a real screen reader, and dark mode on the example page. Nothing was pushed or deployed.

## Findings
- [medium] [fixed] In the cell, new RNA came from RNA and new ribosomes from ribosomes, with no names.
- [medium] [fixed] The DNA, RNA and Ribosome labels jumped across the screen.
- [medium] [fixed] The RNA polymerase scene cited a line about DNA copying.
- [medium] [fixed] The source test hid that gap.
- [medium] [fixed] The example's dots carried meanings the picture did not show.
- [medium] [fixed] The picture gave A and B different halves of the evidence. Fixed in the small commit after this record.
- [medium] [fixed] Visitors were not told that the source link covers only the general path. Fixed in the small commit after this record.
- [low] [fixed] A heading promised reasons and gave instructions.
- [low] [fixed] The example picture turned forever with no pause.
- [low] [fixed] Three pages still called the example an introduction.
- [low] [fixed] The planning doc did not list the two new scenes.
- [low] [fixed] New molecules were faint while they left their source. Fixed in the small commit after this record.
- [low] [fixed] The guide named A and B before they appear. Fixed in the small commit after this record.
- [low] [fixed] Step 4 faded A without saying why. Fixed in the small commit after this record.
- [low] [skipped] The RNA and protein are not to scale, reason: the scene is a drawing, and the planning doc says so.
- [low] [open] The label test repeats the key rule and does not run the code in Stage.
- [low] [open] No test covers the shapes in the example picture.
- [low] [fixed] The picture moved when the A and B list appeared. Fixed in the small commit after this record.

## Reviewer report
Review of `git diff b7e8c80 147c69f`, report only. No repo file was edited.

**Findings**

- [medium] src/components/home/RepresentationLattice.tsx:13-26 with research-stages.ts:4,7. The picture splits the evidence between A and B. Step 1 says each dot is "one saved task or message". Step 2 then sends dots 0-41 to A and dots 42-83 to B, so each description covers a different half. This contradicts the page's "Two descriptions of the same team" and step 4's "Give methods the same questions and evidence". A also counts messages as open tasks, and B's links join tasks or messages, not people ("who is waiting on whom"). Fix: draw the full set on both sides (duplicate the dots as they separate), and either make every dot a task or reword the captions.

- [medium] src/components/story/script.ts:27 with Story.test.tsx:68. The visitor's source link for "RNA polymerase reads DNA and builds RNA" goes to `persistence_reversal.md` line 83. That line says only "Cell (DNA → protein → maintenance)" and mentions neither RNA nor polymerase. The planning page admits the gap, but visitors are not told. The test "cites lines that say what each scene shows" passes by matching the general path. The scene is the owner's request, so keep it. Fix: use the existing `note` field to say this step is standard biology and the link covers only the general path.

- [low] src/components/story/scenes.test.ts:40-48. The label test does not protect the `Stage.tsx:137` fix. It recomputes `id ?? text` itself, so reverting Stage to `l.text` stays green. It also checks only the wide layout and only x. Fix: test the key Stage uses through a shared helper, and add `tall`.

- [low] src/components/story/scenes.test.ts:49-54 with scenes.ts:203-207. The origin test reads frame 84, where every new molecule has alpha 0. Position and alpha share the same easing. By my calculation, the first new RNA is at alpha 0.38 when it is already about 0.23 units from the DNA, so "leaves the DNA" is faint. The ribosome-from-protein start is untested. Fix: raise alpha before movement, and assert on a visible frame.

- [low] src/components/home/ResearchOverview.test.tsx:6. The lattice is mocked, so "moves the picture" proves only that a prop changed. No test covers the rewritten geometry, links or A/B split. Fix: export the shapes and links and test them.

- [low] src/components/home/ResearchOverview.tsx:47. The guide says "A is on the left, and B is on the right", but step 1, the default view, shows one unsorted cloud with no A or B. Fix: "From step 2, compare…".

- [low] src/components/home/RepresentationLattice.tsx:60. Step 4 fades A to 25% with no explanation in the caption. It can look discarded, yet step 5 keeps it as the baseline. Fix: explain it or drop the fade.

- [low] src/components/home/ResearchOverview.tsx:54. The A/B list is absent at step 1 and appears at step 2. The panel grows, and the centered grid can shift the picture. Fix: reserve the space.

**Counts:** critical 0, high 0, medium 2, low 6.

**Checked**
- The full diff, `Stage.tsx`, the page CSS, CLAUDE.md content rules and the planning page.
- Cited lines `persistence_reversal.md` 49, 50, 83 and `01_5_causors.md` 285. Line 285 supports protein synthesis and the shared loop, but names no ribosome or RNA.
- Label positions, by running scratch copies of `scenes.ts` and `evidence.ts` outside the repo. No label with a stable id jumps on wide or tall layouts, and no wide cell label sits on a dot at the final frame.
- Lattice code read for reduced motion, theme redraw, cleanup and canvas bounds: no defect found.
- "Five-step example" wording matches across README, navigation, about page and metadata.

**Not checked**
- No browser render, so contrast, layout shift and the look of the scenes are inferred from code.
- No tests, build or type check run, as instructed.
- Citations for scenes this diff did not change.

## Full review report
Review of f8de3c8..b7e8c80. Code reading only, nothing rendered.

**Findings**

- [medium] src/components/story/scenes.ts:204, in the cell phase each new item starts at an earlier item of the same kind (`from = spots[k % 2 * 3 + kind]`). RNA appears to split from RNA, and ribosomes to bud from ribosomes. This contradicts the comment at :176 ("each kind helps make more of the others") and the visitor line "those proteins help make even more molecules". That interaction is what the owner asked for. No polymerase is shown and nothing is labelled (`labels` is empty). Fix: start RNA at the DNA and proteins at a ribosome, and label the parts.
- [medium] scenes.ts:165 and :196, the "DNA", "Ribosome" and "RNA" label positions flip on `at > 0`. `fade()` in Stage.tsx keys labels by text and replaces the position at full opacity, so they jump across the screen mid-scene. "RNA" can also jump between the two scenes. The owner already complained of "jerky". Fix: use fixed positions, or key by text plus side so the old label fades out.
- [medium] src/components/story/script.ts:27-28, both scenes cite `01_5_causors.md` 285. That line says only "DNA copying, protein synthesis, and cell division". It never mentions RNA, polymerase or ribosomes, and DNA copying is replication, not transcription. I found no page in `docs/` that describes either machine. The visitor source link therefore overstates support. The owner's request covers the picture, not the citation. Fix: cite `persistence_reversal.md` 83 (DNA → protein → maintenance) for the general idea, and add a sourced theory sentence or state the gap.
- [medium] src/components/story/Story.test.tsx:68, "cites lines that say what each scene shows" passes for polymerase by matching "DNA copying, protein synthesis", which hides the gap above. Fix: require transcription/RNA wording once a source exists.
- [medium] src/components/home/research-stages.ts:7-13, the new dot captions give meanings the picture lacks. "Four lines": adjacent rows in RepresentationLattice.tsx stage 2 cross (spacing .32, the wave difference reaches .47), and links join any dots closer than .47, across rows too. "Held against one outcome": the ring shows no outcome. Neither grouping is tied to A or B, yet the guide says to watch the dots. This may repeat "i don't understand that". Fix: draw A and B, or call the dots decorative and drop that guide step.
- [low] src/components/home/ResearchOverview.tsx:52, "Why this step matters" heads text that mostly says what to do ("Record a probability, deadline…"). Fix: rename it "What to do in a real test", or write reasons.
- [low] RepresentationLattice.tsx:55, the `/overview` picture now rotates forever beside text, with no pause except the OS setting (WCAG 2.2.2). The owner asked to remove the control, so do not restore it. Fix: stop rotating once the dots settle. The story's drift has the same issue.
- [low] scenes.ts:177-190, 48 RNA units build an 88-unit protein. Real ratio is three RNA units per amino acid. Fix: shorten the protein or note that it is not to scale.
- [low] Stale descriptions: src/app/about/page.tsx:23 ("Start with the overview"), README.md:9 and docs/home/content.yaml:7 ("five-step introduction"). "Start here" now opens a worked example.
- [low] docs/planning/story-page.md, the rules list of scenes with no computed outcome omits polymerase and ribosome, and the inventory still lists "pause".

**Counts:** critical 0, high 0, medium 5, low 5.

**Owner's words:** the polymerase, the separate example page and the guide are present. "Molecules work with other molecules" is only partly met (first finding).

**Checked:** full diff, story and home components, CSS, cited line 285, repo search for RNA terms, `/overview` references. I found no leftover uses of the removed kiosk, pause or network code.

**Not checked:** rendering, phone layout, contrast, frame rate, tests, build, types. The label and line-crossing findings come from the code and arithmetic, not a screenshot.
