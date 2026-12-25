/**
 * The scenes behind the landing story. Each one is a small simulation played once from
 * start to end, so scrolling can move through it in both directions. Nothing here is
 * measured data except `energyRates`. The same 216 dots make every shape.
 */
import { energyRates, transitions } from './evidence';

export const DOTS = 216;
export const SAMPLES = 160;
export const SURVIVAL = .6;

export type Tone = 'field' | 'base' | 'mark' | 'body';
export type Dot = { x: number; y: number; r: number; tone: Tone; alpha: number; soft?: number };
export type Edge = { a: number; b: number; alpha: number };
/** A label is known by its `id`, or else its text. One that moves to another place gets a new id, so it fades there and never jumps. */
export type Label = { x: number; y: number; text: string; strong?: boolean; id?: string; /** Widest the text may be drawn on a short screen, in scene units. */ fit?: number };
/** `soft` is how far particles spread around their dot, so solid shapes blend and separate things stay apart. A dot's own value wins. */
export type Frame = { dots: Dot[]; edges: Edge[]; labels: Label[]; soft?: number };
type Point = { x: number; y: number };
/** `t` runs from 0 to 1 over the scene. `tall` asks for a layout that fits a phone. */
export interface Simulation { step(t: number): void; frame(tall: boolean): Frame; value?(): number }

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
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const c = clamp(v); return c * c * (3 - 2 * c); };

const scatter = (() => { const rng = random(7); return Array.from({ length: DOTS }, () => ({ x: (rng() * 2 - 1) * 2.2, y: (rng() * 2 - 1) * 1.3 })); })();
/** Unassembled dots: the dust every shape forms from and returns to. */
const field = (): Dot[] => scatter.map(p => ({ ...p, r: 1.2, tone: 'field', alpha: .5 }));

/** Spreads `count` points evenly inside a shape. */
function fill(count: number, inside: (x: number, y: number) => boolean, [x0, x1, y0, y1]: number[], seed = 3): Point[] {
  const rng = random(seed), points: Point[] = [];
  while (points.length < count) {
    let best: Point | null = null, gap = -1;
    for (let tries = 0; tries < 14;) {
      const p = { x: x0 + rng() * (x1 - x0), y: y0 + rng() * (y1 - y0) };
      if (!inside(p.x, p.y)) continue;
      tries++;
      const d = points.reduce((m, q) => Math.min(m, Math.hypot(p.x - q.x, p.y - q.y)), Infinity);
      if (d > gap) { gap = d; best = p; }
    }
    points.push(best!);
  }
  return points;
}
const near = (points: Point[], reach: number) => {
  const pairs: [number, number][] = [];
  points.forEach((p, i) => { for (let j = i + 1; j < points.length; j++) if (Math.hypot(p.x - points[j].x, p.y - points[j].y) < reach) pairs.push([i, j]); });
  return pairs;
};
/** Distance from a point to a line segment, for drawing limbs. */
const limb = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
  const t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2));
  return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
};

/** Members of the largest connected group among the live nodes. */
export function largestGroup(count: number, pairs: [number, number][], alive: (i: number) => boolean = () => true) {
  const parent = Array.from({ length: count }, (_, i) => i);
  const root = (i: number): number => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
  for (const [a, b] of pairs) if (alive(a) && alive(b)) parent[root(a)] = root(b);
  const groups = new Map<number, number[]>();
  for (let i = 0; i < count; i++) if (alive(i)) { const r = root(i); const g = groups.get(r); if (g) g.push(i); else groups.set(r, [i]); }
  return [...groups.values()].reduce<number[]>((best, g) => g.length > best.length ? g : best, []);
}

export function dust(): Simulation {
  let t = 0;
  return {
    step(now) { t = now; },
    frame: () => ({ edges: [], labels: [], soft: .16, dots: Array.from({ length: DOTS }, (_, i) => {
      const d = .12 + 1.5 * Math.sqrt(i / DOTS), a = i % 3 * Math.PI * 2 / 3 + d * 2.6 - t * 1.6 + Math.sin(i * 12.9) * .28;
      return { x: Math.cos(a) * d * 1.2, y: Math.sin(a) * d * .55, r: 1.6 + 1.6 * (1 - d / 1.7), tone: i % 9 ? 'base' : 'mark', alpha: .85 };
    }) }),
  };
}

