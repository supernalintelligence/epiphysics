import type { Controls, ModelId } from './models';

export type Control =
  | { kind: 'range'; key: string; label: string; min: number; max: number; step: number; initial: number; low: string; high: string; names?: string[] }
  | { kind: 'switch'; key: string; label: string; initial: 0 | 1 }
  | { kind: 'more'; key: string; label: string; initial: 0; max: number };
export type Part = 'Assemble' | 'Survive' | 'Grow';
export type Chapter = {
  id: ModelId; part: Part; title: string; body: string[]; controls: Control[];
  status: string; source: { href: string; label: string };
};

/** Every statement restates the linked theory page. docs/planning/story-page.md lists the sections used. */
export const chapters: Chapter[] = [
  {
    id: 'bond', part: 'Assemble', title: 'One thing reliably changes another',
    body: [
      'Epimechanics starts with a bond: a recurring causal pattern, where a change in one thing reliably produces a change in another.',
      'A single bond can’t sustain itself. In an open chain, a change passes along and dissipates. When it reaches the end, nothing is left to start the next round.',
    ],
    controls: [], status: 'Definition', source: { href: '/theory/01_5_causors', label: 'Bonds and loops' },
  },
  {
    id: 'loop', part: 'Assemble', title: 'The chain closes into a loop',
    body: [
      'A candle flame is four bonds in a circle. Heat melts wax. Melted wax turns to vapor. Vapor burns. Burning makes heat.',
      'A closed loop is the first structure that regenerates the conditions for its own continuation. Epimechanics calls this auto-causal. It doesn’t mean self-contained: take the wax away and the flame goes out.',
    ],
    controls: [{ kind: 'switch', key: 'wax', label: 'Wax supply', initial: 1 }],
    status: 'Worked example', source: { href: '/theory/01_5_causors', label: 'The candle flame, layer by layer' },
  },
  {
    id: 'threshold', part: 'Assemble', title: 'Past a threshold, a network appears',
    body: [
      'In Stuart Kauffman’s account of early chemistry, the number of possible reactions grows faster than the number of kinds of molecule. At a critical point, a set of molecules appears that help make each other. No single molecule copies itself. The network does.',
      'Add links and watch the largest group. It stays small, then takes in most of the dots over a short range. Random links are a stand-in here for chemistry.',
    ],
    controls: [{ kind: 'range', key: 'links', label: 'Average links per dot', min: 0, max: 3, step: .1, initial: .6, low: 'none', high: '3' }],
    status: 'Predicted by several theories. Not yet observed in a prebiotic chemistry experiment', source: { href: '/theory/01c_thermodynamic_emergence_of_life', label: 'The emergence of life' },
  },
  {
    id: 'repair', part: 'Survive', title: 'Repair has to keep up with wear',
    body: [
      'Existing is something an entity has to keep doing. At least one of its loops must stay intact, and repair must keep pace with internal wear. If either fails, the entity dissolves.',
      'In this model only intact bonds can do repairs. Raise the wear, or lower the repair, and find the point where the ring can’t hold.',
    ],
    controls: [
      { kind: 'range', key: 'wear', label: 'Wear', min: 0, max: 1, step: .05, initial: .3, low: 'none', high: 'fast' },
      { kind: 'range', key: 'repair', label: 'Repair', min: 0, max: 1, step: .05, initial: 1, low: 'none', high: 'fast' },
    ],
    status: 'Idea, not yet tested', source: { href: '/theory/02_5_entity_interaction', label: 'The survival condition' },
  },
  {
    id: 'parts', part: 'Survive', title: 'The parts leave and the pattern stays',
    body: [
      'Protons outlive atoms, and atoms outlive molecules. Further up, this reverses. Cells outlive their molecules, organisms outlive their cells, and institutions outlive their people.',
      'The reversal comes from active repair, and that repair needs information: a pattern that directs what replaces each worn part. Turn replacement off and the pattern goes with its parts.',
    ],
    controls: [{ kind: 'switch', key: 'replace', label: 'Replace worn parts', initial: 1 }],
    status: 'Structured hypothesis, not yet measured', source: { href: '/theory/persistence_reversal', label: 'The persistence reversal' },
  },
  {
    id: 'keystone', part: 'Survive', title: 'A few bonds carry the load',
    body: [
      'Bonds don’t all count equally. Biological systems tolerate most mutations, but a few are lethal. The theory calls the load-bearing ones keystones.',
      'Removing a dot here removes its bonds. Remove some outer dots, then remove the center. After that, add backup links and try again. Redundancy at the keystone is one of the design principles the theory page lists.',
    ],
    controls: [
      { kind: 'more', key: 'outer', label: 'Remove an outer dot', initial: 0, max: 40 },
      { kind: 'switch', key: 'center', label: 'Remove the center', initial: 0 },
      { kind: 'switch', key: 'backup', label: 'Add backup links', initial: 0 },
    ],
    status: 'Idea, not yet tested', source: { href: '/theory/02_5_entity_interaction', label: 'Keystone bonds' },
  },
  {
    id: 'supply', part: 'Grow', title: 'Help from outside can cost strength inside',
    body: [
      'No entity is self-contained. Each one imports food, energy, materials, people or information that feed its loops. Some imports add to a loop. Others replace what the loop was doing, and the loop shrinks.',
      'Total power looks steady while the supply runs. Cut the supply to see what the entity can still do by itself. The theory page is clear that this isn’t an argument against trade. It asks which loops are worth keeping.',
    ],
    controls: [
      { kind: 'range', key: 'imports', label: 'Share of needs imported', min: 0, max: 1, step: .05, initial: .7, low: 'none', high: 'all' },
      { kind: 'switch', key: 'cut', label: 'Cut the supply', initial: 0 },
    ],
    status: 'Idea, not yet tested', source: { href: '/theory/02_5_entity_interaction', label: 'The dependency trap' },
  },
  {
    id: 'copies', part: 'Grow', title: 'Copies start where the last one stopped',
    body: [
      'Without heredity, every new structure has to find a good way of drawing on energy from scratch. With heredity, each generation begins where the one before it stopped, so good arrangements accumulate.',
      'Copying has to be accurate enough. Lower the accuracy to start a new run, and see how much of the gain is lost.',
    ],
    controls: [{ kind: 'range', key: 'fidelity', label: 'Copying accuracy', min: 0, max: 1, step: .02, initial: .98, low: 'random', high: 'exact' }],
    status: 'Idea, not yet tested', source: { href: '/theory/01c_thermodynamic_emergence_of_life', label: 'Heredity as coupling transmission' },
  },
  {
    id: 'levels', part: 'Grow', title: 'Groups become the dots of the next level',
    body: [
      'Herbert Simon’s test for a real unit is that the coupling inside it is much stronger than the coupling between it and its neighbors. When that holds, the group acts as one thing and can become a part of something larger.',
      'The theory nests cells in people, people in firms, and firms in an economy. Each level has its own loops and its own survival threshold. The numbers here are far smaller than real ones.',
    ],
    controls: [{ kind: 'range', key: 'level', label: 'Level of description', min: 0, max: 3, step: 1, initial: 0, low: 'cells', high: 'economy', names: ['cells', 'people', 'firms', 'economy'] }],
    status: 'Research program. See the status of each step below', source: { href: '/theory/02_meta_entities', label: 'When an aggregate becomes an entity' },
  },
  {
    id: 'layers', part: 'Grow', title: 'Ideas join in, and need carriers',
    body: [
      'A major world religion exists as people and places, as records such as texts and laws, and as ideas that pass from mind to mind. Records let it persist when individual people are replaced. Ideas let one practitioner seed a new population.',
      'Records and ideas need something physical to exist and act. Switch each layer off to see what the theory says is lost.',
    ],
    controls: [
      { kind: 'switch', key: 'people', label: 'People and places', initial: 1 },
      { kind: 'switch', key: 'records', label: 'Records', initial: 1 },
      { kind: 'switch', key: 'ideas', label: 'Ideas', initial: 1 },
    ],
    status: 'Idea, not yet tested', source: { href: '/theory/02_meta_entities', label: 'Three substrates of a meta-entity' },
  },
];

export const initialControls = (chapter: Chapter): Controls => Object.fromEntries(chapter.controls.map(c => [c.key, c.initial]));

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
export const energyRates: [string, number][] = [
  ['Galaxies (Milky Way)', .5], ['Stars (Sun)', 2], ['Earth’s climasphere', 75], ['Plants', 900],
  ['Animals (fish, amphibians)', 3000], ['Mammals and birds', 20000], ['Human brain', 150000], ['Modern human society', 500000],
];

/** docs/theory/cross_level_tracing.md, "Status of cross-level derivation". `strength` sets how solid the link is drawn. */
export const transitions = [
  { from: 'Physics', to: 'Chemistry', status: 'Established', strength: 3, note: 'Derived by quantum chemistry, not by Epimechanics.' },
  { from: 'Chemistry', to: 'Biology', status: 'Partial', strength: 2, note: 'Molecular simulations bridge parts of the gap. The origin of life is unsolved.' },
  { from: 'Biology', to: 'Psychology', status: 'Correlates only', strength: 1, note: 'Neural correlates of mental states exist. A correlate isn’t a derivation.' },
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
