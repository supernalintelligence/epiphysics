---
title: "Story page: how things assemble, survive and grow"
description: "Request, reuse inventory and chapter plan for the scroll story at /story."
date: 2026-12-23
draft: true
tts:
  enabled: false
feedback:
  enabled: false
---

# Story page

## Request

Owner's words, 2026-12-23, verbatim:

> To create a very full and complete evaluation storyline of how this  epiphysics works and how it is able to function with everything. Tells a very complete story about how things assemble and survive and grow, telling more of a story on the page. It's a very powerful view. We have some examples of how we do it in the future. Dots and graphs and things like that might be very valuable to work with that directly. Can you please plan and code that? thie is for epiphysicss

Reading: one page on the site that tells the whole story in order (assemble, survive, grow, then what has been tested), carried by moving dots and graphs the reader can operate.

Related words, 2026-12-23, EPI chat: "how hierarchcihal composition enables greater variety of things (like life, society which enables 'ideas' an dother entities to exist in supporte frameworks) trying to ground from pphysics all the way up".

## Reuse inventory

| Existing | What it does | Decision |
|---|---|---|
| `src/components/home/RepresentationLattice.tsx` | Canvas of dots with stable identity that regroup by stage | Extend the pattern: same drawing rules, theme colors, pause, reduced motion. A new component, because its five shapes are fixed and hold no model |
| `src/components/home/ResearchExperience.module.css` | Colors, type and buttons of the research pages | Reuse |
| `/overview` | Five steps of the test method | Keep. It covers method, not how things assemble |
| `/research-map` | Claims and evidence | Link to it |
| `src/components/home/research-progress.json` | Published results | Reuse in the Test part, so results have one source |
| `src/components/story-graph` | Relations between articles | Not related |
| `docs/theory/*` | Every claim in the story | Quote or restate, with the source linked in each chapter |
| `docs/research/scratch-pad/organization_measurables.md` | Draft ladder and support chain | Not used on the page. It is marked as a draft for the owner |

## Chapters

| Part | Chapter | Live model | Source |
|---|---|---|---|
| Assemble | A bond | A change runs down an open chain and fades | `01_5_causors.md` 2.1, 2.2 (lines 190-199, 366) |
| Assemble | A loop | Candle flame with four steps. Remove the wax | `01_5_causors.md` 0, 2.2 (lines 117-133, 199-201) |
| Assemble | A threshold | Random links. The largest group appears suddenly | `01c_thermodynamic_emergence_of_life.md` 3 (lines 135-159) |
| Survive | Repair and wear | Bonds break and are repaired by what is still intact | `02_5_entity_interaction.md` 1 (lines 66-91) |
| Survive | Parts leave, the pattern stays | Dots are replaced one at a time | `persistence_reversal.md` (lines 41-77) |
| Survive | Keystones | Remove an outer dot or the center | `02_5_entity_interaction.md` 6 (lines 297-307, 443) |
| Grow | Supply from outside | Imports replace an internal loop, then stop | `02_5_entity_interaction.md` 2, 4b (lines 95-125, 172-203) |
| Grow | Copies | Two populations, with and without heredity | `01c_thermodynamic_emergence_of_life.md` 4.2 (lines 183-200) |
| Grow | Levels | Groups become the dots of the next level | `02_5_entity_interaction.md` 5 (lines 246-290); `02_meta_entities.md` 1.2 (lines 78-84) |
| Grow | People, records, ideas | Switch each layer of a religion off | `02_meta_entities.md` 2, 3.1 (lines 108-144, 201-219) |
| Test | Status | Which level transitions are established | `cross_level_tracing.md` (lines 90-97) |
| Test | What would count against it | Tests named by the pages, and published results | `cross_level_tracing.md` (lines 100-106); `01c_thermodynamic_emergence_of_life.md` 7 (line 308); `persistence_reversal.md` (line 104); `research-progress.json`; `docs/experiments/results/` |

## Rules for the page

- Each model computes its result in the browser. No outcome is drawn by hand. The models are toys and the page says so.
- Only the energy rate density chart shows measured values. It carries the caveat from its source.
- Every chapter shows its status and links to its source.
- All text is in the HTML without scripts. Reduced motion shows each model already settled.
