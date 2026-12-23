/**
 * Small models behind the story page. Each one computes its outcome tick by tick;
 * nothing here is measured data. Dots keep their identity across every model, so
 * the renderer can move the same 216 dots from one chapter to the next.
 */
export const DOTS = 216;
export const TICKS_PER_SECOND = 30;
export const HISTORY = 20 * TICKS_PER_SECOND;

export type Tone = 'field' | 'base' | 'mark';
export type Dot = { x: number; y: number; r: number; tone: Tone; alpha: number };
export type Edge = { a: number; b: number; alpha: number; tone: Tone };
export type Label = { x: number; y: number; text: string };
export type Frame = { dots: Dot[]; edges: Edge[]; labels: Label[] };
export type Series = { label: string; tone: 'base' | 'mark'; points: [number, number][] };
export type Chart = {
  title: string; xLabel: string; xMax: number; series: Series[];
  limit?: { value: number; label: string }; marker?: [number, number]; ends?: [string, string];
};
export type Controls = Record<string, number>;
export interface Model { step(c: Controls): void; frame(): Frame; chart(): Chart | null; readout(): string }

export function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const normal = (rng: () => number) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
const percent = (v: number) => `${Math.round(v * 100)}%`;

const scatter = (() => {
  const rng = random(7);
  return Array.from({ length: DOTS }, () => ({ x: (rng() * 2 - 1) * 1.45, y: (rng() * 2 - 1) * 1.05 }));
})();
/** Unassembled dots: the background every structure is built from. */
const field = (): Dot[] => scatter.map(p => ({ ...p, r: 1.6, tone: 'field', alpha: .4 }));
const disc = (count: number, radius: number, cx = 0, cy = 0) => Array.from({ length: count }, (_, i) => {
  const a = i * 2.399963, d = radius * Math.sqrt((i + .5) / count);
  return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d };
});
const near = (points: { x: number; y: number }[], reach: number) => {
  const pairs: [number, number][] = [];
  points.forEach((p, i) => { for (let j = i + 1; j < points.length; j++) if (Math.hypot(p.x - points[j].x, p.y - points[j].y) < reach) pairs.push([i, j]); });
  return pairs;
};
const trace = () => {
  const values: number[] = []; let rolled = false;
  return {
    push(v: number) { values.push(v); if (values.length > HISTORY) { values.shift(); rolled = true; } },
    // Once the oldest values drop off, the left edge is no longer the start.
    axis: () => ({ xLabel: 'time', xMax: HISTORY / TICKS_PER_SECOND, ends: (rolled ? ['20 seconds ago', 'now'] : ['start', 'later']) as [string, string] }),
    points: (): [number, number][] => values.map((v, i) => [i / TICKS_PER_SECOND, v]),
  };
};

/** Size of the largest connected group among the live nodes. */
export function largestGroup(count: number, pairs: [number, number][], alive: (i: number) => boolean = () => true) {
  const parent = Array.from({ length: count }, (_, i) => i);
  const root = (i: number): number => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
  for (const [a, b] of pairs) if (alive(a) && alive(b)) parent[root(a)] = root(b);
  const groups = new Map<number, number[]>();
  for (let i = 0; i < count; i++) if (alive(i)) { const r = root(i); groups.set(r, [...(groups.get(r) ?? []), i]); }
  return [...groups.values()].reduce<number[]>((best, g) => g.length > best.length ? g : best, []);
}

export function bondModel(): Model {
  const count = 6; let position = 0;
  const level = (i: number) => {
    const reached = position - i;
    return reached < 0 ? 0 : Math.pow(.55, i) * Math.exp(-reached * .8);
  };
  return {
    step() { position = position > 7 ? 0 : position + .045; },
    frame() {
      const dots = field(), edges: Edge[] = [];
      for (let i = 0; i < count; i++) {
        const v = level(i);
        dots[i] = { x: -1 + i * .4, y: 0, r: 5 + v * 9, tone: v > .04 ? 'mark' : 'base', alpha: 1 };
        if (i) edges.push({ a: i - 1, b: i, alpha: .75, tone: 'base' });
      }
      return { dots, edges, labels: [{ x: -1, y: -.24, text: 'a change goes in' }, { x: 1, y: -.24, text: 'it fades out' }] };
    },
    chart: () => null,
    readout: () => 'An open chain. Each step passes on less than it received, and nothing feeds back to the start. Each repeat here is a new push from outside.',
  };
}

