---
task: TASK-merry-walrus-atlas
branch: worktree-story-scroll
reviewed_patch_id: 479e27fc2884da2208a30b4fb00e1a05db6c2554
reviewer_model: opus
reviewer_agent_id: a16ae7d6ed74142c0
reviewer_output_sha256: 84d08c0998f5abfcbd8f7fc12c5c4cd85404df3d853edf389369c61c417abda1
author_session_id: ""
verdict: fixed
findings: { critical: 0, high: 2, medium: 3, low: 9 }
resolved: { fixed: 12, skipped: 1 }
skip_class: ""
skip_reason: ""
size: { files: 18, lines: 2069 }
review_scope: fix
full_review_commit: "9dbb64f"
full_reviewer_agent_id: "a98aab0ae7a855648"
full_reviewer_output_sha256: b9aeec2dcc81ee4916689f96f3cef106682d32cf97124815747e547868af2893
---
## Conclusion
Ready to land: yes
One full review at 9dbb64f and one review of the fixes at 52d3d8e. The second high finding and one low finding are fixed in a commit of 17 changed lines after this record, which no reviewer has read. Two earlier full reviews, at 02a1a64 and 3a74555, were fixed before 9dbb64f.

## Checks run, and what each covered
With the small commit applied: jest over src/components/story and src/components/home, 37 tests passed, including one that holds a label steady while its neighbor leaves. The type check reports no error in the story or home files. Lint was clean at 52d3d8e. Headless Chrome captures in the middle of nine scene changes, forward and backward, at 1440x900: no console error. Wheel scrolling on the real GPU at 52d3d8e: 95 percent of frames at 17 ms, worst 33 ms.

## Not verified
A production build, other browsers, and a real screen reader. Phone and landscape layouts were last captured before the fade changes. Nothing was pushed or deployed.

## Findings
- [high] [fixed] Connecting lines vanished in one frame at most scene changes.
- [high] [fixed] Labels that stay dimmed and came back when a neighboring label left. Fixed in the small commit after this record.
- [medium] [fixed] The names of two curves printed over each other during scene changes.
- [medium] [fixed] Globe and network lines changed brightness in one step.
- [medium] [fixed] The company line dropped the condition its source gives.
- [low] [fixed] The first glide frame could step backwards.
- [low] [fixed] Part links briefly showed the scene before their target.
- [low] [fixed] Pointer drift depended on the refresh rate.
- [low] [fixed] The random start positions were dead code.
- [low] [fixed] A curve label swapped the theory's term, coupling.
- [low] [fixed] The planning doc named old chapters and theme colors.
- [low] [fixed] Leaving lines stretched while their dots flew apart. Fixed in the small commit after this record.
- [low] [open] No plain drawing if WebGL opens but its program fails to link. The captions still show.
- [low] [skipped] Two visitor lines changed beyond the quoted request, reason: both move closer to their cited pages, and the owner is told of them.

## Reviewer report
Reviewed 9dbb64f..worktree-story-scroll (one commit, 52d3d8e, 6 files). Totals: 0 critical, 1 high, 0 medium, 2 low. The high finding is a visible flicker this diff adds. It should be fixed before landing.

I read the code and ran one arithmetic trace of `fade()` and the dot spring in the scratchpad. I ran no tests, build or browser, and edited nothing.

## Findings

### [high] When one label leaves, every label that should stay blinks out and back
**Where:** `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/story-scroll/src/components/story/Stage.tsx:88-95`, called for labels at line 140.

**Evidence**
- The default strength is `(_, leaving) => leaving ? 0 : 1`. It is applied to every wanted item, including those already fully shown, not only to new ones.
- The doc comment says "New words wait until old ones are gone". The code also fades out existing words that are still wanted.
- In the base version, wanted labels only ever rose or stayed at 1, so this is a regression.

**Failure**
- The last scene, `known` (`scenes.ts:358-377`), always shows five level names. It adds four status labels as `t` passes about .25, .42, .58 and .75 (`if (shown > .5) labels.push(...)`, line 373).
- Scroll back up through that scene and each status label leaves in turn. Each time, Physics, Chemistry, Biology, Psychology, Institutions and the remaining statuses all fade out together and return.
- My trace of the committed `fade()` with one label kept and one leaving, at 60 fps: the kept label goes 1.00 → 0.04 in 16 frames, then takes about 27 more to return to 1.00. That is about 0.7 s per blink, up to four blinks on the way up.
- Small up and down scrolls around one threshold trigger it again.
- The owner asked for cleaner transitions, and the function's own comment promises nothing "flickers".

**Why the tests miss it:** both `fade` tests (`scenes.test.ts:80-102`) only ever want one key at a time. No test keeps one label while another leaves.

**Direction:** apply the wait only to items not yet visible, or only when the scene changes. A test should hold `['a','b']`, then want `['a']`, and assert `a` stays at 1. A simple "is it already shown" check needs care: a new item that has started to rise must not be treated differently from one frame to the next.

### [low] Lines from the old scene now stay visible while their dots fly apart, and the comment says they do not
**Where:** `Stage.tsx:171-176`

