import * as scenes from './scenes';
import { DOTS, SURVIVAL, largestGroup, type Simulation } from './scenes';
import { opening, screens, script, starts } from './script';
import { locate, record } from './Stage';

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
  it('network: small groups first, then most dots joined', () => {
    expect(play(scenes.network(), 160, .25).value!()).toBeLessThan(.15);
    expect(play(scenes.network(), 160).value!()).toBeGreaterThan(.75);
  });
  it('cell: holds while repair keeps up and is gone after it falls behind', () => {
    [1, 2, 3, 4, 11].forEach(seed => {
      expect(play(scenes.cell(seed), ticksOf('cell'), .55).value!()).toBeGreaterThan(.6);
      expect(play(scenes.cell(seed), ticksOf('cell')).value!()).toBeLessThan(.02);
    });
  });
  it('heredity: gains build up only when copying is accurate', () => {
    expect(play(scenes.heredity(), 600).value!()).toBeGreaterThan(play(scenes.heredity(.1), 600).value!() + .3);
  });
  it('body: almost no original cells remain and the figure is still whole, unless replacement stops', () => {
    const kept = scenes.body(), lost = scenes.body(false); play(kept, ticksOf('body')); play(lost, ticksOf('body'));
    expect(kept.value!()).toBeLessThan(.05); expect(kept.filled()).toBeGreaterThan(.85); expect(lost.filled()).toBeLessThan(.05);
  });
  it('company: survives people leaving, not the loss of the few it depends on', () => {
    expect(play(scenes.company(), ticksOf('company'), .55).value!()).toBe(1);
    expect(play(scenes.company(), ticksOf('company')).value!()).toBeLessThan(.15);
    expect(play(scenes.company(true), ticksOf('company')).value!()).toBe(1);
  });
  it('country: a cut is survivable only when its own production is above the threshold', () => {
    expect(play(scenes.country(), ticksOf('country'), .55).value!()).toBeGreaterThan(.95);
    expect(play(scenes.country(), ticksOf('country')).value!()).toBeLessThan(.05);
    expect(play(scenes.country(.2), ticksOf('country')).value!()).toBeGreaterThan(SURVIVAL);
  });
  it('finds the largest connected group', () => { expect(largestGroup(5, [[0, 1], [1, 2], [3, 4]]).sort()).toEqual([0, 1, 2]); });
});

it('maps every scroll position to one scene, in order, from the opening to the end', () => {
  expect(locate(0)).toEqual({ scene: -1, t: 0 });
  script.forEach((s, i) => { expect(locate(starts[i])).toEqual({ scene: i, t: 0 }); expect(locate(starts[i] + s.lines.length - .01).scene).toBe(i); });
  expect(locate(screens + 5).scene).toBe(script.length - 1);
  expect(locate(-3).scene).toBe(-1);
});
