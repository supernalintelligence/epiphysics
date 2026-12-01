---
task: TASK-modest-martin-tide
branch: worktree-theory-unravel
reviewed_patch_id: 472e4988dd39825f35c2f040127489d76ca530ca
reviewer_model: opus
reviewer_agent_id: adfcdf43d2b9cd34c
reviewer_output_sha256: 2f4160030832ab85c8db43c4421d9103dc534a67fd2666b6753f4e31873bbac0
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 0, low: 4 }
resolved: { fixed: 0, skipped: 4 }
skip_class: ""
skip_reason: ""
size: { files: 5, lines: 14 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range fd919cf..5e555f4 on the first round.

## Checks run, and what each covered
The reviewer and the author each derived d(|X dot|^2/2)/dt = (u.X dot - |X dot|^2) M dot / M from M X ddot = F + (u - X dot) M dot with F = 0: speed rises for M dot < 0 when u = 0, and a positive loop needs an added assumption that the loss rate rises with speed. The reviewer checked every changed sentence, grepped docs for other copies, and validated the SVG. The author ran the content preprocess in the work copy (exit 0).

## Not verified
Full build, KaTeX and visual rendering of pages and figure, a humanize pass.

## Findings
- [low] [skipped] public/docs/theory/images/variable_mass_trajectories.svg is a tracked generated copy with the old label. reason: the deploy build regenerates it from docs; it predates this branch.
- [low] [skipped] The figure caption says gaining mass decelerates under the same force. reason: wording predates this branch and is correct relative to the constant-mass curve.
- [low] [skipped] Part 4 line 77 says the lost structure resists that motion. reason: predates this branch; not a changed line.
- [low] [skipped] Review record was missing at review time; this is it.

## Reviewer report
Review of branch worktree-theory-unravel (commits 787e1e6, b441440, b627aee, 5813e80, 5e555f4 on fd919cf).

**Derivation (my own).** Start from M X'' = F + (u − X')Ṁ with F = 0, which gives d(|X'|²/2)/dt = X'·X'' = (u·X' − |X'|²) Ṁ/M.
- **u = 0:** the rate is −|X'|² Ṁ/M. When Ṁ < 0 and X' ≠ 0 it is positive, so speed rises. When Ṁ > 0 it is negative, so speed falls.
- **General u:** when Ṁ < 0 the sign is the sign of |X'|² − u·X'. Speed rises only if u·X' < |X'|². At u = X' the rate is zero. If u·X' > |X'|², speed falls. So u = 0 is a sufficient condition for the speed-up, not a necessary one.
- **Feedback loop:** the equation makes X'' depend on Ṁ. Nothing in it makes Ṁ depend on X'. A positive loop between Ṁ and X'' therefore needs an added assumption: the rate of loss |Ṁ| rises with |X'|. The force equation does not give it.

**Findings**
- [low] `public/docs/theory/images/variable_mass_trajectories.svg` is a tracked, stale copy. It still has the wrong `F = M·(dX/dt) + …` and the label "Losing M: accelerating (rocket / unraveling)". It does not reach production: the `vercel-build` script runs `migrate-images-to-public.js` first and overwrites it. A local `npm run build` without `predev` would serve it. This predates the branch: fe04594 also left the copy stale.
- [low] The changed figure caption keeps "gaining mass (decelerating)" "under the same force". That is literally true only when F = 0 or ṀẊ > F. Otherwise it holds only relative to the constant-mass curve. The wording predates the branch; the commit restated it without fixing it.
- [low] Part 4 line 77 still says the lost structure "would resist that motion". In the equation, M resists a change of motion, not motion. This text predates the branch and the diff does not touch it. It is not a new claim.
- [low] The branch has no `.supernal/reviews/worktree-theory-unravel.md`. `sc git worktree finish` will block until that file is committed.

**What I checked**
- Every changed sentence states only what the derivation supports:
  - Part 1: the speed-up is tied to u = 0, and the loop is tied to "faster change raises the rate of structure loss". The line "the force equation gives the first step … not the second" is correct.
  - Part 1c: the cascade needs both u = 0 and a loss rate that rises with |Ẋ|.
  - Part 4: the same two conditions.
  - Part 5, line 555: points to the conditions.
  - Part 5, MP2: the acceleration is tied to u = 0, and MP2 claims no feedback loop.
- No changed line adds a new claim, analogy or example. "Snowball", "support structures" and "formal signature of dissolution" were already there.
- No changed line says anything about memory or build-up over a life.
- The added text has no em, en or spaced dashes.
- The new figure equation `F = M·(d²X/dt²) + (dM/dt)·(dX/dt), u = 0` matches line 349 (`F = d(MẊ)/dt = MẊ̈ + ṀẊ`) and line 355 ("F = d(MẊ)/dt is its special case u = 0"). The old version used dX/dt where d²X/dt² belongs.
- `xmllint --noout` passes on the SVG.
- "Part 1, Section 3" points to "## 3. Force as Causal Power" (line 323), which holds the text.
- I grepped `docs/**/*.md` for unravel, cascading dissolution, signature of dissolution, positive feedback, and the crisis/acceleration wording. Every remaining use is in a changed line and now carries the conditions. The Part 1 line 560 "cascade" is about the coupling tensor, not this claim. I found no unconditioned copy left in `docs`.

**What I did not verify**
- No full build, and no KaTeX or visual render of the pages or the SVG.
- I did not regenerate `public/content-data.json` (it is dated 2026-06-23 and still holds the old Part 1 text until it is regenerated). I did not run humanize.
- I did not check the commit messages.

Ready to land: yes
