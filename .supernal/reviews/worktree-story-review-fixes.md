---
task: TASK-royal-penguin-valley
branch: worktree-story-review-fixes
reviewed_patch_id: 0dec21c863a67d9e7444be54f7797f0a35d95eda
reviewer_model: opus
reviewer_agent_id: a421e4a5ea68d1fa4
reviewer_output_sha256: c7a0fe9f9a31e5d7d68e5c685c6ec76c021828de6561b1f5529350f4f0c9de9e
author_session_id: "d33a9e42-d891-4899-b79d-bf0c05ec111e"
verdict: fixed
findings: { critical: 0, high: 0, medium: 1, low: 2 }
resolved: { fixed: 2, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 9, lines: 108 }
review_scope: full
---
## Conclusion
Ready to land: yes
The reviewer read commit 0e5f028. Its fixes are in f782468 (about 16 changed lines), which no reviewer has read.
This branch itself fixes findings from an earlier review of all unpushed site changes, d598d09 against origin/ian-dev (agent a649ca3d6e85a8903): no critical or high finding.

## Checks run, and what each covered
At f782468: jest over src/components, src/config and src/app, 108 tests passed. No type error in the changed files. Lint is clean.
At 0e5f028: the production build passed, and Chrome captures of the served build at 1440x900, 844x390 and 390x844 showed the changed scenes with no console error. A returning visitor who opens /story or /#survive stays on the story.

## Not verified
The build and captures were not repeated at f782468. Safari, Firefox, a real phone and a real screen reader were not used.

## Earlier review: left as they were
- "Each copy keeps what the last one gained": kept. 01c_thermodynamic_emergence_of_life.md says "each generation begins where the previous generation's thermodynamic optimization ended".
- The dots keep moving with no pause control: the owner asked for that control to be removed. The system's reduced motion setting still stops them.
- If WebGL starts but its shaders fail to link, no dots show: not reproduced, and the text still shows.

## Findings
- [medium] [fixed] Chart names were narrowed on ordinary laptops too. They are now narrowed only below 620 px of height.
- [low] [fixed] The /story redirect had no test.
- [low] [open] Stage tests: context recovery now checks that the loss event is held. The WebGL path itself still has no test, and listeners are tracked by name only.

## Reviewer report
Review of 0e5f028: nothing critical or high. There is one medium visual side effect and two low findings. The helix fix and the navigation fix are correct. I ran no tests, builds or browser.

**1. MEDIUM: the chart name is also squeezed on ordinary laptops, not only on "a phone held sideways"**
- **Where:** `src/components/story/Stage.tsx:182` and `src/components/story/scenes.ts:407`
- **Input:** the energy scene in a 1280x720 viewport. Any wide layout under roughly 900px tall is affected.
- **Cause:** `fit: .35` is set for every wide layout, and Stage applies it without checking `low`. The font is 15px there, not 10px.
- **Evidence:** I computed widths from the repo's Inter 600 font file and Stage's `unit` formula. "Natural gap" is the smallest space between neighboring names with no squeezing.

| Viewport | "Climasphere" drawn at | "Mammals" drawn at | Natural gap |
|---|---|---|---|
| 1920x950 | 100% | 100% | 40-43px |
| 1440x780 | 85-87% | 100% | 20-23px |
| 1280x720 | 78-81% | 100% | 13-16px |
| 1366x650 | 71-73% | 92-95% | 6-8px |
| 1280x600 | 65-67% | 85-88% | about 0-2px |
| 844x390 (sideways phone) | 64-65% | 83-85% | about -1 to 0px |

- **Effect:** at 1280x720 and 1440x780 the names never collided, so the squeeze only makes one label look narrower than its neighbors. The commit message ("drawn narrower on a phone held sideways") does not mention this. It also says "the long name", but "Mammals" is squeezed on phones too.
- **Smallest fix:** apply the limit only where names would touch, for example `l.fit && height < 620 ? l.fit * unit : undefined`. Gating on `low` alone (height under 500) matches the commit message, but leaves names nearly touching at heights of about 500-600px.

**2. LOW: the new Stage test passes with some of the behavior it covers broken**
- **Where:** `src/components/story/Stage.test.tsx`
- **Context recovery:** delete `e.preventDefault()` from `lost` (`Stage.tsx:217`) and "draws again once it is back" still passes, because the test fires `webglcontextrestored` by hand. In a real browser, without `preventDefault()` the context is never restored and the canvas stays blank. Fix: dispatch the loss event with `{ cancelable: true }` and assert `event.defaultPrevented`.
- **WebGL path:** the loss and recovery run only on the 2D fallback pen (the `getContext` mock returns null for webgl). WebGL re-creation is not exercised.
- **Cleanup:** listeners are tracked by event name only. Removing with a different function, or from the wrong target among those spied on, still counts as cleaned up. The current cleanup code is correct by reading. Fix: key on target, name and handler.

**3. LOW: two of the visible fixes have no test**
- Reverting `/story` to `redirect('/')`, or removing `fit` or the fourth `fillText` argument, fails none of the tests in this commit. The SiteResume test covers only `/#survive`.
- Smallest fix: one assertion that StoryPage redirects to a URL with a hash.

**Behavior to know, not a defect:** opening `/story` or `/#survive` now stays on the home page, so SiteResume writes `ep_last_path=/`. The visitor's earlier resume point is lost, and their next plain visit to `/` stays home. That matches the existing rule for deliberate visits home.

**Checked and found sound**
- **Handedness:** x = cos a, y up, larger and brighter means nearer (z = sin a). With `a` falling as y rises, the front strand climbs left to right, which is right-handed. The old sign was left-handed. The time term only spins it.
- **Handedness test:** it compares points on the same strand, stays in the near half, and would fail with the old sign.
- **Other DNA:** the polymerase scene is already right-handed. The small DNA in the cell has no depth cue, so it has no visible handedness.
- **`/story` redirect:** Next 15.5.29 puts the redirect URL in the `Location` header unchanged, so the hash reaches the browser.
- **`#story` landing:** `main` has padding equal to the header height, so the jump scrolls about 64px. Story progress is still 0 there, so the opening title shows. I found no duplicate `story` id in `src`.
- **Navigation:** a fresh `/` with a saved path still resumes. A fresh or reloaded `/#part` stays. In-page hash links do not change `pathname`, so the effect does not rerun. Client-side Home clicks and Back to `/` are still treated as internal. A bare `/#` has an empty hash and still resumes, as before.
- **ReadingMemory:** it also reads these cookies, but it is only mounted through `CollectionFloatingTools`, not on the home page.
- **Labels without `fit`:** they pass `undefined` to `fillText`, which counts as no limit. The upright phone layout sets no `fit`, so it is unchanged.

**Not checked:** real browser rendering, deployed Vercel behavior, back-forward cache and scroll restoration in practice, whether the test suite passes, and the science content outside this diff.