export function flameModel(): Model {
  let heat = .15, fuel = 1, phase = 0; const history = trace();
  return {
    step(c) {
      fuel = c.wax ?? 1;
      heat += fuel ? .07 * heat * (1 - heat) : -.035 * heat;
      if (!fuel && heat < .02) heat = 0;
      phase = (phase + .06 * heat) % 4; history.push(heat);
    },
    frame() {
      const dots = field(), edges: Edge[] = [];
      const names = ['heat', 'melted wax', 'vapor', 'combustion'];
      const spots = [[0, .62], [.72, 0], [0, -.62], [-.72, 0]];
      spots.forEach(([x, y], i) => {
        const gap = Math.min(Math.abs(phase - i), 4 - Math.abs(phase - i));
        dots[i] = { x, y, r: 6 + 9 * heat * Math.max(0, 1 - gap), tone: heat > .05 ? 'mark' : 'base', alpha: 1 };
        edges.push({ a: i, b: (i + 1) % 4, alpha: .2 + .7 * heat, tone: heat > .05 ? 'mark' : 'base' });
      });
      for (let i = 0; i < 24; i++) dots[4 + i] = { x: 1.15 + (i % 4) * .07, y: .16 + Math.floor(i / 4) * .08, r: 2.4, tone: 'base', alpha: fuel ? .9 : 0 };
      const labels = names.map((text, i) => ({ x: spots[i][0], y: spots[i][1] + (i === 0 ? .2 : -.24), text }));
      if (fuel) labels.push({ x: 1.25, y: .72, text: 'wax' });
      return { dots, edges, labels };
    },
    chart: () => ({ ...history.axis(), title: 'Heat in the loop', series: [{ label: 'heat', tone: 'mark', points: history.points() }] }),
    readout: () => heat === 0 ? (fuel ? 'The wax is back, but there is no heat left to melt it. The loop has to be lit again.' : 'The flame is out.')
      : fuel ? 'Combustion makes the heat that melts the next wax. The loop runs.' : 'No new wax. The loop is losing heat.',
  };
}

const KINDS = 120;
const LINKS = (() => {
  const rng = random(41), pairs: [number, number][] = [], seen = new Set<number>();
  while (pairs.length < KINDS * 1.5) {
    const a = Math.floor(rng() * KINDS), b = Math.floor(rng() * KINDS), key = Math.min(a, b) * KINDS + Math.max(a, b);
    if (a !== b && !seen.has(key)) { seen.add(key); pairs.push([a, b]); }
  }
  return pairs;
})();
/** Share of dots in the largest group for a given average number of links per dot. */
export const connectedShare = (perDot: number) => largestGroup(KINDS, LINKS.slice(0, Math.round(perDot * KINDS / 2))).length / KINDS;
const thresholdCurve: [number, number][] = Array.from({ length: 61 }, (_, i) => [i / 20, connectedShare(i / 20)]);
export function thresholdModel(): Model {
  const home = disc(KINDS, .95); let perDot = 0;
  return {
    step(c) { perDot = c.links ?? .6; },
    frame() {
      const pairs = LINKS.slice(0, Math.round(perDot * KINDS / 2)), group = new Set(largestGroup(KINDS, pairs));
      const dots = field();
      home.forEach((p, i) => { dots[i] = { ...p, r: group.has(i) ? 4.4 : 3, tone: group.has(i) && group.size > 2 ? 'mark' : 'base', alpha: 1 }; });
      const edges = pairs.map(([a, b]): Edge => { const inside = group.has(a) && group.size > 2; return { a, b, alpha: inside ? .5 : .3, tone: inside ? 'mark' : 'base' }; });
      return { dots, edges, labels: [] };
    },
    chart: () => ({ title: 'Share of dots in the largest group', xLabel: 'average links per dot', xMax: 3, ends: ['0', '3'], series: [{ label: 'largest group', tone: 'mark', points: thresholdCurve }], marker: [perDot, connectedShare(perDot)] }),
    readout: () => `${perDot.toFixed(1)} links per dot. The largest group holds ${percent(connectedShare(perDot))} of the dots.`,
  };
}

