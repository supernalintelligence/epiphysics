'use client';

import { useEffect, useRef, useState } from 'react';
import LineChart from './LineChart';
import { DOTS, HISTORY, TICKS_PER_SECOND, models, type Chart, type Controls, type Dot, type Model, type ModelId, type Tone } from './models';
import s from './Story.module.css';

const SETTLE = HISTORY - 10; // Ticks shown at once when motion is off. Short enough to keep the start on the chart.
type View = { chart: Chart | null; readout: string };
const view = (model: Model): View => ({ chart: model.chart(), readout: model.readout() });

/** Runs one model at a time and moves the same dots into each model's arrangement. */
export default function StoryStage({ id, controls, run, acted, paused }: { id: ModelId; controls: Controls; run: number; acted: number; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<Model | null>(null);
  const live = useRef({ controls, paused });
  const wake = useRef<(changed?: boolean) => void>(() => {});
  const [shown, setShown] = useState<View | null>(null);
  const [spoken, setSpoken] = useState('');

  // Order matters: refs first, then the model, then the control change.
  useEffect(() => { live.current = { controls, paused }; });
  useEffect(() => { model.current = models[id](); model.current.step(live.current.controls); setShown(view(model.current)); }, [id, run]);
  useEffect(() => { wake.current(true); }, [id, run, controls, paused]);
  // Scrolling stays silent. A control is announced soon after use, and again if the outcome has changed by 6 seconds.
  const heard = useRef(0);
  useEffect(() => {
    if (acted === heard.current) return;
    heard.current = acted;
    const timers = [1500, 6000].map(ms => setTimeout(() => setSpoken(model.current?.readout() ?? ''), ms));
    return () => timers.forEach(t => clearTimeout(t));
  }, [acted, id]);

  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true, frame = 0, last = 0, ticks = 0, width = 0, height = 0;
    let drawn: Dot[] | null = null;
    const readColors = () => {
      const css = getComputedStyle(el), get = (name: string) => css.getPropertyValue(name).trim();
      return { field: get('--field'), base: get('--base'), mark: get('--mark'), ink: get('--ink'), bg: get('--surface') };
    };
    let colors = readColors();
    const still = () => reduced.matches || live.current.paused;

    const paint = () => {
      const m = model.current;
      if (!m || !width) return;
      const target = m.frame(), scale = Math.min(width / 2.9, height / 2.3), stretch = width / 2.9 / scale;
      if (!drawn || still()) drawn = target.dots;
      else drawn = drawn.map((d, i) => { const t = target.dots[i], k = .1; return { tone: t.tone, x: d.x + (t.x - d.x) * k, y: d.y + (t.y - d.y) * k, r: d.r + (t.r - d.r) * k, alpha: d.alpha + (t.alpha - d.alpha) * k }; });
      const at = (d: Dot): [number, number] => [width / 2 + d.x * scale * (d.tone === 'field' ? stretch : 1), height / 2 - d.y * scale];
      const size = Math.max(.7, Math.min(1.25, scale / 170));
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1.2;
      for (const e of target.edges) {
        const [ax, ay] = at(drawn[e.a]), [bx, by] = at(drawn[e.b]);
        ctx.globalAlpha = e.alpha; ctx.strokeStyle = colors[e.tone];
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
      const layer = (tone: Tone) => { for (let i = 0; i < DOTS; i++) {
        const d = drawn![i]; if (d.tone !== tone || d.alpha < .02) continue;
        const [x, y] = at(d); ctx.globalAlpha = d.alpha; ctx.fillStyle = colors[tone];
        ctx.beginPath(); ctx.arc(x, y, d.r * size, 0, Math.PI * 2); ctx.fill();
      } };
      layer('field'); layer('base'); layer('mark');
      ctx.globalAlpha = 1; ctx.font = '500 13px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4; ctx.strokeStyle = colors.bg; ctx.fillStyle = colors.ink; ctx.lineJoin = 'round';
      for (const l of target.labels) {
        const half = ctx.measureText(l.text).width / 2 + 6;
        const x = Math.min(width - half, Math.max(half, width / 2 + l.x * scale)), y = Math.min(height - 10, Math.max(10, height / 2 - l.y * scale));
        ctx.strokeText(l.text, x, y); ctx.fillText(l.text, x, y);
      }
    };
    const loop = (time: number) => {
      frame = 0;
      if (!visible || document.hidden || still()) return;
      if (time - last >= 1000 / TICKS_PER_SECOND - 2) {
        last = time; model.current?.step(live.current.controls); paint();
        if (++ticks % 6 === 0 && model.current) setShown(view(model.current));
      }
      frame = requestAnimationFrame(loop);
    };
    const start = (changed = false) => {
      const m = model.current;
      if (changed && m && still()) {
        // Motion off: compute the outcome and show it. Paused: apply the change once and hold.
        const count = reduced.matches && !live.current.paused ? SETTLE : 1;
        for (let i = 0; i < count; i++) m.step(live.current.controls);
        setShown(view(m));
      }
      paint();
      if (!frame && !still()) frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * dpr; el.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); start();
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    const theme = new MutationObserver(() => { colors = readColors(); paint(); });
    const again = () => start(), motion = () => start(true);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    resize.observe(el); seen.observe(el);
    document.addEventListener('visibilitychange', again); reduced.addEventListener('change', motion);
    wake.current = start; start(true);
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); theme.disconnect();
      document.removeEventListener('visibilitychange', again); reduced.removeEventListener('change', motion); wake.current = () => {};
    };
  }, []);

  return <>
    <div className={s.canvas}><canvas ref={canvas} aria-hidden="true" /></div>
    <div className={s.chartSlot}>{shown?.chart && <LineChart chart={shown.chart} />}</div>
    <p className={s.readout}>{shown?.readout}</p>
    <p className={s.spoken} aria-live="polite">{spoken}</p>
  </>;
}
