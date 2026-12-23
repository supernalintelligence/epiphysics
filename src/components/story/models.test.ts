import { connectedShare, HISTORY, models, SURVIVAL, type Controls, type Model } from './models';

const after = (model: Model, controls: Controls, ticks: number) => { for (let i = 0; i < ticks; i++) model.step(controls); return model; };
const last = (model: Model, series = 0) => model.chart()!.series[series].points.slice(-1)[0][1];

describe('story models compute the outcome the text describes', () => {
  it('moves only the shared dots, and every link joins dots that exist', () => {
    Object.values(models).forEach(make => {
      const f = after(make(), {}, 50).frame();
      expect(f.dots).toHaveLength(216);
      f.dots.forEach(d => expect([d.x, d.y, d.r, d.alpha].every(Number.isFinite)).toBe(true));
      f.edges.forEach(e => { expect(f.dots[e.a]).toBeDefined(); expect(f.dots[e.b]).toBeDefined(); });
    });
  });

  it('flame: burns with wax, dies without it, and does not relight by itself', () => {
    const flame = after(models.loop(), { wax: 1 }, 400);
    expect(last(flame)).toBeGreaterThan(.9);
    expect(last(after(flame, { wax: 0 }, 400))).toBe(0);
    expect(last(after(flame, { wax: 1 }, 400))).toBe(0);
  });

  it('threshold: the largest group is small below one link per dot and large above two', () => {
    expect(connectedShare(.6)).toBeLessThan(.2);
    expect(connectedShare(2)).toBeGreaterThan(.6);
  });

  it('repair: holds when repair is well above wear and dissolves when wear is higher', () => {
    [1, 2, 3, 4, 5].forEach(seed => {
      expect(last(after(models.repair(seed), { wear: .3, repair: 1 }, 1500))).toBeGreaterThan(.4);
      expect(last(after(models.repair(seed), { wear: .8, repair: .5 }, 1500))).toBe(0);
    });
  });

  it('parts: the pattern outlives its original parts only while they are replaced', () => {
    const kept = after(models.parts(), { replace: 1 }, 900);
    expect(last(kept, 0)).toBeGreaterThan(.8); expect(last(kept, 1)).toBeLessThan(.1);
    expect(last(after(models.parts(), { replace: 0 }, 900), 0)).toBeLessThan(.1);
  });

  it('keystone: the center matters more than an outer dot, and backup links protect it', () => {
    const share = (c: Controls) => last(after(models.keystone(), c, 1));
    expect(share({ outer: 1 })).toBeGreaterThan(.95);
    expect(share({ center: 1 })).toBeLessThan(.25);
    expect(share({ center: 1, backup: 1 })).toBeGreaterThan(.95);
  });

  it('supply: total stays up while own loops shrink; a cut is survivable only above the threshold', () => {
    const deep = after(models.supply(), { imports: .7, cut: 0 }, 600);
    expect(last(deep, 0)).toBeGreaterThan(.95); expect(last(deep, 1)).toBeLessThan(SURVIVAL);
    expect(last(after(deep, { imports: .7, cut: 1 }, 600), 0)).toBeLessThan(.05);
    const light = after(models.supply(), { imports: .2, cut: 0 }, 600);
    const own = last(light, 1);
    expect(own).toBeGreaterThan(SURVIVAL);
    expect(last(after(light, { imports: .2, cut: 1 }, 600), 0)).toBeCloseTo(own, 5);
  });

  it('copies: heredity accumulates gains, and poor copying loses most of them', () => {
    const good = after(models.copies(), { fidelity: .98 }, 600), poor = after(models.copies(), { fidelity: .1 }, 600);
    expect(last(good, 0)).toBeGreaterThan(last(good, 1) + .3);
    expect(last(poor, 0)).toBeLessThan(last(good, 0) - .3);
    // Lowering the accuracy after a finished run starts a new one.
    expect(last(after(good, { fidelity: .1 }, 600), 0)).toBeLessThan(.6);
  });

  it('repair readout: never blames wear when there is none, and explains a loss by chance', () => {
    expect(after(models.repair(), { wear: 0, repair: 0 }, 5).readout()).toMatch(/^No wear/);
    const small = [1, 2, 3, 4, 5, 6].map(seed => after(models.repair(seed), { wear: .8, repair: 1 }, 6000)).filter(m => last(m) === 0);
    expect(small.length).toBeGreaterThan(0);
    small.forEach(m => expect(m.readout()).toMatch(/by chance/));
  });

  it('time axis says start only while the start is still on the chart', () => {
    expect(after(models.parts(), {}, HISTORY).chart()!.ends![0]).toBe('start');
    expect(after(models.parts(), {}, HISTORY + 1).chart()!.ends![0]).not.toBe('start');
  });
});
