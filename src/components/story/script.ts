import * as scenes from './scenes';
import type { Simulation } from './scenes';

export type Part = 'Assemble' | 'Survive' | 'Grow' | 'Test';
export type Scene = {
  id: string; part: Part; make: () => Simulation; ticks: number;
  /** Shown one at a time, evenly over the scene. A scene takes one screen of scrolling per line, or `screens`. */
  lines: string[];
  screens?: number;
  /** Names the live curve, for scenes that have one. */
  curve?: string;
  zoom?: [number, number];
  status: string; note?: string; source: { href: string; label: string; at: string };
};

const causors = (label: string, at: string) => ({ href: '/theory/01_5_causors', label, at });
const life = (label: string, at: string) => ({ href: '/theory/01c_thermodynamic_emergence_of_life', label, at });
const reversal = (label: string, at: string) => ({ href: '/theory/persistence_reversal', label, at });
const interaction = (label: string, at: string) => ({ href: '/theory/02_5_entity_interaction', label, at });
const meta = (label: string, at: string) => ({ href: '/theory/02_meta_entities', label, at });

/** The climb from atoms to society. `at` gives the lines of the page that support each scene. */
export const script: Scene[] = [
  { id: 'atom', part: 'Assemble', make: scenes.atom, ticks: 160, lines: ['Strip the electrons off an atom. The protons are fine.'], zoom: [1.12, .95], status: 'From physics', source: reversal('The persistence reversal', '49') },
  { id: 'molecule', part: 'Assemble', make: scenes.molecule, ticks: 160, lines: ['Break a molecule. Its atoms survive.'], status: 'From chemistry', source: reversal('The persistence reversal', '50') },
  { id: 'flame', part: 'Assemble', make: scenes.flame, ticks: 700, lines: ['A flame makes the heat that feeds it.', 'Until the wax is gone.'], curve: 'heat', status: 'Worked example', source: causors('The candle flame, layer by layer', '117-133') },
  { id: 'polymerase', part: 'Assemble', make: scenes.polymerase, ticks: 160, lines: ['RNA polymerase reads DNA and builds RNA, one link at a time.'], screens: 2, status: 'From biology', note: 'This is standard biology. The linked page covers only the general path from DNA to protein.', source: reversal('How a cell repairs itself from DNA', '83') },
  { id: 'ribosome', part: 'Assemble', make: scenes.ribosome, ticks: 160, lines: ['Ribosomes read that RNA and build proteins.', 'In a cell, those proteins help make even more molecules.'], screens: 3, status: 'From biology', note: 'This is standard biology. The linked page covers only protein synthesis in general.', source: causors('How a cell remakes its own machinery', '285') },
  { id: 'cell', part: 'Survive', make: scenes.cell, ticks: 620, lines: ['A cell lasts while repair outpaces wear.', 'If repair falls behind, the cell dissolves.'], curve: 'intact', status: 'Idea, not yet tested', source: interaction('The survival condition', '66-91') },
  { id: 'heredity', part: 'Survive', make: scenes.heredity, ticks: 600, lines: ['Each copy keeps what the last one gained.'], curve: 'coupling to its surroundings', status: 'Idea, not yet tested', source: life('Heredity as coupling transmission', '183-200') },
  { id: 'body', part: 'Survive', make: scenes.body, ticks: 640, lines: ['Most of your cells get replaced.', 'You’re still here.'], curve: 'original cells left', zoom: [1.04, 1], status: 'Structured hypothesis, not yet measured', source: reversal('What replaces its parts and persists', '55-57') },
  { id: 'company', part: 'Survive', make: scenes.company, ticks: 520, lines: ['People leave. The institution stays.', 'Unless what they know leaves with them.'], curve: 'still connected', status: 'Idea, not yet tested', source: reversal('What an institution has to repair', '57, 102') },
  { id: 'country', part: 'Survive', make: scenes.country, ticks: 900, lines: ['A country buys abroad what it used to make.', 'Then the supply stops.'], curve: 'supply', status: 'Idea, not yet tested', note: 'This isn’t an argument against trade.', source: interaction('The dependency trap', '172-203') },
  { id: 'religion', part: 'Grow', make: scenes.religion, ticks: 300, lines: ['A religion lives in people, in texts, and in ideas that spread.'], screens: 2, status: 'Idea, not yet tested', source: meta('A major world religion', '203-211') },
  { id: 'levels', part: 'Grow', make: scenes.levels, ticks: 160, lines: ['Cells make up people.', 'People make up firms.', 'Firms make up an economy.'], zoom: [1.06, 1], status: 'Research program', source: interaction('From cell to civilization', '246-290') },
  { id: 'energy', part: 'Grow', make: scenes.energy, ticks: 160, lines: ['Gram for gram, society uses energy a million times faster than a galaxy.'], status: 'Outside estimates, and a crude measure', source: life('The energy budget of self-maintenance', '93-131') },
  { id: 'known', part: 'Test', make: scenes.known, ticks: 160, lines: ['How well is each step up understood?', 'The theory behind this story still has to be tested.'], status: 'Status of the evidence', source: { href: '/theory/cross_level_tracing', label: 'Status of cross-level derivation', at: '90-97' } },
];

export const parts: Part[] = ['Assemble', 'Survive', 'Grow', 'Test'];
export const opening = { make: scenes.dust, ticks: 160 };
export const span = (s: Scene) => s.screens ?? s.lines.length;
/** Screens of scrolling before each scene starts; the opening takes the first one. */
export const starts = script.reduce<number[]>((all, s, i) => [...all, i ? all[i - 1] + span(script[i - 1]) : 1], []);
export const screens = 1 + script.reduce((n, s) => n + span(s), 0);
