---
task: TASK-clever-viper-comet
branch: worktree-story-molecules
reviewed_patch_id: 4170bf0b67cd3d469bc229174a2ae706bdc46b39
reviewer_model: opus
reviewer_agent_id: a6d4c5a8c33e93483
reviewer_output_sha256: bc8b2f069e9096461455a2a6482a2291bd2f3b610a75f6a85af0214704ec205a
author_session_id: ""
verdict: fixed
findings: { critical: 0, high: 0, medium: 2, low: 5 }
resolved: { fixed: 4, skipped: 1 }
skip_class: ""
skip_reason: ""
size: { files: 20, lines: 514 }
review_scope: full
---
## Conclusion
Ready to land: yes
One full review of the whole branch at f99aa9e. Its fixes are in a commit of at most 20 changed lines after this record, which no reviewer has read. Two earlier reviews, at b7e8c80 and 147c69f, were fixed before f99aa9e.

## Checks run, and what each covered
At f99aa9e: jest over src/components, src/config and the layout test, 101 tests passed. The type check reports no error in the changed folders. Lint is clean. Headless Chrome captures of the new scenes, the transitions between them, the home page and the example steps, across desktop, phone and phone landscape: no console error and no sideways overflow on the example page.

## Not verified
A production build, other browsers, a real screen reader, and dark mode on the example page. Nothing was pushed or deployed.

## Findings
- [medium] [fixed] On a phone, Next step sat below the text it changes. Fixed in the small commit after this record.
- [medium] [fixed] The cell showed no RNA polymerase on its DNA. Fixed in the small commit after this record.
- [low] [open] No test covers the shapes in the example picture.
- [low] [open] Keyboard focus is lost at step 1 and step 5, as before this change.
- [low] [fixed] The example used people in one place and tasks in another. Fixed in the small commit after this record.
- [low] [skipped] No page in docs names ribosomes, reason: the owner asked for molecules that work together to make more, the visitor note says it is standard biology, and the owner is told.
- [low] [fixed] A test title claimed one unit per frame. Fixed in the small commit after this record.

## Reviewer report
**Findings (f8de3c8..f99aa9e, reviews excluded)**

- `[medium] src/components/home/ResearchOverview.tsx:52-56`, "Next step" sits below the picture, and at 800px or less the grid is one column (text, picture, buttons). By my estimate from the CSS (not rendered), at 390px pressing Next changes text about a screen above the button, so the visitor sees only the picture and caption change. The removed home box kept its text between picture and buttons. This page is meant to fix "I don't understand that". Fix: on narrow screens put the picture first, or put Previous/Next above the grid.
- `[medium] src/components/story/scenes.ts:200-216`, the cell half does not draw the line "those proteins help make even more molecules" for RNA. New RNA leaves bare DNA with no polymerase present. Dots 136-215 are the violet polymerase, then become the violet ribosome, so the two can read as one machine. Owner's words: "those molecules work with other molecules". Fix: keep a small labelled RNA polymerase on the cell's DNA, or give the two machines different colors.
- `[low] src/components/home/RepresentationLattice.tsx:13-32`, the canvas was rewritten, but its only test (`ResearchOverview.test.tsx:6`) mocks it. Nothing checks "both sides show the same tasks", one link per task, or that only B changes at step 5. Fix: export the shapes and links and assert those.
- `[low] ResearchOverview.tsx:56`, focus is lost at both ends. At step 5 the Next button is replaced by a link; at step 1 Previous becomes disabled. Older behavior, but now the main control. Fix: move focus to the step heading.
- `[low] src/components/home/research-stages.ts:7`, the example says B maps "who is waiting on whom" (people); the caption says it links each task to the one it waits on (tasks). Fix: use one unit.
- `[low] src/components/story/script.ts:28`, no page in `docs/` names ribosomes, and the owner named only RNA polymerase. CLAUDE.md says to leave out unsupported claims. The visitor note and `story-page.md:87` disclose this, so it needs the owner's acceptance, not a hidden fix.
- `[low] src/components/story/scenes.test.ts:28-31`, the title says "one more unit at a time", but the assertion allows two per frame. Fix the title or the bound.

**Counts:** critical 0, high 0, medium 2, low 5.

**Owner's words:** RNA polymerase is in the diagram. The example is on its own page with a guide. "Even more molecules in a cell" is partly met (second finding).

**Checked**
- Whole diff, plus Stage, Story, script, overview page and CSS.
- `persistence_reversal.md:83` and `01_5_causors.md:285` support the general claims, and the visitor notes describe their limits correctly.
- The second ribosome line starts as the cell scene starts.
- Label geometry, calculated in a scratch copy at 1440x800 and 390x844: no labels overlap or leave the screen. In the cell, 3 to 4 dots sit under the RNA, Ribosome and Protein labels.
- No remaining source references to the removed network scene, pause control or home box styles.
- Always-moving dots now stop only through the system reduced-motion setting. The owner asked for that, so it is not counted.

**Not checked:** no browser rendering, screen reader, color contrast measurement, tests, build or type check. I did not open cited pages for unchanged scenes.
