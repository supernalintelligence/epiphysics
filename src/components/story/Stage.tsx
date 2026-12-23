'use client';

import { useEffect, useRef } from 'react';
import { DOTS, SAMPLES, random, type Frame, type Simulation, type Tone } from './scenes';
import { opening, script, screens, starts } from './script';

const SWARM = 15; // Particles that follow each dot. A slow machine draws fewer.
const FEWEST = 4;
const COLORS: Record<Tone, string> = { field: '126,160,152', base: '72,226,190', mark: '255,142,92' };
type Take = { frames: Frame[]; values: number[] };

/** Plays a simulation once and keeps the frames, so scrolling can move through it either way. */
export function record(make: () => Simulation, ticks: number, tall: boolean): Take {
  const sim = make(), frames: Frame[] = [], values: number[] = [];
  for (let i = 0; i <= ticks; i++) {
    sim.step(i / ticks);
    if (i / ticks * SAMPLES >= frames.length) { frames.push(sim.frame(tall)); if (sim.value) values.push(sim.value()); }
  }
  return { frames, values };
}

/** Where a scroll position falls: which scene, and how far through it. Scene -1 is the opening. */
export function locate(progress: number) {
  const at = Math.min(screens - .0001, Math.max(0, progress));
  let scene = -1;
  while (scene + 1 < script.length && at >= starts[scene + 1]) scene++;
  return scene < 0 ? { scene, t: at } : { scene, t: (at - starts[scene]) / script[scene].lines.length };
}

const glow = (rgb: string) => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d')!, fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, `rgba(${rgb},1)`); fade.addColorStop(.16, `rgba(${rgb},.8)`); fade.addColorStop(.4, `rgba(${rgb},.16)`); fade.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = fade; g.fillRect(0, 0, 64, 64);
  return c;
};

