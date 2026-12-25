/** Facts the story shows, each restated from the page named above it. */
/** docs/theory/02_5_entity_interaction.md, "The Survival Threshold". */
export const domains = [
  ['Cell', 'Metabolism', 'Basal metabolic rate'],
  ['Organism', 'Respiration and repair', 'Resting energy expenditure'],
  ['Firm', 'Revenue cycle', 'Fixed costs and depreciation'],
  ['Nation-state', 'Tax base and governance', 'Minimum viable state budget'],
  ['Language', 'Speakers who raise new speakers', 'Minimum viable speech community'],
  ['Belief system', 'Practitioners who pass it on', 'Minimum viable mimetic network'],
];

/** docs/theory/01c_thermodynamic_emergence_of_life.md, section 2 (Chaisson). Units: erg per second per gram. */
export const energyRates: [name: string, value: number, short: string][] = [
  ['Galaxies (Milky Way)', .5, 'Galaxy'], ['Stars (Sun)', 2, 'Sun'], ['Earth’s climasphere', 75, 'Climasphere'], ['Plants', 900, 'Plants'],
  ['Animals (fish, amphibians)', 3000, 'Fish'], ['Mammals and birds', 20000, 'Mammals'], ['Human brain', 150000, 'Brain'], ['Modern human society', 500000, 'Society'],
];

/** docs/theory/cross_level_tracing.md, "Status of cross-level derivation". `strength` sets how solid the link is drawn. */
export const transitions = [
  { from: 'Physics', to: 'Chemistry', status: 'Established', strength: 3, note: 'Derived by quantum chemistry, not by Epimechanics.' },
  { from: 'Chemistry', to: 'Biology', status: 'Partial', strength: 2, note: 'Molecular simulations bridge parts of the gap. The origin of life is unsolved.' },
  { from: 'Biology', to: 'Psychology', status: 'Correlates exist', strength: 1, note: 'Neural correlates of mental states exist. A correlate isn’t a derivation.' },
  { from: 'Psychology', to: 'Institutions', status: 'Unsolved', strength: 0, note: 'No accepted method gets from one to the other.' },
];

/** Published result pages other than the first evidence reader. Titles are the pages' own. */
export const otherResults = [
  { title: 'Two compact records, different missed decisions', href: '/experiments/results/2026-11-26-decision-pilot' },
  { title: 'Two record methods tied on 24 new simulated cases', href: '/experiments/results/2026-11-26-fresh-decision-comparison' },
  { title: 'A complete record can still contain a wrong verification', href: '/experiments/results/2026-11-26-decision-information-limits' },
  { title: 'Separate questions recovered the missing evidence, at a larger reading budget', href: '/experiments/results/2026-11-26-retrieval-probe' },
  { title: 'A delivery protocol ready to test', href: '/experiments/results/2026-11-26-dated-delivery-preparation' },
  { title: 'One real delivery, checked against its source', href: '/experiments/results/2026-11-26-first-dated-delivery' },
  { title: 'TP Bridge Report: Instrumentation, Results, and Readiness', href: '/experiments/tp_bridge_report' },
  { title: 'Public Validation Report: TP Bridge Experimental Progress', href: '/experiments/tp_bridge_public_validation_report' },
];

export const tests = [
  { claim: 'Repair relative to wear sets how long a thing lasts.', against: 'The ratio fails to predict persistence at two or more levels of a system.', href: '/theory/cross_level_tracing' },
  { claim: 'Structure carries over from one level to the next.', against: 'The way disturbances spread at one level shows no statistical link to the way they spread at the next.', href: '/theory/cross_level_tracing' },
  { claim: 'Self-sustaining chemistry switches on at a sharp threshold.', against: 'The change turns out to be gradual, with none of the signs of a phase transition.', href: '/theory/01c_thermodynamic_emergence_of_life' },
  { claim: 'An institution fails first at its least repaired part.', against: 'Repair rates measured beforehand don’t show where it fails.', href: '/theory/persistence_reversal' },
];
