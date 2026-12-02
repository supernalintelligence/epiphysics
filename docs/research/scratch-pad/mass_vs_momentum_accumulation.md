# Build-up over a life: mass, momentum, landscape, or none of these?

Draft, 2026-11-30. Owner's question: "mass accumulates (or momentum with the same mass) depends. Memories cna be massive etc." and "we should be careful and thoughtful with the analogies unless properly representable with our tensor mathematical systmes".
Scope: only what docs/theory defines. File paths below are relative to docs/theory. GM = 01_generalized_mechanics.md.
Labels: DEFINED (an equation in the theory), PROPOSED (text claims it, no derivation or data), INCONSISTENT, MINE (my inference).

## What the theory gives us to work with

- Mass: M(E,t) = integral of rho_causal over the entity (GM:249). DEFINED. That it resists change is a postulate (GM:251).
- Mass tensor: p_i = M_ij dX^j/dt, M symmetric positive definite (GM:290-292). DEFINED.
- Lagrangian: L = 1/2 M_ij dX^i dX^j - V(X) (GM:462). The strongest structural postulate (GM:464).
- Potential from sources: V(X) = integral phi(X,X') rho(X') dX' (GM:607). DEFINED.
- Coupling tensor: F_entity^i = T^i_j F_field^j (GM:545). DEFINED.
- Effective mass: M_eff = M_bare + M_coupling(X, dX/dt) (effective_mass.md:46). PROPOSED, called a linearized approximation (effective_mass.md:52).
- Memories appear only in examples: a deeply held belief is massive because it is connected to "memories" (GM:278); a startup's M grows with "institutional memory" (GM:280). PROPOSED, no equation.

## Equation checks