/** Intact bonds do the repairing, so on average dy = repair*y*(1-y) - wear*y: it lasts only when repair exceeds wear. */
export function repairModel(seed = 11): Model {
  const count = 48, rng = random(seed), pairs: [number, number][] = [];
  for (let i = 0; i < count; i++) pairs.push([i, (i + 1) % count], [i, (i + 2) % count]);
  let whole = pairs.map(() => true), wear = 0, repair = 0, byChance = false; const history = trace();
  const share = () => whole.filter(Boolean).length / whole.length;
  return {
    step(c) {
      wear = c.wear ?? .3; repair = c.repair ?? 1;
      const y = share();
      whole = whole.map(ok => ok ? rng() >= wear * .05 : rng() < repair * y * .05);
      if (y > 0 && share() === 0) byChance = repair > wear;
      history.push(share());
    },
    frame() {
      const dots = field(), held = new Array(count).fill(0);
      pairs.forEach(([a, b], i) => { if (whole[i]) { held[a]++; held[b]++; } });
      for (let i = 0; i < count; i++) {
        const a = i / count * Math.PI * 2, loose = 1 - held[i] / 4, d = .72 + loose * (.08 + .3 * ((i * 7) % 5) / 5);
        dots[i] = held[i] ? { x: Math.cos(a) * d, y: Math.sin(a) * d, r: 4.6, tone: 'base', alpha: 1 } : { ...dots[i], r: 2.6, alpha: .7 };
      }
      return { dots, edges: pairs.flatMap(([a, b], i): Edge[] => whole[i] ? [{ a, b, alpha: .7, tone: 'base' }] : []), labels: [] };
    },
    chart: () => ({ ...history.axis(), title: 'Share of bonds intact', series: [{ label: 'intact bonds', tone: 'base', points: history.points() }] }),
    readout() {
      const y = share();
      if (y === 0) return byChance ? 'Dissolved. Repair was faster than wear on average, but a ring this small can lose its last bonds by chance.' : 'Dissolved. No intact bonds are left to do any repair.';
      if (wear === 0) return `No wear, so nothing breaks. ${percent(y)} of the bonds are intact.`;
      return repair > wear ? `Repair is faster than wear. ${percent(y)} of the bonds are intact.` : `Wear has caught up with repair. ${percent(y)} of the bonds are intact.`;
    },
  };
}

export function turnoverModel(seed = 23): Model {
  const slots = 61, rng = random(seed), place = disc(slots, .78), pairs = near(place, .24);
  const occupant = Array.from({ length: slots }, (_, i) => i), first = new Array(slots).fill(true), empty = new Array(slots).fill(0);
  const waiting = Array.from({ length: DOTS - slots }, (_, i) => slots + i);
  let replace = 1; const originals = trace(), pattern = trace();
  const filled = () => occupant.filter(d => d >= 0).length / slots;
  const kept = () => occupant.filter((d, i) => d >= 0 && first[i]).length / slots;
  return {
    step(c) {
      replace = c.replace ?? 1;
      for (let i = 0; i < slots; i++) {
        if (occupant[i] >= 0) { if (rng() < .006) { waiting.push(occupant[i]); occupant[i] = -1; first[i] = false; empty[i] = 0; } }
        else if (replace && ++empty[i] > 8) occupant[i] = waiting.shift() as number;
      }
      originals.push(kept()); pattern.push(filled());
    },
    frame() {
      const dots = field();
      occupant.forEach((d, i) => { if (d >= 0) dots[d] = { ...place[i], r: 4.8, tone: first[i] ? 'mark' : 'base', alpha: 1 }; });
      return { dots, edges: pairs.flatMap(([a, b]): Edge[] => occupant[a] >= 0 && occupant[b] >= 0 ? [{ a: occupant[a], b: occupant[b], alpha: .4, tone: 'base' }] : []), labels: [] };
    },
    chart: () => ({ ...pattern.axis(), title: 'What is still there', series: [{ label: 'the pattern', tone: 'base', points: pattern.points() }, { label: 'original parts', tone: 'mark', points: originals.points() }] }),
    readout: () => `${percent(kept())} of the original parts remain. ${percent(filled())} of the pattern is filled.`,
  };
}