/** Ionize an atom and the protons are left. */
export function atom(): Simulation {
  let t = 0;
  return {
    step(now) { t = now; },
    frame() {
      const dots = field(), gone = ease((t - .5) / .3);
      for (let i = 0; i < 18; i++) { const a = i * 2.4, d = .13 * Math.sqrt(i / 18); dots[i] = { x: Math.cos(a) * d, y: Math.sin(a) * d, r: 5, tone: 'mark', alpha: 1 }; }
      for (let i = 0; i < 150; i++) {
        const ring = i % 3, a = Math.floor(i / 3) / 50 * Math.PI * 2 + t * 5, tilt = ring * Math.PI / 3 + .3, u = Math.cos(a) * .95, v = Math.sin(a) * .3;
        if (i / 150 >= gone) dots[18 + i] = { x: u * Math.cos(tilt) - v * Math.sin(tilt), y: u * Math.sin(tilt) + v * Math.cos(tilt), r: 1.8, tone: 'base', alpha: .9 };
      }
      return { dots, edges: [], labels: [] };
    },
  };
}

/** Break the bonds and the atoms drift off whole. */
export function molecule(): Simulation {
  const rings = [[0, 0, 60], [-.62, -.42, 40], [.62, -.42, 40], [0, .74, 40]]; let t = 0;
  return {
    step(now) { t = now; },
    frame() {
      const dots = field(), apart = ease((t - .5) / .4), edges: Edge[] = []; let n = 0; const starts: number[] = [];
      rings.forEach(([x, y, count], k) => {
        starts.push(n); const size = k ? .22 : .32;
        for (let i = 0; i < count; i++) { const a = i * 2.4, d = size * Math.sqrt((i + .5) / count), out = 1 + apart * (k ? .42 : 0); dots[n++] = { x: x * out + Math.cos(a) * d, y: y * out + Math.sin(a) * d, r: 3.2, tone: k ? 'base' : 'mark', alpha: 1 }; }
      });
      if (apart < .15) for (let k = 1; k < 4; k++) for (let j = 0; j < 4; j++) edges.push({ a: starts[0] + j, b: starts[k] + j, alpha: .9 * (1 - apart / .15) });
      return { dots, edges, labels: [] };
    },
  };
}

/** Heat melts wax, and burning wax makes heat. The candle burns down, then the loop has nothing to run on. */
export function flame(): Simulation {
  const fire = fill(120, (x, y) => y > 0 && y < 1 && Math.abs(x) < .62 * Math.sqrt(y) * (1 - y) ** .8, [-.4, .4, 0, 1]);
  const candle = fill(80, () => true, [-.17, .17, 0, .8], 9); let heat = .15, wax = 1;
  return {
    step(t) {
      wax = clamp(1 - t / .6);
      heat += wax ? .07 * heat * (1 - heat) : -.035 * heat;
      if (!wax && heat < .02) heat = 0;
    },
    frame() {
      const dots = field(), top = -.95 + .8 * wax, size = .35 + .65 * heat;
      candle.forEach((p, i) => { if (p.y < .8 * wax) dots[i] = { x: p.x, y: p.y - .95, r: 2.6, tone: 'base', alpha: .8 }; });
      fire.forEach((p, i) => { if (heat && i / 120 < heat) dots[80 + i] = { x: p.x * size, y: top + .06 + p.y * 1.05 * size, r: 3.4 * (1.15 - p.y * .7), tone: 'mark', alpha: 1 }; });
      return { dots, edges: [], labels: [], soft: .055 };
    },
    value: () => heat,
  };
}

// Molecules keep their dots across the two scenes below: 0-87 DNA then protein, 88-135 RNA, 136-215 the machine that builds.
const RNA = 88, BUILDER = 136;

