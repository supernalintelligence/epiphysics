---
title: "Story page: how things assemble, survive and grow"
description: "Request, reuse inventory and scene plan for the scroll story that opens the home page."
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

> this shodl be scroll based and far les text. it shoudl be epic and interesting.

> this is pretty good but there is a lot of text.  we need to describe it graphically and minimal text on the bottoma nd use proper analogies as we go up higher.  needs humanization and evaluation. but it should be hero landing page i believe. we can expand the story to be better.

> you say 'outlive. but they don't, outlive them. protons are crazy stable. neturons more so etc.... something is not quite right abou tthat

> iti s pretty great. a little jerky you can take off the  bottom disclaimer during the presenttation please.  fix all that make it cleaner, transitions between are anot all perfect and there needs tob e scroll debouncing

2026-12-24:

> remove the pause motion' or other unecessary things.
>
> Epiphysics is a research project that investigates the application of the principles of physics at scales from atoms to society.  something like that.
>
> for linking molecules we probably need to have an actual rna polymerase or something like that in the diagram because this one is kind of odd.
>
> then those molecules work with other moleucels to make eevne mor emolecules in a cell etc....
>
> but this is really good.

> then the step through the examples are kind of odd. i don't understand that. we should provide guide into how to use that and the step through an example probalby should be different page maybe

Reading of 2026-12-24: the visible "Pause motion" and "Skip to the project" controls go. The skip link still shows for keyboard users, and the system setting for reduced motion still stops the motion. RNA polymerase and ribosomes replace the network of random links. The example leaves the home page for `/overview`, which already had the same five steps, and that page now opens with the question and a guide.

Current reading: the story opens the home page. Scrolling plays it, moving dots draw each real thing, and one short line sits at the bottom. The earlier home page content stays below it. "Proper analogies" is read as a real example at each level, taken from the theory pages (candle, cell, body, company, country, religion), because this project adds no analogies of its own. The atom and molecule lines say what is left when each is taken apart, because "outlive" wrongly compares lifespans. No disclaimer shows during the story. The scroll position is eased, and dots, lines, labels and text fade from one scene to the next.

First reading, since replaced: one page on the site that tells the whole story in order (assemble, survive, grow, then what has been tested), carried by moving dots and graphs the reader can operate.

Related words, 2026-12-23, EPI chat: "how hierarchcihal composition enables greater variety of things (like life, society which enables 'ideas' an dother entities to exist in supporte frameworks) trying to ground from pphysics all the way up".

## Reuse inventory

| Existing | What it does | Decision |
|---|---|---|
| `src/components/home/RepresentationLattice.tsx` | Canvas of dots with stable identity that regroup by stage | Extend the pattern: same drawing rules, reduced motion. A new component, because its five shapes are fixed and hold no model |
| `src/components/home/ResearchExperience.module.css` | Colors, type and buttons of the research pages | Reuse |
| `/overview` | Five steps of the test method | Extended 2026-12-24: holds the example that was on the home page, with a guide |
| `/research-map` | Claims and evidence | Link to it |
| `src/components/home/research-progress.json` | Published results | Linked from the sources list. The other results are listed in `evidence.ts` |
| `src/components/story-graph` | Relations between articles | Not related |
| `docs/theory/*` | Every claim in the story | Quote or restate, with the source linked in the list at the end |
| `docs/research/scratch-pad/organization_measurables.md` | Draft ladder and support chain | Not used on the page. It is marked as a draft for the owner |

## Scenes

Lines and links live in `src/components/story/script.ts`. Each scene is computed in `scenes.ts`.

| Part | Scene | What the dots do | Source |
|---|---|---|---|
| Assemble | Atom | Electrons are stripped, the protons stay | `persistence_reversal.md` 49 |
| Assemble | Molecule | Bonds break, the atoms drift off whole | `persistence_reversal.md` 50 |
| Assemble | Flame | A candle burns down and goes out | `01_5_causors.md` 117-133 |
| Assemble | RNA polymerase | It opens the DNA, moves along it and links loose units into RNA | Owner's request, 2026-12-24. `persistence_reversal.md` 83 has the general path, DNA to protein to maintenance |
| Assemble | Ribosome | It builds a protein from the RNA, then a cell fills with more RNA, ribosomes and proteins | `01_5_causors.md` 285 |
| Survive | Cell | Repair keeps pace with wear, then falls behind | `02_5_entity_interaction.md` 66-91 |
| Survive | Heredity | One double strand becomes two, and gains add up | `01c_thermodynamic_emergence_of_life.md` 183-200 |
| Survive | Body | Most dots in a figure are swapped | `persistence_reversal.md` 55-57 |
| Survive | Company | Staff change, then what the key people know goes with them | `persistence_reversal.md` 57, 102 |
| Survive | Country | Imports replace production, then stop | `02_5_entity_interaction.md` 172-203 |
| Grow | Religion | People, then a book, then spreading ideas | `02_meta_entities.md` 203-211 |
| Grow | Levels | The same 216 dots as cells, people, firms, one economy | `02_5_entity_interaction.md` 246-290 |
| Grow | Energy | Energy use per gram, log scale | `01c_thermodynamic_emergence_of_life.md` 93-131 |
| Test | Understood | Bridges as solid as each link is established | `cross_level_tracing.md` 90-97 |

## Rules for the page

- Each model computes its result in the browser. The page calls them illustrations. The atom, molecule, RNA polymerase, ribosome, religion and level scenes are drawings with no outcome to compute.
- The RNA polymerase and ribosome scenes aren't to scale: a real protein needs three units of RNA for each of its own. No page in `docs/` names either molecule. RNA polymerase is the owner's request, and both are standard biology.
- Only the energy rate density chart shows measured values. It carries the caveat from its source.
- Status, sources, caveats and open tests sit in one closed list at the end of the story.
- All text is in the HTML without scripts. Reduced motion removes drift and easing.
