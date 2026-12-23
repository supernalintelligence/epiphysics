import * as scenes from './scenes';
import type { Simulation } from './scenes';

export type Part = 'Assemble' | 'Survive' | 'Grow' | 'Test';
export type Scene = {
  id: string; part: Part; make: () => Simulation; ticks: number;
  /** One line per screen of scrolling. */
  lines: string[];
  /** Names the live curve, for scenes that have one. */
  curve?: string;
  zoom?: [number, number];
  status: string; source: { href: string; label: string; at: string };
};

const causors = (label: string, at: string) => ({ href: '/theory/01_5_causors', label, at });
const life = (label: string, at: string) => ({ href: '/theory/01c_thermodynamic_emergence_of_life', label, at });
const reversal = (label: string, at: string) => ({ href: '/theory/persistence_reversal', label, at });
const interaction = (label: string, at: string) => ({ href: '/theory/02_5_entity_interaction', label, at });
const meta = (label: string, at: string) => ({ href: '/theory/02_meta_entities', label, at });

/** The climb from atoms to society. `at` gives the lines of the page that support each scene. */
export const script: Scene[] = [
  { id: 'atom', part: 'Assemble', make: scenes.atom, ticks: 160, lines: ['Strip an atom. Its protons are fine.'], zoom: [1.12, .95], status: 'From physics', source: reversal('The persistence reversal', '49') },
  { id: 'molecule', part: 'Assemble', make: scenes.molecule, ticks: 160, lines: ['Break a molecule. Its atoms survive.'], status: 'From chemistry', source: reversal('The persistence reversal', '50') },
  { id: 'flame', part: 'Assemble', make: scenes.flame, ticks: 700, lines: ['A flame makes the heat that feeds it.', 'Until the wax is gone.'], curve: 'heat', status: 'Worked example', source: causors('The candle flame, layer by layer', '117-133') },
  { id: 'network', part: 'Assemble', make: scenes.network, ticks: 160, lines: ['Add enough links,', 'and molecules can start making each other.'], curve: 'joined up', status: 'Predicted by several theories. Not yet observed in a prebiotic chemistry experiment', source: life('The emergence of life', '135-159') },
  { id: 'cell', part: 'Survive', make: scenes.cell, ticks: 620, lines: ['A cell replaces its molecules and stays a cell.', 'If repair falls behind, they dissolve.'], curve: 'intact', status: 'Idea, not yet tested', source: interaction('The survival condition', '66-91') },
  { id: 'heredity', part: 'Survive', make: scenes.heredity, ticks: 600, lines: ['Each copy starts where the last one stopped.'], curve: 'fit with its surroundings', status: 'Idea, not yet tested', source: life('Heredity as coupling transmission', '183-200') },
  { id: 'body', part: 'Survive', make: scenes.body, ticks: 640, lines: ['Most of your cells get replaced.', 'You’re still here.'], curve: 'original cells left', zoom: [1.04, 1], status: 'Structured hypothesis, not yet measured', source: reversal('What replaces its parts and persists', '55-57') },
  { id: 'company', part: 'Survive', make: scenes.company, ticks: 520, lines: ['People leave. The institution stays.', 'Unless it loses the few it depends on.'], curve: 'still connected', status: 'Idea, not yet tested', source: reversal('What an institution has to repair', '57, 102') },
  { id: 'country', part: 'Grow', make: scenes.country, ticks: 900, lines: ['A country buys abroad what it used to make.', 'Then the supply stops.'], curve: 'power available', status: 'Idea, not yet tested', source: interaction('The dependency trap', '172-203') },
  { id: 'religion', part: 'Grow', make: scenes.religion, ticks: 300, lines: ['A religion is people,', 'the texts they keep,', 'and ideas that spread.'], status: 'Idea, not yet tested', source: meta('A major world religion', '203-211') },
  { id: 'levels', part: 'Grow', make: scenes.levels, ticks: 160, lines: ['Cells', 'make people', 'make firms', 'make an economy.'], zoom: [1.06, 1], status: 'Research program', source: interaction('From cell to civilization', '246-290') },
  { id: 'energy', part: 'Grow', make: scenes.energy, ticks: 160, lines: ['Gram for gram, we use energy a million times faster than a galaxy.'], status: 'Outside estimates, and a crude measure', source: life('The energy budget of self-maintenance', '93-131') },
  { id: 'known', part: 'Test', make: scenes.known, ticks: 160, lines: ['How much of this climb is understood?', 'The theory still has to be tested.'], status: 'Status of the evidence', source: { href: '/theory/cross_level_tracing', label: 'Status of cross-level derivation', at: '90-97' } },
];

export const parts: Part[] = ['Assemble', 'Survive', 'Grow', 'Test'];
export const opening = { make: scenes.dust, ticks: 160 };
/** Screens of scrolling before each scene starts; the opening takes the first one. */
export const starts = script.reduce<number[]>((all, s, i) => [...all, i ? all[i - 1] + script[i - 1].lines.length : 1], []);
export const screens = 1 + script.reduce((n, s) => n + s.lines.length, 0);
