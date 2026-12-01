# Epiphysics — Claude Code Instructions

## Project Overview
Epiphysics is the empirical science of Epimechanics. Theory in `docs/theory/`, applications in `docs/applications/`, research in `docs/research/`, experiments in `docs/experiments/`. Site is Next.js deployed to epiphysics.xyz via Vercel.

## Key Conventions
- X is a REPRESENTATION, not reality (Hoffman's Interface Theory)
- An entity is ANYTHING representable; ρ_ac measures persistence, not entity-hood
- Mass is tensorial: p_i = M_ij Ẋ^j (scalar p = MẊ is isotropic approximation)
- The Lagrangian is the STRONGEST STRUCTURAL POSTULATE — label it as such
- ρ_ac is EMERGENT at the loop level, not the bond level
- All content needs `tts:` and `feedback:` in frontmatter
- Sidenotes: keep SHORT (1 medium paragraph max). Use `[!sidenote]`, `[!caveat]`, `[!tip]`, `[!note]`, `[!important]`

## Content Structure
- `docs/` → rendered by Next.js as the site
- `docs/theory/` → Parts 0-5 of Epimechanics
- `docs/applications/` → domain-specific tests (tag sections: relabeling/structural/novel)
- `docs/research/` → papers, proofs, protocols
- `docs/research/scratch-pad/` → rough and process notes; no frontmatter titles added there, so keep new rough work in it
- `docs/experiments/` → empirical tests (not yet run)

## Build
```bash
npm install && npm run dev    # dev
npm run build                 # must pass before push
```

## GitHub
Repo: supernalintelligence/epiphysics
Flow: `ian-dev` -> `main` -> `production`.
- Land work on `ian-dev` (commit, then push to `origin ian-dev`). It does not deploy.
- Promote by pull request only: `ian-dev` -> `main`, then `main` -> `production`.
- Never push directly to `main` or `production`. GitHub branch protection refuses it.
- Vercel builds and deploys only `production` (project Ignored Build Step skips every other branch).
Do NOT commit .env.local or secrets.

## Naming
- Framework = Epimechanics (EMech)
- Empirical program = Epiphysics (EPhy)
- Never use "Physics of Metaphysics" (old name)
- Never use "the framework" when "Epimechanics" is clearer

## Visitor-facing content: only what this project's records support
Added 2026-11-29 after the owner called invented home page sayings "complete rubbish" and "not actually epiphysics/mechanics related".
- Every sentence, example, label and quotation a visitor sees must rest on a page or record in this repo (`docs/theory`, `docs/applications`, `docs/research`, `docs/experiments`). Cite the page and lines in the commit or report. If no page supports it, leave it out.
- Never add proverbs, sayings, slogans, analogies or "everyday" examples of your own. An owner request for "examples" or "sayings" means ones that come from the records. Show candidates with their source and let the owner choose before building.
- Keep the projects apart. Epimechanics is the theory (`docs/theory`, `docs/applications`). Epiphysics is the empirical program (`docs/experiments`). "The Physics of Common Sense" is a separate book and site: do not borrow its wording, framing or examples here.
- Use a physics analogy about people or experience only when the theory can represent it: name the quantity (mass tensor, momentum, coupling or potential). Whether build-up over a life adds mass or momentum is not settled (owner, 2026-11-30), so keep claims about it off visitor pages until it is evaluated.
- Use each page's own terms. Do not swap them for friendlier words that change the meaning (for example "habit" for the theory's "deeply held belief").
- A reviewer must check provenance, not only fit: for each new claim, open the cited page and compare the words. A real phrase that fits loosely is not support.
- Before building from a short or garbled request, state your reading in one line. If one phrase is unclear, ask or ignore it, never guess.