**Evidence**
- Before, drawn strength was `alpha * shown * min(home[a], home[b])` for every line, including leaving ones. A line vanished once either dot was more than about .17 units from its target.
- Now the `home` limit applies only to wanted lines, through `strength`. A leaving line fades at a fixed .06 per frame wherever its dots are.
- The comment at line 171, "A line shows only as far as both its dots have arrived", is no longer true for leaving lines. It is also not strictly true for wanted lines, which can lag the limit on the way down.

**Failure**
- Scroll up from Molecule into Atom. Bonds at alpha .9 take 15 frames to fade.
- By frame 8 they are still at about .42, and by the spring formula their lead dots have covered 20-46% of the way to unrelated positions. Bonds are drawn as stretching streaks.
- Network (up to 195 lines, .5 for the lit ones, about 9 frames) does the same more briefly.

**Not verified:** whether this looks worse than the old one-frame disappearance, which the commit meant to fix. Screen captures at the Molecule → Atom and Network → Cell or Flame boundaries would settle it. At minimum the comment needs correcting.

### [low] Two visitor-facing wording changes go beyond the quoted request
**Where:** `script.ts:29` and `script.ts:31`

**Evidence**
- The heredity curve name changes from "fit with its surroundings" to "coupling to its surroundings".
- The company line changes from "Unless it loses the few people it depends on." to "Unless what they know leaves with them."
- The quoted request covers cleanup and transitions. The commit title covers only line easing and curve names, though the body does explain both edits.

**Provenance is good.** I opened both cited pages:
- `persistence_reversal.md` 102 says a company with "no knowledge management will fail when key people leave".
- `01c_thermodynamic_emergence_of_life.md` 183-200 uses "coupling" throughout.
- Both edits are closer to their sources than the old text, as the repo's CLAUDE.md asks.

**Consequence:** the owner could see changed copy without being told. Name both edits in the report to them. I do not recommend reverting.

## Checked, no fault found
- **`glide` landing .3 short instead of .8:** part links land at start + .35, so a long forward jump now arrives inside the target scene and no longer flashes the previous one. Backward jumps also stay inside the target scene. The test values match.
- **`Math.max(0, …)` in `Story.tsx:25`:** correct guard for a frame timestamp earlier than `performance.now()`. The loop continues on a zero step.
- **Removed random start positions (`Stage.tsx:114`):** safe. The first paint always takes the `jump` path, which sets `px` and `py` before they are read.
- **Mouse drift:** now independent of frame rate, and equal to the old value at 60 fps.
- **Moving `fade(lines, …)` below the dot loop:** needed, because it reads the current frame's `home`. The buffer is sized after the fade, so its length is right.
- **Reduced motion (`jump`):** leaving items are deleted and wanted items go straight to full strength for lines, labels and curves.
- **Curve names:** at most one is wanted at a time, so the wait works there. The flicker affects labels only.
- **Settling time:** the 2000 ms window covers the longer wait-then-fade sequence (about 46 frames).
- **Planning doc edits:** they match the code.
- **Callers:** I found no use of `fade` or `glide` outside `Stage.tsx`, `Story.tsx` and `scenes.test.ts` in the files I read. My wider search of `src` failed on a shell glob error, so other callers are not ruled out.

## Also noted
- `doc-validation.log` is untracked in the worktree root. It is validation output, not part of the diff, and should not be committed.

## Full review report
Review of `git diff 57f4d08 worktree-story-scroll` (tip 9dbb64f). I read the diff and the cited theory pages. I ran no tests, build or server, so visual effects are derived from the code, not seen on screen.

**Counts:** 0 critical, 1 high, 3 medium, 7 low.

All files are in `/Users/ianderrington/git/ianderrington/epiphysics/.worktrees/story-scroll/src/components/story/` unless a path is given.

## High

**1. Connecting lines still vanish in one frame at most scene changes, so the line fade has almost no effect.** `Stage.tsx:151`, `:171`
- Line strength is `e.alpha * shown * Math.min(home[e.a], home[e.b])`.
- `shown` fades over about 17 frames. `home` is not eased. It is recomputed each frame as `max(0, 1 - distance * 6)`, measured to the dot's target in the **current** scene.
- When the scene or level changes, targets move in one frame. Any dot whose new target is more than 0.167 units away gets `home = 0` at once. Its line drops from full to zero while `shown` is still about 0.94.
- Failure cases, scrolling forward:
  - network to cell (about 195 links)
  - heredity to body (36 rungs)
  - inside `levels`, people to firms at t = .4 (180 limb lines)
  - `levels` to energy (195 globe lines)
- Scrolling back does the same, for example cell to network while the membrane is intact.
- This contradicts the comments at `:87` ("nothing appears or vanishes in one frame") and `:113`. It is also the owner's complaint ("transitions between are anot all perfect").
- The test at `scenes.test.ts:80` covers only `fade()`. It never covers the final strength, so it passes with this fault.
- Direction for a fix: apply `home` only to lines fading in, or ease it like `alpha` and `size`.

## Medium