/** RNA polymerase opens the DNA, moves along it, and links loose units into a strand of RNA. */
export function polymerase(): Simulation {
  const jaws = fill(80, (x, y) => Math.hypot(x / .46, y / .5) < 1 && Math.abs(y) > .06 + .1 * clamp((x + .1) * 2), [-.46, .46, -.5, .5], 13);
  const loose = fill(48, (x, y) => Math.abs(y) > .3 || x > 1.1, [-1.5, 1.6, -.95, .95], 23); let t = 0;
  return {
    step(now) { t = now; },
    frame(tall) {
      const dots = field(), edges: Edge[] = [], narrow = tall ? .66 : 1, along = ease(t / .95), at = (-1.05 + 2.1 * along) * narrow, made = 48 * along, level = .22;
      for (let i = 0; i < 88; i++) {
        const strand = i % 2 ? 1 : -1, x = (-1.62 + Math.floor(i / 2) / 43 * 3.24) * narrow, open = ease(1.5 - Math.abs(x - at) / .26), a = x * 7.5 + (strand > 0 ? Math.PI : 0);
        dots[i] = { x, y: level + (Math.cos(a) * (1 - open) + strand * open) * .15, r: 2.7 + .8 * Math.sin(a) * (1 - open), tone: 'base', alpha: .8 + .2 * Math.sin(a) };
        if (i > 1) edges.push({ a: i - 2, b: i, alpha: .45 }); if (i % 4 === 1) edges.push({ a: i - 1, b: i, alpha: .4 * (1 - open) });
      }
      for (let i = 0; i < 48; i++) {
        const back = (made - i) * .045;
        if (back <= 0) { dots[RNA + i] = { x: loose[i].x * narrow, y: loose[i].y, r: 2.2, tone: 'mark', alpha: .5 }; continue; }
        // Out of the machine and down, then trailing behind it.
        const drop = Math.min(back, .75), trail = back - drop;
        dots[RNA + i] = { x: at - .06 - drop * drop * .5 - trail * narrow, y: level - .02 - .72 * Math.sin(drop / .75 * Math.PI / 2) - .06 * Math.sin(trail * 6), r: 3.4, tone: 'mark', alpha: 1 };
        if (i && made > i) edges.push({ a: RNA + i - 1, b: RNA + i, alpha: .8 });
      }
      jaws.forEach((p, i) => { dots[BUILDER + i] = { x: at + p.x, y: level + p.y, r: 3, tone: 'body', alpha: .8, soft: .06 }; });
      const labels: Label[] = [{ x: at, y: level + .63, text: 'RNA polymerase' }, { x: (at > 0 ? -1.4 : 1.4) * narrow, y: level + .32, text: 'DNA', id: at > 0 ? 'DNA left' : 'DNA right' }];
      if (along > .3) labels.push({ x: at - .55 * narrow, y: level - .98, text: 'RNA' });
      return { dots, edges, labels, soft: .02 };
    },
  };
}

