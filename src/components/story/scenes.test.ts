import * as scenes from './scenes';
import { DOTS, SURVIVAL, largestGroup, type Simulation } from './scenes';
import { energyRates } from './evidence';
import { opening, screens, script, span, starts } from './script';
import { fade, glide, locate, record } from './Stage';

const play = (sim: Simulation, ticks: number, to = 1) => { for (let i = 0; i <= ticks * to; i++) sim.step(i / ticks); return sim; };
const ticksOf = (id: string) => script.find(s => s.id === id)!.ticks;

describe('each scene computes the outcome its line describes', () => {
  it('uses only the shared dots, on wide and tall screens, and ends every scene', () => {
    [opening, ...script].forEach(s => [false, true].forEach(tall => {
      const { frames, values } = record(s.make, s.ticks, tall);
      expect(frames.length).toBeGreaterThan(150);
      frames.forEach(f => {
        expect(f.dots).toHaveLength(DOTS);
        expect(f.dots.every(d => [d.x, d.y, d.r, d.alpha].every(Number.isFinite) && d.r >= 0)).toBe(true);
        expect(f.edges.every(e => f.dots[e.a] && f.dots[e.b])).toBe(true);
      });
      expect(values.length).toBe('curve' in s && s.curve ? frames.length : 0);
    }));
  });

  it('flame: burns while there is wax and is out by the end', () => {
    expect(play(scenes.flame(), ticksOf('flame'), .5).value!()).toBeGreaterThan(.9);
    expect(play(scenes.flame(), ticksOf('flame')).value!()).toBe(0);
  });
  it('polymerase: opens the DNA only where it sits, and links RNA unit by unit, never undoing a link', () => {
    const { frames } = record(scenes.polymerase, 160, false), linked = frames.map(f => f.edges.filter(e => e.a >= 88 && e.b < 136).length);
    expect(linked[0]).toBe(0); expect(linked.at(-1)).toBe(47);
    linked.slice(1).forEach((n, i) => { expect(n - linked[i]).toBeGreaterThanOrEqual(0); expect(n - linked[i]).toBeLessThan(3); });
    const rungs = frames[80].edges.filter(e => e.b < 88 && e.b === e.a + 1), at = frames[80].labels[0].x;
    rungs.forEach(e => { const gap = Math.abs(frames[80].dots[e.a].x - at); if (gap < .1) expect(e.alpha).toBe(0); if (gap > .5) expect(e.alpha).toBeGreaterThan(.3); });
  });
  it('ribosome: builds a protein from RNA, then the cell fills with more of all three', () => {
    const { frames } = record(scenes.ribosome, 160, false), lit = (n: number, a: number, b: number) => frames[n].dots.slice(a, b).filter(d => d.alpha > .5).length;
    expect(lit(5, 0, 88)).toBeLessThan(20); expect(lit(78, 0, 88)).toBe(88);
    [[88, 130], [136, 178], [178, 213]].forEach(([a, b]) => expect(lit(frames.length - 1, a, b)).toBeGreaterThan(lit(84, a, b) * 3));
  });
  it('molecules: a label that changes sides gets a new id, so it fades and never jumps', () => {
    [scenes.polymerase, scenes.ribosome].forEach(make => {
      const { frames } = record(make, 160, false);
      frames.slice(1).forEach((f, n) => f.labels.forEach(l => {
        const before = frames[n].labels.find(o => (o.id ?? o.text) === (l.id ?? l.text));
        if (before) expect(Math.abs(before.x - l.x)).toBeLessThan(.1);
      }));
    });
  });
  it('ribosome: in the cell, new RNA leaves the DNA and new proteins leave a ribosome', () => {
    const { frames } = record(scenes.ribosome, 160, false), middle = (n: number, a: number, size: number) => { const d = frames[n].dots.slice(a, a + size); return { x: d.reduce((s, p) => s + p.x, 0) / size, y: d.reduce((s, p) => s + p.y, 0) / size }; };
    const rna = middle(84, 88 + 12, 6), protein = middle(84, 178 + 10, 5), ribosome = middle(84, 136, 6);
    expect(Math.hypot(rna.x, rna.y)).toBeLessThan(.05);
    expect(Math.hypot(protein.x - ribosome.x, protein.y - ribosome.y)).toBeLessThan(.08);
  });
  it('cell: holds while repair keeps up and is gone after it falls behind', () => {
    [1, 2, 3, 4, 11].forEach(seed => {
      expect(play(scenes.cell(seed), ticksOf('cell'), .48).value!()).toBeGreaterThan(.6);
      expect(play(scenes.cell(seed), ticksOf('cell')).value!()).toBeLessThan(.02);
    });
  });
  it('heredity: gains build up only when copying is accurate', () => {
    expect(play(scenes.heredity(), 600).value!()).toBeGreaterThan(play(scenes.heredity(.1), 600).value!() + .3);
  });
  it('heredity: the DNA is right-handed', () => {
    const { dots } = play(scenes.heredity(), 600).frame(false); let nearer = 0;
    // Along a strand, the near (larger) half of a right-handed vertical helix climbs from left to right.
    for (let i = 0; i + 2 < 108; i++) if (dots[i].r > 2.9 && dots[i + 2].r > 2.9) { nearer++; expect((dots[i + 2].x - dots[i].x) * (dots[i + 2].y - dots[i].y)).toBeGreaterThan(0); }
    expect(nearer).toBeGreaterThan(20);
  });
  it('body: most original cells are gone and the figure is still whole, unless replacement stops', () => {
    const kept = scenes.body(), lost = scenes.body(false); play(kept, ticksOf('body')); play(lost, ticksOf('body'));
    expect(kept.value!()).toBeLessThan(.25); expect(kept.value!()).toBeGreaterThan(.02); expect(kept.filled()).toBeGreaterThan(.9); expect(lost.filled()).toBeLessThan(.25);
  });
  it('company: survives people leaving, not the loss of the few it depends on', () => {
    expect(play(scenes.company(), ticksOf('company'), .5).value!()).toBeGreaterThan(.88);
    expect(play(scenes.company(false, false), ticksOf('company'), .5).value!()).toBeLessThan(.5);
    expect(play(scenes.company(), ticksOf('company')).value!()).toBeLessThan(.15);
    expect(play(scenes.company(true), ticksOf('company')).value!()).toBeGreaterThan(.88);
  });
  it('country: a cut is survivable only when its own production is above the threshold', () => {
    expect(play(scenes.country(), ticksOf('country'), .5).value!()).toBeGreaterThan(.95);
    expect(play(scenes.country(), ticksOf('country')).value!()).toBeLessThan(.05);
    expect(play(scenes.country(.2), ticksOf('country')).value!()).toBeGreaterThan(SURVIVAL);
  });
  it('energy: bar heights stay in proportion from the first frame', () => {
    [0, .1, 1].forEach(t => {
      const sim = scenes.energy(); sim.step(t);
      const tops = energyRates.map((_, k) => sim.frame(false).dots[k * 27 + 26].y);
      expect(tops).toEqual([...tops].sort((a, b) => a - b)); expect(tops[7] - tops[0]).toBeGreaterThan(.1);
    });
  });
  it('finds the largest connected group', () => { expect(largestGroup(5, [[0, 1], [1, 2], [3, 4]]).sort()).toEqual([0, 1, 2]); });
});