**2. Curve names overlap during six scene changes in a row.** `Stage.tsx:138`, `:183`, `:193`
- The old and new curves cross-fade, and both names are drawn at the same point (`inset, floor + 16`).
- Fade-out is .06 per frame and fade-in is .035. At frame 10 the old name is at about .40 and the new one at .35.
- Failure: "heat" and "joined up" print over each other for about 280 ms. The same happens at network/cell, cell/heredity, heredity/body, body/company and company/country.
- The CSS avoids this for the story lines (`Story.module.css:20`, "so two never overlap"). The canvas text does not.
- It does not occur on short landscape screens, where curves are not drawn.

**3. Some lines change brightness in one step inside a scene.** `scenes.ts:333`, `scenes.ts:158`, `Stage.tsx:90`
- `fade()` eases only `shown`. It replaces `item` each frame, so a change in `edge.alpha` appears at once.
- Globe: a line's alpha switches between .07 and .28 as its dot passes the edge of the sphere. Lines flicker by a factor of 4 as the reader scrolls through "Firms make up an economy."
- Network: when a cluster joins the largest group, all its links go from .16 to .5 in one frame, while its dots ease.

**4. The company line drops the condition its source gives.** `script.ts:31`
- The page says "The institution stays. Unless it loses the few people it depends on."
- `persistence_reversal.md:102` says a company "with excellent technology migration but **no knowledge management** will fail when key people leave". Its general claim is that the least-repaired part decides, whatever that part is.
- The visitor reads a flat claim that losing key people ends an institution. CLAUDE.md requires a reviewer to compare the words and says a loose fit is not support.
- The test regex `/persists[^]*key people leave/` (`Story.test.tsx:76`) skips the condition, so it cannot catch this.
- A wording change on the page is the owner's choice.

## Low

**5. The first glide frame can step backwards.** `Story.tsx:25`, `:32`
- `last = performance.now()` is set in the scroll handler. The next animation-frame timestamp is the frame's start time, which is normally earlier, so `time - last` is negative.
- `Math.min(50, …)` has no lower bound, and `glide` then moves away from the target (about 1.8% of the gap at -3 ms).
- From the very top, progress goes below 0. `drawnAt` then becomes negative, and `Stage.tsx:131` reads that as "first paint" (`drawnAt < 0`) and snaps every particle into place on the next frame. It is most noticeable with Page Down.
- Fix: clamp to `Math.max(0, …)`, and do not use a negative position as the reset marker.
- The glide test uses only a fixed 16.7 ms step.

**6. Part links briefly show the wrong scene.** `Stage.tsx:34`, `Story.tsx:42`
- A jump of more than 3 screens lands .8 before the target, but the anchors sit only .35 into a part.
- From the top, "Survive" (7.35) lands at 6.55 in the network scene, "Grow" (16.35) at 15.55 in country, and "Test" (22.35) at 21.55 in energy.
- Dots start forming that scene, then switch about 140 ms later. It also records two scenes in quick succession on the main thread.

**7. Pointer drift depends on the refresh rate.** `Stage.tsx:143`
- `mouse.sx` and `mouse.sy` move by a fixed .05 per frame. Every other easing uses `step`. On a 120 Hz screen the drift runs twice as fast.

**8. No fallback if the WebGL program fails to link.** `Stage.tsx:69`
- `brush` returns null, so the dots stay blank for the whole story and only the canvas text and page text show. The 2D fallback is used only when `getContext('webgl')` returns null.

**9. The initial scatter is dead code.** `Stage.tsx:110`
- The random `px` and `py` start values are always overwritten, because the first paint always has `drawnAt = -1` and snaps to the targets.

**10. A curve label swaps the theory's term.** `script.ts:29`
- "fit with its surroundings" stands for the page's "coupling" (`01c_thermodynamic_emergence_of_life.md`, section 4.2). CLAUDE.md says to use each page's own terms.

**11. The planning doc is partly out of date.** `docs/planning/story-page.md:38`, `:44`
- It still says sources are linked "in each chapter" and that the drawing uses "theme colors". Chapters are gone, and the colors are now fixed in `Stage.tsx:9` and the CSS.

## Checked, no fault found

- **Provenance:** apart from findings 4 and 10, the scene lines, the energy table, the minimum-power table, the transition statuses and the "It fails if" texts match their cited pages. 500,000 / 0.5 is 1,000,000, as claimed. I matched all seven result page titles to `docs/experiments/results/`, except that I did not open the two TP Bridge pages. I did not verify "four planned experiments haven't been run".
- **Old mechanism:** `chapters.ts`, `models.ts`, `StoryStage.tsx` and `LineChart.tsx` are gone, and no source file imports them. The remaining mentions are in an old review record. No link to `/story` remains in `src`, and `/story` redirects to `/`.
- **Owner's other requests:** no disclaimer shows during the story, scroll position is eased, and reduced motion skips the easing.
- **Cleanup:** listeners, observers, timers and frames are all released on unmount. Drawing stops when the story is off screen or the tab is hidden.
- **Headings:** the home page has one h1, now in the story.

An untracked `doc-validation.log` sits in the worktree root. It is not part of the diff, so keep it out of the commit.

**Recommendation:** fix finding 1 before landing. Findings 2, 3 and 5 are small and concern the same request about smooth transitions.
