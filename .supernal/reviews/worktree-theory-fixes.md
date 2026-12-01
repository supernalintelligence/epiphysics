---
task: TASK-brisk-pelican-dune
branch: worktree-theory-fixes
reviewed_patch_id: 47c8a798c686df185e1748b8a6d5e383c8ad9f35
reviewer_model: opus
reviewer_agent_id: abc9a0d843e9599bb
reviewer_output_sha256: 682844249bc157849393ba1396af4772ca8f0f3b7daf943a65f757c168b6208d
author_session_id: "d1fe9b44-383f-4c3e-bc81-8f37a1ff0e4b"
verdict: pass
findings: { critical: 0, high: 0, medium: 3, low: 5 }
resolved: { fixed: 8, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 10, lines: 49 }
---
## Conclusion
Ready to land: yes
A fresh reviewer passed the range ending at d085d6b after one round of fixes.

## Checks run, and what each covered
Two reviewers and the author derived each changed equation by hand (variable-mass law, momentum for velocity-dependent mass, M g_ij, tau against the integral). The author checked both figures with xmllint, grepped for every old wording, and ran the content preprocess (72 pages, research map verified).

## Not verified
Full build, KaTeX rendering of the new glossary heading and table row, visual rendering of the two figures. Leftover copies of the unraveling claim in Parts 1, 1c, 4 and 5 are not edited: they are theory claims for the owner to decide.

## Findings
- [medium] [fixed] soul_propagation.svg still held the old duration definition and label.
- [medium] [fixed] The glossary and costly_signaling.md gave the integral the meaning of a duration.
- [medium] [fixed] Two rocket comparisons remained (applications index, trajectory figure label).
- [low] [fixed] The u equal to X-dot case needed F = 0; Tsiolkovsky needs u different from X-dot.
- [low] [fixed] 05:108 said only when; now the sign depends on (u minus X-dot).
- [low] [fixed] effective_mass.md gave a sufficient condition as necessary.
- [low] [fixed] tau_nonlocal had no glossary entry or index row.
- [low] [fixed] Review record was missing; this is it.

## Reviewer report
Review of worktree-theory-fixes (commits 1102e28, 28d890b, a22197c, fe558a5; 5 theory pages, 14 lines changed).

- [medium] One copy of the old definition is still on the site. `docs/theory/images/soul_propagation.svg:185`, a figure in Part 4, still reads "T_nonlocal = mu({t : ||R|| > epsilon})". Its bracket at :133-137 also labels a time span as T_nonlocal. The renamed symbol τ_nonlocal is not used there.
- [medium] Two pages still give T_nonlocal (the integral) the meaning of a duration. `docs/theory/glossary.md:140` calls it "The 'how long does an entity matter' measure", and 05:202 now gives that wording to τ_nonlocal. `docs/applications/costly_signaling.md:59` says "the non-local time T_nonlocal over which that footprint persists".
- [medium] Two rocket comparisons remain after the branch removes the two in Part 5. They are `docs/applications/index.md:98` "(pruning during training = rocket shedding mass)" and `docs/theory/images/variable_mass_trajectories.svg:131` "Losing M: accelerating (rocket / unraveling)". The second figure sits directly under the corrected 01:354, which now says a rocket needs u ≠ 0.
- [low] 01:354 says that with u = Ẋ "its speed does not change". That holds only with F = 0. With a force present, the gained mass adds no change of speed, but the force still changes it.
- [low] 01:354 says Tsiolkovsky "needs u ≠ 0". The exact condition is u ≠ Ẋ, because exhaust velocity is u = Ẋ − v_e with v_e ≠ 0. For a rocket from rest (Ẋ = 0) the two conditions are the same, so the claim as used is not false.
- [low] 05:108 says "Both hold only when the structure gained or lost is at rest in X". "Only when" claims too much. Losing mass speeds the entity up whenever (u − Ẋ)·Ẋ < 0, and gaining mass slows it under the same condition. 05:457 uses "assume", which is correct.
- [low] `effective_mass.md:48` says p_i = M_ij Ẋ^j "holds only when the mass does not depend on Ẋ". That is a sufficient condition, not a necessary one. The necessary condition is (∂M_jk/∂Ẋ^i) Ẋ^j Ẋ^k = 0.
- [low] τ_nonlocal has no entry in `glossary.md` and no row in the `index.md` symbol table.