/** Draws the scene at the current scroll position. `progress` counts screens scrolled. */
export default function Stage({ progress, paused, className }: { progress: React.MutableRefObject<number>; paused: boolean; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const held = useRef(paused);
  const wake = useRef(() => {});
  useEffect(() => { held.current = paused; wake.current(); }, [paused]);

  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sprites = { field: glow(COLORS.field), base: glow(COLORS.base), mark: glow(COLORS.mark) };
    const takes = new Map<number, Take>();
    const rng = random(77), count = DOTS * SWARM;
    const px = new Float32Array(count), py = new Float32Array(count), angle = new Float32Array(count), reach = new Float32Array(count), speed = new Float32Array(count), pull = new Float32Array(count), depth = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      px[i] = (rng() * 2 - 1) * 3; py[i] = (rng() * 2 - 1) * 2; angle[i] = rng() * Math.PI * 2; reach[i] = i % SWARM ? Math.sqrt(rng()) : 0;
      speed[i] = (rng() - .5) * .9; pull[i] = .05 + rng() * .1; depth[i] = rng();
    }
    const alpha = new Float32Array(DOTS), size = new Float32Array(DOTS);
    let width = 0, height = 0, tall = false, visible = true, frame = 0, last = 0, clock = 0, zoom = 1, lit = 1, shown = -2, drawnAt = -1, swarm = SWARM, late = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };

    const take = (scene: number) => {
      let found = takes.get(scene);
      if (!found) { const s = scene < 0 ? opening : script[scene]; found = record(s.make, s.ticks, tall); takes.set(scene, found); }
      return found;
    };
    const paint = (step: number) => {
      const { scene, t } = locate(progress.current), { frames, values } = take(scene), now = Math.min(frames.length - 1, Math.floor(t * frames.length));
      const f = frames[now], jump = reduced.matches || drawnAt < 0;
      if (scene !== shown) { shown = scene; lit = jump ? 1 : 0; [...takes.keys()].forEach(k => { if (Math.abs(k - scene) > 1) takes.delete(k); }); }
      lit = jump ? 1 : Math.min(1, lit + step * .02);
      const [from, to] = (scene >= 0 && script[scene].zoom) || [1, 1.08], aim = from + (to - from) * t;
      zoom = jump ? aim : zoom + (aim - zoom) * Math.min(1, .06 * step);
      const unit = Math.min(width / (tall ? 2.35 : 3.6), height * (tall ? .5 : .6) / 2.05) * zoom, cx = width / 2, cy = height * (tall ? .42 : .425);
      mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05;
      const X = (x: number, z = .5) => cx + x * unit + mouse.sx * z * 26, Y = (y: number, z = .5) => cy - y * unit + mouse.sy * z * 26;

      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < DOTS; i++) {
        const d = f.dots[i], k = jump ? 1 : Math.min(1, .1 * step), loose = d.tone === 'field';
        alpha[i] += (d.alpha - alpha[i]) * k; size[i] += (d.r - size[i]) * k;
        const spread = loose ? .5 : f.soft ?? .016 + d.r * .0062;
        for (let j = 0; j < swarm; j++) {
          const n = i * SWARM + j, a = angle[n] + clock * speed[n], tx = d.x + Math.cos(a) * reach[n] * spread, ty = d.y + Math.sin(a) * reach[n] * spread;
          const follow = jump ? 1 : 1 - (1 - pull[n]) ** step;
          px[n] += (tx - px[n]) * follow; py[n] += (ty - py[n]) * follow;
        }
      }
      ctx.lineWidth = 1; ctx.strokeStyle = `rgb(${COLORS.base})`;
      for (const e of f.edges) {
        const a = e.a * SWARM, b = e.b * SWARM; ctx.globalAlpha = e.alpha * lit;
        ctx.beginPath(); ctx.moveTo(X(px[a]), Y(py[a])); ctx.lineTo(X(px[b]), Y(py[b])); ctx.stroke();
      }
      const grain = Math.max(.7, Math.min(1.25, unit / 260));
      for (let i = 0; i < DOTS; i++) {
        const tone = f.dots[i].tone, sprite = sprites[tone];
        for (let j = 0; j < swarm; j++) {
          const n = i * SWARM + j, z = tone === 'field' ? depth[n] : .5, r = (j ? (tone === 'field' ? 1.6 + depth[n] * 2.6 : 2.6 + size[i] * .5) : size[i] * 3.4) * grain;
          ctx.globalAlpha = alpha[i] * (j ? (tone === 'field' ? .25 + depth[n] * .45 : .5) : .95);
          ctx.drawImage(sprite, X(px[n], z) - r, Y(py[n], z) - r, r * 2, r * 2);
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const l of f.labels) {
        ctx.globalAlpha = lit; ctx.font = `${l.strong ? 600 : 400} ${tall ? 14 : 15}px Inter, sans-serif`; ctx.fillStyle = l.strong ? '#f1f7f4' : '#a9bab3';
        ctx.fillText(l.text, X(l.x), Y(l.y));
      }
      if (values.length) curve(values, now, script[scene].curve!);
      drawnAt = progress.current;
    };
    /** The run so far, drawn along the foot of the screen. */
    const curve = (values: number[], now: number, name: string) => {
      const inset = tall ? 20 : 48, room = width - inset * 2 - (tall ? 60 : 90), floor = height - 26, rise = height * .1;
      const at = (i: number): [number, number] => [inset + i / (values.length - 1) * room, floor - values[i] * rise];
      ctx.globalAlpha = .16 * lit; ctx.strokeStyle = '#dff3ec'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(inset, floor); ctx.lineTo(inset + room, floor); ctx.stroke();
      ctx.globalAlpha = .9 * lit; ctx.strokeStyle = `rgb(${COLORS.mark})`; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      ctx.beginPath(); for (let i = 0; i <= now; i++) ctx.lineTo(...at(i)); ctx.stroke();
      const [x, y] = at(now); ctx.globalAlpha = lit; ctx.drawImage(sprites.mark, x - 16, y - 16, 32, 32);
      ctx.fillStyle = '#f1f7f4'; ctx.textAlign = 'left'; ctx.font = '600 15px Inter, sans-serif'; ctx.fillText(`${Math.round(values[now] * 100)}%`, x + 14, y);
      ctx.fillStyle = '#a9bab3'; ctx.font = '400 13px Inter, sans-serif'; ctx.fillText(name, inset, floor + 14);
    };

    const loop = (time: number) => {
      frame = 0;
      if (!visible || document.hidden || !width) return;
      const still = reduced.matches || held.current, step = Math.min(3, last ? (time - last) / 16.7 : 1); last = time;
      late = step > 1.8 ? late + 1 : Math.max(0, late - 1);
      if (late > 12 && swarm > FEWEST) { swarm = Math.max(FEWEST, Math.round(swarm * .7)); late = 0; }
      if (!still) clock += step * .016;
      if (!still || drawnAt !== progress.current) { paint(step); frame = requestAnimationFrame(loop); }
      else if (!reduced.matches && settling-- > 0) { paint(step); frame = requestAnimationFrame(loop); }
      else last = 0;
    };
    let settling = 0;
    const start = () => { settling = 90; if (!frame) frame = requestAnimationFrame(loop); };
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight; const upright = width < 760;
      if (upright !== tall) { tall = upright; takes.clear(); }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      el.width = width * dpr; el.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); drawnAt = -1; start();
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || reduced.matches || held.current) return; mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; };
    resize.observe(el); seen.observe(el);
    window.addEventListener('scroll', start, { passive: true }); window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', start); reduced.addEventListener('change', start);
    wake.current = start;
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); wake.current = () => {};
      window.removeEventListener('scroll', start); window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', start); reduced.removeEventListener('change', start);
    };
  }, [progress]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