/** A ribosome reads the RNA and builds a protein. Then, inside a cell, RNA leaves the DNA and ribosomes release proteins. */
export function ribosome(): Simulation {
  const large = fill(52, (x, y) => Math.hypot(x / .46, y / .36) < 1, [-.46, .46, -.12, .36], 17), small = fill(28, (x, y) => Math.hypot(x / .4, y / .17) < 1, [-.4, .4, -.17, .17], 19);
  const loose = fill(88, (x, y) => Math.abs(y + .3) > .4, [-1.6, 1.6, -.95, .95], 31), SETS = 7; let t = 0;
  const spots = fill(SETS * 3, (x, y) => Math.hypot(x, y / .92) < .8 && (Math.abs(x) > .46 || Math.abs(y) > .22), [-.8, .8, -.75, .75], 37);
  const born = (k: number, kind = 0) => k < 2 ? 1 : ease((t - .56 - (k - 2) * .07 - kind * .02) / .08);
  return {
    step(now) { t = now; },
    frame(tall) {
      const dots = field(), edges: Edge[] = [], labels: Label[] = [], narrow = tall ? .66 : 1;
      if (t < .5) {
        const along = ease(t / .46), at = (-.75 + 1.5 * along) * narrow, made = 88 * along, level = -.42;
        for (let i = 0; i < 48; i++) { const x = (-1.5 + i / 47 * 3) * narrow; dots[RNA + i] = { x, y: level + .05 * Math.sin(x * 7) * clamp(Math.abs(x - at) * 3), r: 3.2, tone: 'mark', alpha: 1 }; if (i) edges.push({ a: RNA + i - 1, b: RNA + i, alpha: .8 }); }
        large.forEach((p, i) => { dots[BUILDER + i] = { x: at + p.x, y: level + .2 + p.y, r: 3, tone: 'body', alpha: .8, soft: .06 }; });
        small.forEach((p, i) => { dots[BUILDER + 52 + i] = { x: at + p.x, y: level - .23 + p.y, r: 3, tone: 'body', alpha: .8, soft: .06 }; });
        for (let i = 0; i < 88; i++) {
          const back = made - i;
          if (back <= 0) { dots[i] = { x: loose[i].x * narrow, y: loose[i].y, r: 2, tone: 'base', alpha: .4 }; continue; }
          // Up through the large part, then folding into a compact shape.
          const out = ease((back - 6) / 10), up = Math.min(back, 10) * .065;
          dots[i] = { x: at + out * (.27 * Math.sin(i * .61) + .1 * Math.sin(i * .23)), y: level + .12 + up * (1 - out) + out * (.98 + .24 * Math.cos(i * .47)), r: 3.2, tone: 'base', alpha: 1 };
          if (i && back > 0) edges.push({ a: i - 1, b: i, alpha: .6 });
        }
        labels.push({ x: at + .72 * (at > 0 ? -1 : 1), y: level + .3, text: 'Ribosome', id: at > 0 ? 'Ribosome left' : 'Ribosome right' }, { x: (at > 0 ? -1.35 : 1.35) * narrow, y: level - .18, text: 'RNA', id: at > 0 ? 'RNA left' : 'RNA right' });
        if (along > .35) labels.push({ x: at, y: level + 1.5, text: 'Protein' });
        return { dots, edges, labels, soft: .02 };
      }
      for (let i = 0; i < 52; i++) { const a = i / 52 * Math.PI * 2; dots[i] = { x: Math.cos(a) * .97, y: Math.sin(a) * .9, r: 3, tone: 'base', alpha: .9 }; edges.push({ a: i, b: (i + 1) % 52, alpha: .5 }); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; dots[52 + i] = { x: Math.cos(a) * .1, y: Math.sin(a) * .1, r: 3, tone: 'body', alpha: 1, soft: .035 }; }
      for (let i = 0; i < 28; i++) { const strand = i % 2 ? 1 : -1, k = Math.floor(i / 2) / 13, a = k * Math.PI * 3 + (strand > 0 ? Math.PI : 0) + t * 5; dots[60 + i] = { x: (k - .5) * .56, y: Math.cos(a) * .08, r: 2.8, tone: 'base', alpha: 1 }; if (i > 1) edges.push({ a: 58 + i, b: 60 + i, alpha: .5 }); }
      const place = (first: number, size: number, k: number, kind: number, tone: Tone, shape: (i: number) => Point) => {
        // RNA (0) starts at the DNA, a protein (2) at a ribosome, and a ribosome (1) at a protein that goes into it.
        const b = born(k, kind), to = spots[k * 3 + kind], from = kind ? spots[k % 2 * 3 + 3 - kind] : { x: 0, y: 0 };
        for (let i = 0; i < size; i++) { const p = shape(i); dots[first + k * size + i] = { x: from.x + (to.x - from.x) * b + p.x, y: from.y + (to.y - from.y) * b + p.y, r: 3, tone, alpha: Math.min(1, b * 6) }; }
      };
      for (let k = 0; k < SETS; k++) {
        place(RNA, 6, k, 0, 'mark', i => ({ x: (i - 2.5) * .045, y: .03 * Math.sin(i * 1.6) }));
        for (let i = 1; i < 6; i++) edges.push({ a: RNA + k * 6 + i - 1, b: RNA + k * 6 + i, alpha: .8 * born(k) });
        place(BUILDER, 6, k, 1, 'body', i => ({ x: Math.cos(i * 2.4) * .05 * Math.sqrt(i / 2), y: Math.sin(i * 2.4) * .05 * Math.sqrt(i / 2) }));
        place(BUILDER + 42, 5, k, 2, 'base', i => ({ x: .045 * Math.sin(i * 2.2), y: .045 * Math.cos(i * 1.7) }));
      }
      ['RNA', 'Ribosome', 'Protein'].forEach((text, kind) => labels.push({ x: spots[kind].x, y: spots[kind].y + (kind === 2 ? .1 : -.13), text, id: `${text} in a cell` }));
      labels.push({ x: .3, y: -.17, text: 'DNA', id: 'DNA in a cell' }, { x: 0, y: .19, text: 'RNA polymerase', id: 'RNA polymerase in a cell' });
      return { dots, edges, labels, soft: .022 };
    },
  };
}