const BRANCHES = 5, LEAVES = 8, WEB = 1 + BRANCHES + BRANCHES * LEAVES;
export function keystoneModel(): Model {
  const place = [{ x: 0, y: 0 }], spokes: [number, number][] = [], ring: [number, number][] = [];
  for (let b = 0; b < BRANCHES; b++) {
    const a = b / BRANCHES * Math.PI * 2 + Math.PI / 2;
    place.push({ x: Math.cos(a) * .48, y: Math.sin(a) * .48 }); spokes.push([0, 1 + b]); ring.push([1 + b, 1 + (b + 1) % BRANCHES]);
  }
  for (let b = 0; b < BRANCHES; b++) for (let l = 0; l < LEAVES; l++) {
    const a = b / BRANCHES * Math.PI * 2 + Math.PI / 2 + (l - (LEAVES - 1) / 2) * .14, d = .86 + (l % 2) * .13;
    spokes.push([1 + b, place.length]); place.push({ x: Math.cos(a) * d, y: Math.sin(a) * d });
  }
  let outer = 0, center = 0, backup = 0; const history = trace();
  const alive = (i: number) => i === 0 ? !center : !(i > BRANCHES && ((i - BRANCHES - 1) * 7) % (BRANCHES * LEAVES) < outer);
  const pairs = () => backup ? [...spokes, ...ring] : spokes;
  const joined = () => largestGroup(WEB, pairs(), alive);
  return {
    step(c) { outer = Math.min(c.outer ?? 0, BRANCHES * LEAVES); center = c.center ?? 0; backup = c.backup ?? 0; history.push(joined().length / WEB); },
    frame() {
      const dots = field(), group = new Set(joined());
      place.forEach((p, i) => { if (alive(i)) dots[i] = { ...p, r: i === 0 ? 11 : i <= BRANCHES ? 6.5 : 4, tone: i === 0 ? 'mark' : 'base', alpha: group.has(i) ? 1 : .35 }; });
      return { dots, edges: pairs().flatMap(([a, b]): Edge[] => alive(a) && alive(b) ? [{ a, b, alpha: group.has(a) ? .65 : .2, tone: 'base' }] : []), labels: [] };
    },
    chart: () => ({ ...history.axis(), title: 'Share still connected', series: [{ label: 'largest connected piece', tone: 'base', points: history.points() }] }),
    readout: () => `${outer} outer ${outer === 1 ? 'dot' : 'dots'} removed, center ${center ? 'removed' : 'in place'}. ${percent(joined().length / WEB)} of the structure is still connected.`,
  };
}

export const SURVIVAL = .6;
export function supplyModel(): Model {
  const mine = disc(44, .5, -.72), theirs = disc(44, .5, .72), minePairs = near(mine, .17), theirPairs = near(theirs, .17);
  let own = 1, share = 0, cut = 0, flow = 0; const total = trace(), inner = trace();
  const available = () => Math.round((own + (cut ? 0 : share)) * 100) / 100; // Whole percent, as the readout shows it.
  return {
    step(c) {
      share = c.imports ?? .7; cut = c.cut ?? 0;
      // While supply lasts, the internal loop shrinks to what imports leave for it. Cut off, it holds above the threshold and dissolves below it.
      const target = cut ? (available() >= SURVIVAL ? own : 0) : 1 - share;
      own += (target - own) * (cut ? .012 : .018);
      flow = (flow + .012) % 1; total.push(Math.min(available(), 1)); inner.push(own);
    },
    frame() {
      const dots = field(), edges: Edge[] = [], power = Math.min(available(), 1), failing = power < SURVIVAL;
      mine.forEach((p, i) => { const out = i / 44 > power; dots[i] = out ? { ...dots[i], r: 2.6, alpha: .7 } : { ...p, r: 4.4, tone: failing ? 'mark' : 'base', alpha: 1 }; });
      theirs.forEach((p, i) => { dots[44 + i] = { ...p, r: 4.4, tone: 'base', alpha: .75 }; });
      minePairs.forEach(([a, b], i) => { if ((i * 13 % minePairs.length) / minePairs.length < own && a / 44 <= power && b / 44 <= power) edges.push({ a, b, alpha: .6, tone: 'base' }); });
      theirPairs.forEach(([a, b]) => edges.push({ a: 44 + a, b: 44 + b, alpha: .45, tone: 'base' }));
      const stream = cut ? 0 : Math.round(share * 14);
      for (let i = 0; i < stream; i++) { const t = (flow + i / stream) % 1; dots[88 + i] = { x: .3 - t * .6, y: Math.sin(i * 2.1) * .13, r: 3, tone: 'mark', alpha: 1 }; }
      return { dots, edges, labels: [{ x: -.72, y: -.7, text: 'this entity' }, { x: .72, y: -.7, text: 'its supplier' }] };
    },
    chart: () => ({ ...total.axis(), title: 'Power available to the entity', limit: { value: SURVIVAL, label: 'survival threshold' }, series: [{ label: 'total', tone: 'base', points: total.points() }, { label: 'from its own loops', tone: 'mark', points: inner.points() }] }),
    readout() {
      if (!cut) return share > 0 ? `Supply is running. The entity's own loops provide ${percent(own)} of what it uses.` : 'No imports. The entity runs on its own loops.';
      return available() >= SURVIVAL ? 'Supply is cut. The remaining loops are above the threshold, so the entity can still maintain itself.' : 'Supply is cut. The remaining loops are below the threshold, so the entity is dissolving.';
    },
  };
}

