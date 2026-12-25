'use client';

import { useEffect, useRef } from 'react';

/** Where a dot sits: `side` is -1 for A, 1 for B and 0 for unsorted. x and y are offsets from the middle of that side. */
type Place = { side: number; x: number; y: number };
const COUNT = 84, HALF = COUNT / 2, RINGS = [1, 5, 12, 24];
const noise = (i: number, j: number) => {
  const n = Math.sin(i * 17.13 + j * 41.79) * 43758.5453;
  return n - Math.floor(n) - .5;
};
const scattered: Place[] = Array.from({ length: COUNT }, (_, n) => { const i = n % HALF; return { side: noise(i, 4) * 2, x: noise(i, 1) * .6, y: noise(i, 2) * 2 }; }); // Both sides start from the same dots.
/** A: rows that are easy to count. */
const count: Place[] = Array.from({ length: HALF }, (_, i) => ({ side: -1, x: (i % 7 - 3) * .27, y: (2.5 - Math.floor(i / 7)) * .27 }));
/** B: each dot waits on one dot closer to the middle. `links` holds that pair. */
const links: [number, number][] = [];
const web = (changed: boolean): Place[] => RINGS.flatMap((size, ring) => Array.from({ length: size }, (_, i) => {
  const a = (i + .5) / size * Math.PI * 2, d = ring / 3 * (changed && ring && a < 1.3 ? 1.1 : .86);
  return { side: 1, x: Math.cos(a) * d, y: Math.sin(a) * d };
}));
RINGS.forEach((size, ring) => {
  const start = HALF + RINGS.slice(0, ring).reduce((s, n) => s + n, 0), inner = RINGS[ring - 1];
  if (ring) for (let i = 0; i < size; i++) links.push([start + i, start - inner + Math.floor((i + .5) / size * inner)]);
});
const pair = [...count, ...web(false)], revised = [...count, ...web(true)];
const shapes = [scattered, pair, pair, pair, revised];

/** One made-up team, described two ways: A counts, B links. The dots move only when the step changes. */
export default function RepresentationLattice({ stage }: { stage: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef(stage);
  const wake = useRef<() => void>(() => {});
  useEffect(() => { stageRef.current = stage; wake.current(); }, [stage]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, width = 400, height = 400;
    const places = shapes[stageRef.current].map(p => ({ ...p })), shown = { linked: stageRef.current ? 1 : 0, a: 1 };
    // Theme colors come from CSS variables; read them once and on theme change, not every frame.
    const readColors = () => {
      const css = getComputedStyle(el);
      return {
        line: css.getPropertyValue('--lattice').trim() || '19,110,102',
        dot: css.getPropertyValue('--lattice-dot').trim() || '#136e66',
        mark: css.getPropertyValue('--lattice-mark').trim() || '#cc654d',
      };
    };
    let colors = readColors();
    const schedule = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(draw); };
    const draw = (time: number) => {
      frame = 0;
      const now = stageRef.current, target = shapes[now], step = reduced.matches ? 1 : 1 - Math.exp(-Math.min(time - last, 50) / 180); last = time;
      let far = 0;
      const toward = (from: number, to: number) => { const left = (to - from) * (1 - step); far = Math.max(far, Math.abs(left)); return to - left; };
      places.forEach((p, i) => { p.side = toward(p.side, target[i].side); p.x = toward(p.x, target[i].x); p.y = toward(p.y, target[i].y); });
      shown.linked = toward(shown.linked, now ? 1 : 0); shown.a = toward(shown.a, now === 3 ? .25 : 1);
      const scale = Math.min(width / 5, height * .36);
      const at = places.map(p => [width / 2 + p.side * width / 4 + p.x * scale, height / 2 - p.y * scale]);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = `rgba(${colors.line},${.6 * shown.linked})`;
      ctx.lineWidth = 1;
      links.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(at[a][0], at[a][1]); ctx.lineTo(at[b][0], at[b][1]); ctx.stroke(); });
      at.forEach(([x, y], i) => {
        const changed = now === 4 && Math.hypot(revised[i].x - pair[i].x, revised[i].y - pair[i].y) > .01;
        ctx.globalAlpha = i < HALF ? shown.a : 1;
        ctx.fillStyle = changed ? colors.mark : colors.dot;
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (far > .002) schedule();
    };
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * dpr; el.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); schedule();
    });
    // Redraw when the site theme class changes.
    const theme = new MutationObserver(() => { colors = readColors(); schedule(); });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    resize.observe(el);
    document.addEventListener('visibilitychange', schedule);
    wake.current = schedule; schedule();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); theme.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      wake.current = () => {};
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />;
}