/** A membrane whose intact bonds do the repairing. It lasts only while repair outpaces wear. */
export function cell(seed = 11): Simulation {
  const count = 96, rng = random(seed), pairs: [number, number][] = [];
  for (let i = 0; i < count; i++) pairs.push([i, (i + 1) % count], [i, (i + 2) % count]);
  const inside = fill(90, (x, y) => Math.hypot(x, y) < .76 && Math.hypot(x - .12, y - .08) > .3, [-.76, .76, -.76, .76], 8);
  let whole = pairs.map(() => true); const share = () => whole.filter(Boolean).length / whole.length;
  return {
    step(t) {
      const [wear, repair] = t < .5 ? [.2, 1] : [.9, .4], y = share();
      whole = whole.map(ok => ok ? rng() >= wear * .05 : rng() < repair * y * .05);
    },
    frame() {
      const dots = field(), held = new Array(count).fill(0), y = share();
      pairs.forEach(([a, b], i) => { if (whole[i]) { held[a]++; held[b]++; } });
      for (let i = 0; i < count; i++) if (held[i]) {
        const a = i / count * Math.PI * 2, d = .95 + .025 * Math.sin(a * 5) + (1 - held[i] / 4) * .08;
        dots[i] = { x: Math.cos(a) * d, y: Math.sin(a) * d * .92, r: 3.2, tone: 'base', alpha: 1 };
      }
      inside.forEach((p, i) => { if (i / 90 < y * 1.3) dots[count + i] = { ...p, r: 1.6, tone: 'base', alpha: .55 }; });
      for (let i = 0; i < 30; i++) if (i / 30 < y * 1.6) { const a = i * 2.4, d = .2 * Math.sqrt(i / 30); dots[186 + i] = { x: .12 + Math.cos(a) * d, y: .08 + Math.sin(a) * d, r: 3.4, tone: 'mark', alpha: 1 }; }
      return { dots, edges: pairs.flatMap(([a, b], i) => whole[i] ? [{ a, b, alpha: .55 }] : []), labels: [] };
    },
    value: share,
  };
}

/** Better-coupled members leave more copies, so gains accumulate. `accuracy` is how often a copy is faithful. */
export function heredity(accuracy = .98, seed = 5): Simulation {
  const count = 54, rng = random(seed), fresh = () => clamp(.2 + normal(rng) * .07);
  let members = Array.from({ length: count }, fresh), tick = 0, t = 0;
  const parent = () => {
    const weights = members.map(v => Math.exp(v * 9)); let pick = rng() * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < count; i++) { pick -= weights[i]; if (pick <= 0) return members[i]; }
    return members[count - 1];
  };
  return {
    step(now) {
      t = now; if (++tick % 14) return;
      members = Array.from({ length: count }, () => rng() < accuracy ? clamp(parent() + normal(rng) * .03) : fresh());
    },
    frame(tall) {
      const split = ease((t - .25) / .45) * (tall ? .64 : .62);
      return { labels: [], dots: Array.from({ length: DOTS }, (_, i): Dot => {
        const side = i < 108 ? -1 : 1, strand = i % 2, k = Math.floor(i % 108 / 2) / 53, a = -k * Math.PI * 4 + strand * Math.PI + t * 4; // Minus: DNA turns right-handed.
        return { x: side * split + Math.cos(a) * .3, y: (k - .5) * 1.95, r: 2.4 + 1.3 * Math.sin(a), tone: strand ? 'mark' : 'base', alpha: .75 + .25 * Math.sin(a) };
      }), edges: Array.from({ length: 36 }, (_, i) => { const a = (i % 18) * 6 + (i < 18 ? 0 : 108); return { a, b: a + 1, alpha: .4 }; }) };
    },
    value: () => members.reduce((a, b) => a + b, 0) / count,
  };
}

/** Parts wear out and are replaced from the dust. `replace` false leaves the gaps open, `stays` marks parts that never leave. */
function turnover(slots: number, seed: number, rate: number, stays: (i: number) => boolean = () => false) {
  const rng = random(seed), occupant = Array.from({ length: slots }, (_, i) => i), first = new Array(slots).fill(true), empty = new Array(slots).fill(0);
  const waiting = Array.from({ length: DOTS - slots }, (_, i) => slots + i);
  return {
    occupant, first,
    step(replace = true) {
      for (let i = 0; i < slots; i++) {
        if (occupant[i] >= 0) { if (!stays(i) && rng() < rate) { waiting.push(occupant[i]); occupant[i] = -1; first[i] = false; empty[i] = 0; } }
        else if (replace && ++empty[i] > 8) occupant[i] = waiting.shift() as number;
      }
    },
    originals: () => first.filter(Boolean).length / slots,
  };
}