export function copyModel(seed = 5): Model {
  const count = 54, rng = random(seed), fresh = () => Math.min(1, Math.max(0, .2 + normal(rng) * .07));
  let copied = Array.from({ length: count }, fresh), blind = Array.from({ length: count }, fresh), tick = 0, generation = 0, fidelity: number | null = null;
  let withCopy: [number, number][] = [], without: [number, number][] = [];
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  const record = () => { withCopy.push([generation, mean(copied)]); without.push([generation, mean(blind)]); };
  record();
  const parent = () => { // Better-coupled dots leave more copies.
    const weights = copied.map(v => Math.exp(v * 9)); let pick = rng() * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < count; i++) { pick -= weights[i]; if (pick <= 0) return copied[i]; }
    return copied[count - 1];
  };
  return {
    step(c) {
      const accuracy = c.fidelity ?? .98;
      if (fidelity !== null && fidelity !== accuracy) { // A new accuracy is a new run from generation 0.
        copied = Array.from({ length: count }, fresh); blind = Array.from({ length: count }, fresh);
        withCopy = []; without = []; tick = 0; generation = 0; record();
      }
      fidelity = accuracy;
      if (generation >= 40 || ++tick % 14) return;
      copied = Array.from({ length: count }, () => rng() < accuracy ? Math.min(1, Math.max(0, parent() + normal(rng) * .03)) : fresh());
      blind = Array.from({ length: count }, fresh); generation++; record();
    },
    frame() {
      const dots = field(), column = (values: number[], start: number, cx: number, tone: Tone) => values.forEach((v, i) => {
        dots[start + i] = { x: cx + ((i * 37 % count) / count - .5) * .75, y: -.75 + v * 1.5, r: 4, tone, alpha: .95 };
      });
      column(copied, 0, -.78, 'base'); column(blind, count, .78, 'mark');
      return { dots, edges: [], labels: [{ x: -.78, y: -.96, text: 'with heredity' }, { x: .78, y: -.96, text: 'without heredity' }] };
    },
    chart: () => ({ title: 'Average coupling to the energy source', xLabel: 'generations', xMax: 40, ends: ['0', '40'], series: [{ label: 'with heredity', tone: 'base', points: [...withCopy] }, { label: 'without heredity', tone: 'mark', points: [...without] }] }),
    readout: () => `Generation ${generation}. Average coupling is ${percent(mean(copied))} with heredity and ${percent(mean(blind))} without.`,
  };
}