**What I checked**
- **Variable-mass law.** I derived it from momentum balance with mass dM at velocity u: M dv/dt = F + (u − v) dM/dt holds for both gain and loss.
  - u = 0 gives F = d(Mv)/dt.
  - u = v gives M dv/dt = F.
  - F = 0 and v(0) = 0 keep Mv = 0, so the rocket never moves.
  - With u = 0, losing mass while moving speeds the entity up and gaining mass slows it.
- **Velocity-dependent mass.** With L = ½M(v)v² − V, p = ∂L/∂v = Mv + ½M′(v)v². The formula in the diff matches.
- **Isotropic mass.** T = ½M_ij Ẋ^iẊ^j = ½M|Ẋ|² with |Ẋ|² = g_ij Ẋ^iẊ^j forces M_ij = M g_ij. This agrees with the metric caveat (01:404-406). δ_ij is correct only in Cartesian coordinates.
- **Symbols.** τ_nonlocal is used the same way at 04:210-214 and 05:202-206. Σ_nonlocal at 04:246 matches its definition at 04:206. The remaining T_nonlocal uses at 04:41, 162, 164, 174, 346 and 366, `index.md:199` and `applications/index.md` all mean the integral.
- **Links.** The new links point to files that exist. "Part 1, Section 3" is "Force as Causal Power" and "Part 4, Section 2" is "Non-Local Time". Nothing in docs or src links to an anchor for the renamed bold label. `git diff --check` is clean.
- **Nothing new added.** The diff adds no analogy or example. The "rocket from rest" sentence comes from scratch-pad line 22. No added line mentions memory, life or build-up, so none of the owner's open decisions (scratch-pad 67-69) is decided.
- **Merge.** ian-dev moved on by 4 commits (scratch-pad, home component, review records). None of them touches these files, so I expect no conflict.

**What I did not verify**
- I did not run the build or the prebuild content regeneration (`public/content-data.json` is rebuilt at prebuild).
- I did not render the pages or check KaTeX output.
- I did not search outside `docs/` and `src/` for old wording.
- The branch has no `.supernal/reviews/` file yet.

Ready to land: no

---

Review of worktree-theory-fixes (9 commits from merge-base 20ae20d to HEAD d085d6b: the 4 reviewed before plus 5 fix commits; 11 files).

- [low] None of the earlier findings remains, and the fix commits introduced no new defect.

**What I checked**
- **Each earlier finding:**
  - `soul_propagation.svg` now labels both the bracket and the measure formula τ_nonlocal.
  - `glossary.md` no longer calls T_nonlocal the "how long" measure. The new τ_nonlocal entry has the same formula as 04:212.
  - `costly_signaling.md:59` now uses τ_nonlocal for the span over which the footprint persists.
  - Both rocket comparisons are gone (`applications/index.md:98`, `variable_mass_trajectories.svg:131`). The only "rocket" text left in docs outside the scratch-pad is the corrected 01:354 and 05:108.
  - 01:354 now says u ≠ Ẋ, which is right because the exhaust moves relative to the rocket, and adds the F = 0 condition to the u = Ẋ case.
  - 05:108 now says the sign depends on (u − Ẋ). That follows from M Ẍ = F + (u − Ẋ)Ṁ.
  - `effective_mass.md` now gives "mass does not depend on Ẋ" as a sufficient condition, not "only when".
- **New index row:**
  - It is safe inside a markdown table. It uses `\lVert`/`\rVert` and has no bare `|`.
  - It has the same column count as the rows around it.
  - It is tagged D and its formula matches 04:212.
- **New glossary entry:** its heading follows the file's other headings, it has one Part 4 link, and its wording is taken from 04:210-214.
- **Both SVG files** pass `xmllint --noout`.
- **Leftovers:**
  - No old wording remains: "how long does an entity matter", "T_nonlocal = mu" and "rocket shedding mass".
  - Nothing in docs or src links to an anchor for the renamed glossary heading.
  - `git diff --check` is clean.
- **No new claims:**
  - Each new sentence restates a derivation I checked, a definition already in Part 4, or a removal.
  - No added line mentions memory, life or build-up.
- **Earlier derivations:** these still hold: the variable-mass law, the u = 0 / u = Ẋ / rocket-from-rest cases, p = ∂L/∂Ẋ for M(Ẋ), and M g_ij.

**What I did not verify**
- I did not run the build or prebuild, and I did not render the pages or check KaTeX output, including the math in the new glossary heading.
- I did not check the merge against ian-dev's newer commits again. Last time none of them touched these files.
- The branch still has no `.supernal/reviews/` record, which the landing step requires.

Ready to land: yes