const figure = (x: number, y: number) => Math.hypot(x, y - .82) < .17
  || limb(x, y, 0, .5, 0, -.02) < .19 || limb(x, y, .22, .52, .5, -.06) < .075 || limb(x, y, -.22, .52, -.5, -.06) < .075
  || limb(x, y, .11, -.1, .2, -.95) < .095 || limb(x, y, -.11, -.1, -.2, -.95) < .095;
/** Most cells are swapped. The figure stays. */
export function body(replace = true): Simulation & { filled(): number } {
  const place = fill(170, figure, [-.6, .6, -1.06, 1], 21), parts = turnover(170, 23, .0035);
  return {
    step() { parts.step(replace); },
    frame() {
      const dots = field();
      parts.occupant.forEach((d, i) => { if (d >= 0) dots[d] = { ...place[i], r: 3.4, tone: parts.first[i] ? 'mark' : 'base', alpha: 1 }; });
      return { dots, edges: [], labels: [], soft: .05 };
    },
    value: parts.originals,
    filled: () => parts.occupant.filter(d => d >= 0).length / 170,
  };
}

const FLOORS = 12, DESKS = 9;
/** People come and go. Each floor hangs on one key person, who leaves last; `keep` makes them stay. */
export function company(keep = false, replace = true): Simulation {
  const slots = FLOORS * DESKS, middle = (DESKS - 1) / 2, key = (i: number) => i % DESKS === middle, parts = turnover(slots, 31, .006, key), spine: [number, number][] = []; let lost = 0;
  for (let f = 0; f < FLOORS; f++) {
    for (let d = 0; d < DESKS; d++) if (d !== middle) spine.push([f * DESKS + middle, f * DESKS + d]);
    if (f) spine.push([f * DESKS + middle, (f - 1) * DESKS + middle]);
  }
  const alive = (i: number) => parts.occupant[i] >= 0 && !(key(i) && Math.floor(i / DESKS) >= FLOORS - lost);
  const joined = () => largestGroup(slots, spine, alive);
  return {
    step(t) { parts.step(replace); lost = keep ? 0 : Math.round(clamp((t - .52) / .35) * (FLOORS - 1)); },
    frame() {
      const dots = field(), group = new Set(joined());
      parts.occupant.forEach((d, i) => { if (group.has(i)) dots[d] = { x: (i % DESKS - middle) * .13, y: -.95 + Math.floor(i / DESKS) * .165, r: key(i) ? 5 : 3.2, tone: key(i) ? 'mark' : 'base', alpha: 1 }; });
      return { dots, edges: spine.flatMap(([a, b]) => group.has(a) && group.has(b) ? [{ a: parts.occupant[a], b: parts.occupant[b], alpha: .22 }] : []), labels: [] };
    },
    value: () => joined().length / slots,
  };
}

const coast = (cx: number, seed: number) => (x: number, y: number) => { const a = Math.atan2(y, x - cx); return Math.hypot(x - cx, y) < .46 + .09 * Math.sin(a * 3 + seed) + .05 * Math.sin(a * 7 + seed * 2); };
/** Imports take over from a country's own production, which shrinks to fit. Then the supply is cut. */
export function country(imports = .7): Simulation {
  const land = fill(84, coast(0, 1), [-.65, .65, -.65, .65], 13), other = fill(84, coast(0, 4), [-.65, .65, -.65, .65], 17), links = near(land, .16);
  let own = 1, cut = false, flow = 0, t = 0;
  const available = () => Math.round((own + (cut ? 0 : imports * ease(t / .25))) * 100) / 100;
  return {
    step(now) {
      t = now; cut = t > .53;
      const target = cut ? (available() >= SURVIVAL ? own : 0) : 1 - imports * ease(t / .25);
      own += (target - own) * .018; flow += .004;
    },
    frame(tall) {
      const at = (p: Point, side: number) => { const size = tall ? .72 : 1; return { x: (p.x + side * .85) * size, y: p.y * size }; };
      const dots = field(), power = Math.min(available(), 1), up = (i: number) => (i * 37 % 84) / 84 < power;
      land.forEach((p, i) => { if (up(i)) dots[i] = { ...at(p, -1), r: 3, tone: (i * 37 % 84) / 84 < own ? 'base' : 'mark', alpha: 1 }; });
      other.forEach((p, i) => { dots[84 + i] = { ...at(p, 1), r: 2.4, tone: 'base', alpha: .6 }; });
      if (!cut) for (let i = 0; i < 40; i++) { const k = i / 39, side = 1 - 2 * k, pulse = .5 + .5 * Math.sin((k * 3 - flow) * Math.PI * 2); dots[168 + i] = { ...at({ x: Math.sin(i * 2.1) * .05, y: Math.sin(i * 2.1) * .05 + Math.sin(k * Math.PI) * .3 }, side), r: 1.6 + 1.8 * pulse, tone: 'mark', alpha: ease(t / .2) * (.25 + .75 * pulse) }; }
      return { dots, edges: links.flatMap(([a, b]) => up(a) && up(b) && (a * 37 % 84) / 84 < own ? [{ a, b, alpha: .4 }] : []), labels: [], soft: .07 };
    },
    value: () => Math.min(available(), 1),
  };
}