export const LEVELS = [{ one: 'cell', many: 'cells', count: 216 }, { one: 'person', many: 'people', count: 36 }, { one: 'firm', many: 'firms', count: 6 }, { one: 'economy', many: 'economy', count: 1 }];
export function levelModel(): Model {
  let level = 0;
  const circle = (i: number, d: number) => { const a = i / 6 * Math.PI * 2 + Math.PI / 6; return { x: Math.cos(a) * d, y: Math.sin(a) * d }; };
  const spot = (i: number) => {
    const firm = circle(Math.floor(i / 36), .72), person = circle(Math.floor(i / 6) % 6, .22), cell = circle(i % 6, .06);
    return { x: (level < 3 ? firm.x : 0) + (level < 2 ? person.x : 0) + (level < 1 ? cell.x : 0), y: (level < 3 ? firm.y : 0) + (level < 2 ? person.y : 0) + (level < 1 ? cell.y : 0) };
  };
  return {
    step(c) { level = c.level ?? 0; },
    frame() {
      const size = [2.8, 7, 16, 34][level], per = [1, 6, 36, 216][level], edges: Edge[] = [];
      const dots = Array.from({ length: DOTS }, (_, i): Dot => ({ ...spot(i), r: size, tone: level === 3 ? 'mark' : 'base', alpha: 1 }));
      // Tight links inside a group, loose links between groups.
      const units = DOTS / per;
      for (let a = 0; a < units; a++) for (let b = a + 1; b < units; b++) {
        if (Math.floor(a / 6) === Math.floor(b / 6)) edges.push({ a: a * per, b: b * per, alpha: .6, tone: 'base' });
        else if (Math.floor(a / 36) === Math.floor(b / 36) && a % 6 === 0 && b % 6 === 0) edges.push({ a: a * per, b: b * per, alpha: .16, tone: 'base' });
      }
      return { dots, edges, labels: [] };
    },
    chart: () => null,
    readout: () => level === 0 ? '216 cells in 36 tight groups. Links inside a group are strong. Links between groups are weak.'
      : level === 3 ? 'The same 216 dots, now read as one economy.' : `The same 216 dots, now read as ${LEVELS[level].count} ${LEVELS[level].many}.`,
  };
}

export function layersModel(): Model {
  const people = disc(60, .42, 0, -.5), records = disc(36, .3, -.72, .42), ideas = disc(36, .3, .72, .42);
  let on = [1, 1, 1], beat = 0;
  const places = [...people, ...records, ...ideas], layer = (i: number) => i < 60 ? 0 : i < 96 ? 1 : 2;
  const inner = near(places, .13), bridges: [number, number][] = [];
  for (let i = 0; i < 12; i++) bridges.push([i * 5, 60 + i * 3], [i * 5 + 2, 96 + i * 3], [61 + i * 2, 97 + i * 2]);
  // Records and ideas need people to carry them, so they cannot act alone.
  const active = (l: number) => Boolean(on[l] && on[0]);
  return {
    step(c) { on = [c.people ?? 1, c.records ?? 1, c.ideas ?? 1]; beat += .05; },
    frame() {
      const dots = field();
      places.forEach((p, i) => { const l = layer(i); if (on[l]) dots[i] = { ...p, r: active(l) ? 4.2 + .6 * Math.sin(beat + i) : 3.4, tone: active(l) && l === 0 ? 'mark' : 'base', alpha: active(l) ? 1 : .25 }; });
      const edges = [...inner.map(p => [p, .4] as const), ...bridges.map(p => [p, .3] as const)].flatMap(([[a, b], alpha]): Edge[] => active(layer(a)) && active(layer(b)) ? [{ a, b, alpha, tone: 'base' }] : []);
      return { dots, edges, labels: [{ x: 0, y: -1.02, text: 'people and places' }, { x: -.72, y: .84, text: 'records' }, { x: .72, y: .84, text: 'ideas' }] };
    },
    chart: () => null,
    readout() {
      if (!on[0]) return 'No people or places. Records and ideas need something physical to exist and act.';
      if (!on[1] && !on[2]) return 'Only the physical layer is left. The same people can carry a different meta-entity.';
      if (!on[1]) return 'No records. The part that persists when individual people are replaced is gone.';
      if (!on[2]) return 'No ideas passing from mind to mind. The part that lets one practitioner seed a new population is gone.';
      return 'All three layers are coupled. Epimechanics places the causal power in that coupling.';
    },
  };
}

export const models = { bond: bondModel, loop: flameModel, threshold: thresholdModel, repair: repairModel, parts: turnoverModel, keystone: keystoneModel, supply: supplyModel, copies: copyModel, levels: levelModel, layers: layersModel };
export type ModelId = keyof typeof models;