it('maps every scroll position to one scene, in order, from the opening to the end', () => {
  expect(locate(0)).toEqual({ scene: -1, t: 0 });
  script.forEach((s, i) => { expect(locate(starts[i])).toEqual({ scene: i, t: 0 }); expect(locate(starts[i] + span(s) - .01).scene).toBe(i); });
  expect(locate(screens + 5).scene).toBe(script.length - 1);
  expect(locate(-3).scene).toBe(-1);
});

it('eases the scroll position without overshooting, and skips most of a long jump', () => {
  let at = 0; const path = [at];
  while (at !== 2 && path.length < 400) { at = glide(at, 2, 16.7); path.push(at); }
  expect(at).toBe(2); expect(path.length).toBeGreaterThan(20); expect(path).toEqual([...path].sort((a, b) => a - b));
  expect(glide(0, 20, 16.7)).toBeCloseTo(19.7); expect(glide(20, 1, 16.7)).toBeCloseTo(1.3);
});

it('fades every line and label by itself, with no jump when a scene changes twice in a row', () => {
  const held: Parameters<typeof fade<string>>[0] = new Map(), level = (k: string) => held.get(k)?.shown ?? 0;
  let before = [0, 0, 0];
  ['a', 'a', 'b', 'c', 'c', 'a'].forEach((name, n) => { for (let i = 0; i < (n === 2 ? 3 : 60); i++) {
    fade(held, [[name, name]], 1);
    const now = ['a', 'b', 'c'].map(level);
    now.forEach((v, k) => expect(Math.abs(v - before[k])).toBeLessThan(.07)); before = now;
  } });
  expect(before).toEqual([1, 0, 0]);
});

it('moves a line by small steps when its dots are sent elsewhere, and never shows two names at once', () => {
  const lines: Parameters<typeof fade<string>>[0] = new Map(); let was = 0;
  [1, .2, 0, .9].forEach(aim => { for (let i = 0; i < 40; i++) {
    fade(lines, [['a', 'a']], 1, false, () => aim);
    const now = lines.get('a')!.shown; expect(Math.abs(now - was)).toBeLessThan(.07); was = now;
  } expect(was).toBeCloseTo(aim); });
  const names: Parameters<typeof fade<string>>[0] = new Map();
  ['heat', 'joined up'].forEach(name => { for (let i = 0; i < 60; i++) {
    fade(names, [[name, name]], 1); expect([...names.values()].filter(n => n.shown > 0).length).toBeLessThan(2);
  } });
  expect(names.get('joined up')!.shown).toBe(1);
  for (let i = 0; i < 60; i++) fade(names, [['joined up', ''], ['late', '']], 1);
  for (let i = 0; i < 60; i++) { fade(names, [['joined up', '']], 1); expect(names.get('joined up')!.shown).toBe(1); }
});

it('never sends a lit dot across the screen between neighboring frames', () => {
  [scenes.country, scenes.religion].forEach(make => {
    const { frames } = record(make, 900, false);
    const leaps = frames.slice(1).flatMap((f, n) => f.dots.filter((d, i) => {
      const was = frames[n].dots[i];
      return d.tone === was.tone && d.tone !== 'field' && Math.hypot(d.x - was.x, d.y - was.y) > .3;
    }));
    expect(leaps).toEqual([]);
  });
});