/** A small standing person made of six dots. */
const person = (cx: number, cy: number, s: number): Point[] => [[0, .52], [0, .16], [-.2, .06], [.2, .06], [-.11, -.38], [.11, -.38]].map(([x, y]) => ({ x: cx + x * s, y: cy + y * s }));
const limbs = (first: number, alpha: number): Edge[] => [0, 2, 3, 4, 5].map(k => ({ a: first + 1, b: first + k, alpha }));

/** People, then texts, then ideas that pass from mind to mind. */
export function religion(): Simulation {
  const people = Array.from({ length: 14 }, (_, i) => { const a = Math.PI * (1.06 + i / 13 * .88); return person(Math.cos(a) * 1.25, Math.sin(a) * .62 + .02, .34); }).flat();
  // An open book: two pages of four lines, rising away from the spine.
  const book = Array.from({ length: 52 }, (_, i) => { const side = i % 2 ? 1 : -1, k = Math.floor(i / 2), x = .07 + Math.floor(k / 4) % 7 * .075; return k < 24 ? { x: side * x, y: .02 + k % 4 * .085 + x * .28 } : { x: 0, y: -.04 + (i - 48) * .11 }; }); let t = 0;
  return {
    step(now) { t = now; },
    frame(tall) {
      const dots = field(), narrow = tall ? .8 : 1, read = ease((t - .3) / .15), spread = ease((t - .62) / .25);
      people.forEach((p, i) => { dots[i] = { x: p.x * narrow, y: p.y, r: i % 6 ? 2.6 : 4.4, tone: 'base', alpha: 1 }; });
      if (read) book.forEach((p, i) => { if (i / 52 < read) dots[84 + i] = { ...p, r: 2.8, tone: 'mark', alpha: 1 }; });
      if (spread) for (let i = 0; i < 80; i++) { const d = .62 + i % 4 / 4 * .85 * spread, pulse = .5 + .5 * Math.sin((i % 4 / 4 - t * 3) * Math.PI * 2), a = Math.PI * (.06 + Math.floor(i / 4) / 19 * .88); dots[136 + i] = { x: Math.cos(a) * d * 1.15 * narrow, y: .12 + Math.sin(a) * d * .72, r: 2.4, tone: 'mark', alpha: spread * (.25 + .75 * pulse) }; }
      return { dots, edges: Array.from({ length: 14 }, (_, i) => limbs(i * 6, .5)).flat(), labels: [], soft: .022 };
    },
  };
}

