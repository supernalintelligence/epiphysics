---
task: TASK-faithful-panther-dune
branch: worktree-resume-click-stop
reviewed_patch_id: f65a10c3982b26715c8e4ab1bee71a3f86d23603
reviewer_model: sonnet
reviewer_agent_id: a245dd07406e68cde
reviewer_output_sha256: f7856914e88e34df96c60e35a748ae2c27a970dfb347c4e8b6d45c1b5d8cdf8c
author_session_id: "d33a9e42-d891-4899-b79d-bf0c05ec111e"
verdict: fixed
findings: { critical: 0, high: 0, medium: 0, low: 4 }
resolved: { fixed: 4, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 5, lines: 42 }
review_scope: full
---
## Conclusion
Ready to land: yes
The reviewer read 2512281 and 5c1b081. The last commit changes two lines of layout to fix the reviewer's last two findings; the author checked it, the reviewer did not read it.

## Checks run, and what each covered
The production build of the final code passed. In Chrome the opening words were measured at nine sizes from 320x480 to 1440x900: they stay on the screen and clear of the links. Before the new words were added, 12 phone runs of the home link opened home at the top, ten returns came back to the same pixel, and the story error did not appear. 25 tests in the two affected files pass; the new ones fail without the fixes. Lint is clean.

## Not verified
Safari, Firefox, a real phone and a real screen reader were not used. The older React error 418 still appears on some loads.

## Findings
- [low] [fixed] The story test left its resize listener on the window.
- [low] [fixed] Clicks that a menu keeps to itself did not end the automatic return.
- [low] [fixed] The heading covered the links at 568x320.
- [low] [fixed] The heading covered the links at 320x480.

## Reviewer report
First commit (2512281):
No critical, high or medium defects. Two low findings, from reading only; no tests run.

1. Low, `src/components/story/Story.test.tsx:39`: the `removeEventListener` mock also swallows the `resize` removal, because only `scroll` is recorded and nothing else is forwarded. Story's `resize` listener stays on `window` for the rest of that test file. It is harmless today, since `read` now returns early. Fix: forward other types to `remove(type, listener)`.

2. Low, `src/components/SiteResume.tsx:70-71`: `click` is heard in the bubble phase, so `onClick` handlers that call `stopPropagation` (e.g. `Header.tsx:150-210`) hide it. A screen-reader or voice-control click on one within the 3 s settle window does not stop the restore. Adding `capture: true` (and on removal) would close this.

Second commit (5c1b081):
No critical, high or medium defects. Two low, by estimate from the CSS; nothing rendered or run. `.title` sits inside `.lines`, so their `bottom` offsets add.

1. Low, `src/components/story/Story.module.css:42-44`: at 568x320 (small landscape phone) the h1 likely wraps to two lines. The title top is then about 80px, while the part links span about 76-117px, so they overlap. 667x375 is clear.

2. Low, `Story.module.css:40`: the same overlap at about 320x480 or shorter (title top about 77px). 320x568 is clear.

Checked: both media rules come after `.title { bottom: 27vh }` and win, and their widths do not overlap. The new stop-propagation case fails without `capture`, and removal matches. The `resize` listener leak is fixed. No leftover references to the old words in `src`, `tests` or `e2e`.