- Euler-Lagrange with M = M(t) only: d/dt(M_ij dX^j) = -d_i V. So F_i = M_ij X''^j + M'_ij X'^j (GM:292, GM:350) is correct for this case.
- With M = M(X,t), the Euler-Lagrange equation is M_ij X''^j + (d_t M_ij + d_k M_ij X'^k) X'^j - 1/2 (d_i M_jk) X'^j X'^k = -d_i V. CORRECTION (2026-12-01): an earlier version of this note called the last term missing from GM:292 and GM:350. That was wrong. Those lines write F = dp/dt with a total time derivative, which holds for any M(X,t). The -1/2 term appears only when F is replaced by -d_i V, as GM:470 does for scalar mass. No error there.
- If M depends on velocity (effective_mass.md:46), then p = dL/dX' is no longer M X'. For scalar M(X'): p = M X' + 1/2 M'(X') X'^2. INCONSISTENT with p_i = M_ij X'^j.
- The rocket sentence (GM:354) is wrong as physics. Take F = d(Mv)/dt with F = 0 and v = 0 at start: Mv stays 0, so the rocket never moves. Tsiolkovsky gives dv = v_e ln(m0/m1), which is not zero. The general law is M dv/dt = F + (u - v) dM/dt, where u is the velocity of the mass gained or lost. F = d(Mv)/dt is only the special case u = 0.
- So "gaining structure while moving decelerates" (GM:354) holds only if the absorbed structure was at rest (u = 0). If it already moved with the entity (u = v), there is no slowing at all.
- An L with explicit M(t) is not invariant under a shift X -> X + ct. The Lagrangian changes by -c M' X plus a total derivative, so the equation of motion gains a term -c M'. So "at rest" is coordinate dependent. Because X is a representation, the theory must say what velocity incoming structure has. It does not. MISSING.
- Isotropic mass is written M delta_ij at GM:292 and M g_ij at GM:406. These agree only in coordinates where g = delta. Minor INCONSISTENCY.

## Case A: build-up grows the mass tensor

- Definition: GM:249 and GM:290. Memories counting as causal density is PROPOSED (GM:278, GM:280).
- Requires: a rule for M_ij(t), plus the velocity u of the structure that is added. With u = 0 and no force, p stays fixed and speed falls as X' = M^-1 p. With u = X', speed stays the same. Growth can also be anisotropic: only some eigenvalues rise.
- If M depends on X (or on memory variables, see Case D), the tensor force equation needs the extra term above.
- What tells it apart: a direct impulse J gives a smaller change of velocity, dX' = M^-1 J, along the axes that grew. The static response to a constant force does not change (see Case C).

## Case B: momentum grows at the same mass

- Definition: p = M X' (GM:286), F = dp/dt (GM:340). DEFINED.
- Requires: M' = 0 and a net force along the motion. p grows only if X' grows. Kinetic energy rises, so work is done (GM:369).
- MINE: momentum cannot store a history. Under the Lagrangian the future depends only on (X, p) now. Two entities with the same X and p behave the same, whatever their past. Momentum can hold one vector of "what happened", not a store of memories.
- What tells it apart: the entity changes state faster, but its response to a probe impulse per unit impulse is unchanged.

## Case C: build-up changes the landscape V or the coupling T

- Definitions: V from sources (GM:607); T^i_j (GM:545). DEFINED. Neither page says that experience changes V or T. MINE as a reading.
- Requires: V or T that change with time or with history. An L with time-dependent V does not conserve energy (GM:483).
- V versus M: the stiffness K = Hessian of V sets the static shift dX = K^-1 F under a constant force. This shift does not depend on M. The impulse response depends on M only. So the two can be told apart, in principle. Oscillation frequency alone cannot: it fixes only M^-1 K.
- T versus M: a field force gives X'' = M^-1 T F_field. Only the product M^-1 T is seen. The theory defines no force that bypasses T. So, with field forces only, no dynamic measurement tells growth of M from a change of T. MINE.
- Scale: multiplying L by a constant leaves the motion unchanged. Dynamics alone fix M, V and T only up to one common factor. An absolute "massive memory" needs an independent unit. The theory proposes structural counting and assembly index for that (GM:257, GM:306-312). It claims only ordinal agreement so far (GM:259). PROPOSED, not shown.

## Case D: not representable yet

- Memories depend on the whole past path. A mass M[X(past)] is a functional of history. The Lagrangian here is local in time, so it cannot hold this. MISSING.
- MINE: one way in is to add memory coordinates Y to the state, with their own dynamics, and set M = M(Y). Then build-up is motion in Y, and the X(Y) term above appears. This keeps the tensor form but enlarges the state space.
- New memories as new dimensions: S is a fixed smooth manifold (GM:568). A growing number of dimensions is not defined. MISSING.
- Forgetting and wear are dissipative. The theory names a Rayleigh function as needed but does not build it (GM:464, 05_ontology_and_open_questions.md:403). MISSING.
- Build-up in other entities is defined: the footprint R(E,t) (04_time_and_soul.md:151) and its integral T_nonlocal (04_time_and_soul.md:162). That is accumulation in others, not mass of E. It is also defined a second, different way at 04_time_and_soul.md:212. INCONSISTENT.

## Summary

- DEFINED: mass tensor, momentum, V, T, and the force law for M(t) only.
- The theory does not say whether memories add mass, momentum, V or T. GM:278 and GM:280 lean to mass, as examples only.
- The force equation as written gives the slowing only when absorbed structure is "at rest", and the rocket sentence is wrong.
- Mass growth and coupling change cannot be told apart from field-driven motion alone. A structural count of M is needed to break the tie.
- Momentum alone cannot carry memories. Mass, V or T can carry them only through history dependence, which the theory does not yet have.

## Decisions only the owner can make

1. Which mass is primary: the structural count (GM:249), where memories add mass by definition, or the measured effective mass (effective_mass.md:52), where mass growth and coupling change cannot be separated.
2. Whether memory enters as new state coordinates (keeps the Lagrangian form) or as a history kernel (gives up the local Lagrangian).
3. Whether to correct the theory pages: the rocket sentence (GM:354), velocity-dependent mass (effective_mass.md:46), and the two T_nonlocal definitions.

## Owner decisions, 2026-12-01

Labels: OWNER (the owner's words), MINE (my inference), OPEN (not defined yet).

1. Mass. OWNER: "yes, write it" to this position: mass is a count of internal structure, tested by measured response, as with effective mass ("structure+measurement"). MINE: this fits GM:249 for the definition and effective_mass.md:52 for the test. OPEN: nobody has shown the two agree for a person (GM:259 claims only ordinal agreement).
2. Memory. OWNER: "variables". "(time series of representation vectors) that is a tensor so history is tensor math." OWNER on history: "this is just representation of history over time." MINE: this matches the option "add memory coordinates Y to the state" in Case D. A time series of vectors is a tensor, so storing it is tensor math. OPEN: the rule that makes M depend on those coordinates, and the dynamics of the coordinates themselves, are still undefined. Storing a history is not the same as saying how it changes mass.
3. Symbols. OWNER: "keep T-nonlocal i guess. idk what is most accurate." Done: T_nonlocal is the integral and tau_nonlocal is the duration (live since release 7). OPEN: which name is most accurate is undecided. By units, "time" fits the duration.
4. Person card on the home page. OWNER: "later". No claim about build-up was added. The card stays as released.