/** The same 216 dots as cells, then 36 people, then 6 firms, then one economy. */
export function levels(): Simulation {
  const cells = fill(DOTS, (x, y) => Math.hypot(x * .7, y) < .95, [-1.36, 1.36, -.95, .95], 29);
  const crowd = (columns: number, across: number, down: number, size: number) => Array.from({ length: 36 }, (_, i) => person((i % columns - (columns - 1) / 2) * across, (36 / columns - 1) / 2 * down - Math.floor(i / columns) * down, size)).flat();
  const wide = crowd(12, .235, .62, .46), upright = crowd(6, .34, .34, .3);
  const heights = [7, 9, 6, 9, 8, 6], firms = heights.flatMap((h, f) => Array.from({ length: 36 }, (_, i) => ({ x: (f - 2.5) * .46 + (i % 4 - 1.5) * .085, y: -.85 + Math.floor(i / 4) * .021 * h })));
  let t = 0;
  return {
    step(now) { t = now; },
    frame(tall) {
      const people = tall ? upright : wide, narrow = tall ? .74 : 1, level = t < .14 ? 0 : t < .4 ? 1 : t < .7 ? 2 : 3, dots = Array.from({ length: DOTS }, (_, i): Dot => {
        if (level === 0) return { ...cells[i], x: cells[i].x * narrow, r: 3.4, tone: 'base', alpha: 1 };
        if (level === 1) return { ...people[i], r: i % 6 ? 2.6 : 4.6, tone: 'base', alpha: 1 };
        if (level === 2) return { ...firms[i], x: firms[i].x * narrow, r: 3, tone: i % 36 < 4 ? 'mark' : 'base', alpha: 1 };
        // A turning globe: dots spread evenly over a sphere, the far side dimmer.
        const y = 1 - 2 * (i + .5) / DOTS, a = i * 2.399963 + t * 6, r = Math.sqrt(1 - y * y), near = Math.sin(a) * r;
        return { x: Math.cos(a) * r * .92, y: y * .92, r: 2.6 + 1.4 * near, tone: i % 7 ? 'base' : 'mark', alpha: .6 + .4 * near };
      });
      const edges = level === 1 ? Array.from({ length: 36 }, (_, i) => limbs(i * 6, .5)).flat() : level === 3 ? Array.from({ length: DOTS - 21 }, (_, i) => ({ a: i, b: i + 21, alpha: dots[i].alpha > .6 ? .28 : .07 })) : [];
      return { dots, edges, labels: [], soft: level === 0 ? .035 : .022 };
    },
  };
}

/** Energy use per gram on a scale where each step up is ten times more. */
export function energy(): Simulation {
  let t = 0;
  return {
    step(now) { t = now; },
    frame(tall) {
      const dots = field(), labels: Label[] = [tall ? { x: 0, y: -1.13, text: 'Energy use per gram, on a log scale' } : { x: -.95, y: .56, text: 'Energy use per gram, on a log scale' }];
      energyRates.forEach(([, value, short], k) => {
        const grown = ease(.25 + t * 4), height = (Math.log10(value) + 1) / 7 * 1.6 * grown, along = -1.4 + k * .4;
        for (let i = 0; i < 27; i++) { const up = i / 26 * height; dots[k * 27 + i] = { x: tall ? -.45 + up * .75 : along, y: tall ? 1 - k * .27 : -.5 + up, r: i === 26 ? 6 : 2.2, tone: k === 7 ? 'mark' : 'base', alpha: 1 }; }
        labels.push(tall ? { x: -.78, y: 1 - k * .27, text: short } : { x: along, y: -.64, text: short, strong: true, fit: .35 });
        labels.push({ x: tall ? -.26 + height * .75 : along, y: tall ? 1 - k * .27 : -.77, text: value.toLocaleString('en-US') });
      });
      return { dots, edges: [], labels };
    },
  };
}

/** Five levels, joined only as solidly as the link between them is understood. */
export function known(): Simulation {
  const names = [transitions[0].from, ...transitions.map(x => x.to)]; let t = 0;
  return {
    step(now) { t = now; },
    frame(tall) {
      const dots = field(), labels: Label[] = [], spot = (k: number) => tall ? { x: -.25, y: 1 - k * .5 } : { x: -1.5 + k * .75, y: 0 }; let n = 0;
      names.forEach((text, k) => {
        const c = spot(k);
        for (let i = 0; i < 24; i++) { const a = i * 2.4, d = .11 * Math.sqrt(i / 24); dots[n++] = { x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d, r: 3.2, tone: 'base', alpha: 1 }; }
        labels.push({ x: c.x + (tall ? .42 : 0), y: c.y - (tall ? 0 : .26), text, strong: true });
      });
      transitions.forEach(({ status, strength }, k) => {
        const a = spot(k), b = spot(k + 1), count = [0, 5, 10, 24][strength], shown = ease(t * 6 - k);
        for (let i = 0; i < count; i++) { const u = .2 + (i + .5) / count * .6; if (u < .2 + shown * .6) dots[n + i] = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, r: 2.6, tone: 'mark', alpha: 1 }; }
        n += 24;
        if (shown > .5) labels.push({ x: (a.x + b.x) / 2 + (tall ? .42 : 0), y: (a.y + b.y) / 2 + (tall ? 0 : .16), text: status });
      });
      return { dots, edges: [], labels };
    },
  };
}
