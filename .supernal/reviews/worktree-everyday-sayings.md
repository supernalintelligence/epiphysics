---
task: TASK-humble-newt-comet
branch: worktree-everyday-sayings
reviewed_patch_id: 70289b27d1703680855633914b8247b6e3026804
reviewer_model: opus
reviewer_agent_id: affa4f778c80425b1
reviewer_output_sha256: 2063e0b83b6258883a83169e00920f01102463c3335d5429235fc286f37eb33a
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 2, medium: 0, low: 3 }
resolved: { fixed: 4, skipped: 1 }
skip_class: ""
skip_reason: ""
size: { files: 3, lines: 35 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range ending at 90d2f20 after one round of fixes.

## Checks run, and what each covered
The author session read the diff, looked at the 1280x800 desktop screenshot of the section and the 390x844 dark phone screenshot (no clipping or overlap, all four sayings and the new intro visible), and checked the reviewer's cited theory page wording. The builder reported `npm run vercel-build` passing, 10 of 10 tests in src/components/home with each new behaviour broken once to see its test fail, and a clean humanization analyzer run.

## Not verified
Browsers other than headless Chromium. Deployed behaviour. No push or release.

## Findings
- [high] [fixed] Payment card saying read as the test's conclusion.
- [high] [fixed] Intro used the contrast cadence the project avoids.
- [low] [fixed] "goes deep" metaphor replaced with the theory page's wording.
- [low] [fixed] Label read four times by screen readers.
- [low] [skipped] A style rule that hid a saying would still pass the jsdom test. reason: jsdom cannot see CSS and the reviewer accepted it.

## Reviewer report
First report, range fdd4285..166c2b5. Verdict: fix first.
1. important, ResearchHome.tsx:49: "Look before you leap." on the payment card can read as the test's conclusion, but both runs ended level. Use a saying about the decision itself.
2. important, ResearchHome.tsx:101: "does more than borrow words from physics. It uses..." has the contrast cadence the project avoids. State the positive claim only.
3. nit, "goes deep" is a metaphor; the theory page says deeper identity or formal analogy is an open question.
4. nit, "Hindsight is 20/20." fits loosely; acceptable. It is a real saying.
5. ok, "Old habits die hard." and "The left hand doesn't know what the right hand is doing." are genuine common sayings and match their cards; no dashes or value words; links, labels and statuses unchanged.
6. nit, all four figures share the accessible name "As people say"; hide the label from screen readers.
7. nit, tests check the data array and pin the cadence from finding 2.
The claims "same math" and "models guided by physics" match docs/theory/01_generalized_mechanics.md. The home tests passed 10 of 10.

Second report, range 166c2b5..90d2f20. Verdict for fdd4285..90d2f20: land as is.
Findings 1, 2, 3 and 6 are fixed: "Better safe than sorry." replaces the payment saying, the intro opens "Epimechanics uses models guided by physics" and uses the theory page's own open-question wording, and the label is hidden from screen readers. The test finds each saying by its card heading and checks the hidden label; a style rule that hid a saying would still pass in jsdom, which is accepted. The home tests pass 10 of 10 at 90d2f20.
