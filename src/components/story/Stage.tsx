'use client';

import { useEffect, useRef } from 'react';
import { DOTS, SAMPLES, random, type Edge, type Frame, type Label, type Simulation } from './scenes';
import { opening, script, screens, span, starts } from './script';

const SWARM = 15; // Particles that follow each dot.
const COUNT = DOTS * SWARM;
const BASE = [72, 226, 190], MARK = [255, 142, 92];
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
  return scene < 0 ? { scene, t: at } : { scene, t: (at - starts[scene]) / span(script[scene]) };
}

/** One step of the eased scroll position. Wheel jolts become a glide, and a long jump skips to just short of its target. */
export function glide(at: number, target: number, ms: number) {
  const gap = target - at;
  if (Math.abs(gap) < .002) return target;
  if (Math.abs(gap) > 3) return target - Math.sign(gap) * .8;
  return at + gap * (1 - Math.exp(-ms / 170));
}

const VERTEX = `attribute vec3 spot; attribute vec4 tint; uniform vec2 room; uniform float scale; varying vec4 color;
void main() { gl_Position = vec4(spot.x / room.x * 2. - 1., 1. - spot.y / room.y * 2., 0., 1.); gl_PointSize = spot.z * scale; color = tint; }`;
const FRAGMENT = `precision mediump float; varying vec4 color; uniform float round;
void main() { float far = round * length(gl_PointCoord - .5) * 2.; float near = max(0., 1. - far);
gl_FragColor = vec4(color.rgb, 1.) * color.a * mix(1., min(1., near * near * near * .75 + smoothstep(.34, .04, far) * .7), round); }`;

/** Draws glowing points and thin lines in two calls, however many there are. */
function brush(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!; gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.error('Story drawing failed:', gl.getProgramInfoLog(program)); return null; }
  gl.useProgram(program); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const spot = gl.getAttribLocation(program, 'spot'), tint = gl.getAttribLocation(program, 'tint');
  gl.enableVertexAttribArray(spot); gl.enableVertexAttribArray(tint);
  gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(tint, 4, gl.FLOAT, false, 28, 12);
  const round = gl.getUniformLocation(program, 'round'), room = gl.getUniformLocation(program, 'room'), scale = gl.getUniformLocation(program, 'scale');
  return {
    size(width: number, height: number, dpr: number) { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(room, width, height); gl.uniform1f(scale, dpr); },
    draw(points: Float32Array, lines: Float32Array) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (lines.length) { gl.uniform1f(round, 0); gl.bufferData(gl.ARRAY_BUFFER, lines, gl.DYNAMIC_DRAW); gl.drawArrays(gl.LINES, 0, lines.length / 7); }
      gl.uniform1f(round, 1); gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW); gl.drawArrays(gl.POINTS, 0, points.length / 7);
    },
  };
}

/** What a scene shows besides its dots. The last scene's fades out before the next one's fades in. */
type Extras = { edges: Edge[]; labels: Label[]; values: number[]; now: number; name?: string };

/** Draws the scene at the current story position. `progress` counts screens scrolled. */
export default function Stage({ progress, paused, className }: { progress: React.MutableRefObject<number>; paused: boolean; className: string }) {
  const dotsRef = useRef<HTMLCanvasElement>(null), wordsRef = useRef<HTMLCanvasElement>(null);
  const held = useRef(paused);
  const wake = useRef(() => {});
  useEffect(() => { held.current = paused; wake.current(); }, [paused]);

  useEffect(() => {
    const el = dotsRef.current, over = wordsRef.current, ctx = over?.getContext('2d');
    if (!el || !over || !ctx) return;
    let pen = brush(el);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const takes = new Map<number, Take>();
    const rng = random(77), column = () => new Float32Array(COUNT), row = () => new Float32Array(DOTS);
    const px = column(), py = column(), vx = column(), vy = column(), angle = column(), reach = column(), speed = column(), pull = column(), depth = column();
    for (let i = 0; i < COUNT; i++) {
      px[i] = (rng() * 2 - 1) * 3; py[i] = (rng() * 2 - 1) * 2; angle[i] = rng() * Math.PI * 2; reach[i] = i % SWARM ? Math.sqrt(rng()) : 0;
      speed[i] = (rng() - .5) * .9; pull[i] = .1 + rng() * .09; depth[i] = rng();
    }
    // Everything a dot has eases toward the scene, so nothing switches between frames.
    const alpha = row(), size = row(), warm = row(), loose = row(), spread = row(), points = new Float32Array(COUNT * 7);
    let width = 0, height = 0, tall = false, visible = true, frame = 0, last = 0, clock = 0, zoom = 1, shown = -2, drawnAt = -1, settling = 0, ahead = 0, inked = false;
    let current: Extras | null = null, leaving: Extras | null = null, arrive = 1, leave = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };

    const take = (scene: number) => {
      let found = takes.get(scene);
      if (!found) { const s = scene < 0 ? opening : script[scene]; found = record(s.make, s.ticks, tall); takes.set(scene, found); }
      return found;
    };
    /** Records the scenes either side while nothing else is happening, so entering one never stalls. */
    const prepare = () => {
      ahead = 0; const next = [shown + 1, shown - 1].find(k => k >= -1 && k < script.length && !takes.has(k));
      if (next !== undefined) { take(next); ahead = window.setTimeout(prepare, 60); }
    };
    const paint = (step: number) => {
      const { scene, t } = locate(progress.current), { frames, values } = take(scene), now = Math.min(frames.length - 1, Math.floor(t * frames.length));
      const f = frames[now], jump = reduced.matches || drawnAt < 0, near = jump ? 1 : 1 - .91 ** step;
      if (scene !== shown) {
        shown = scene; [...takes.keys()].forEach(k => { if (Math.abs(k - scene) > 1) takes.delete(k); });
        leaving = jump ? null : current; leave = leaving ? arrive : 0; arrive = jump ? 1 : 0;
        window.clearTimeout(ahead); ahead = window.setTimeout(prepare, 120);
      }
      leave = Math.max(0, leave - step * .06); if (!leave) { leaving = null; arrive = jump ? 1 : Math.min(1, arrive + step * .03); }
      current = { edges: f.edges, labels: f.labels, values, now, name: scene < 0 ? undefined : script[scene].curve };

      const [from, to] = (scene >= 0 && script[scene].zoom) || [.97, 1], aim = from + (to - from) * t;
      zoom = jump ? aim : zoom + (aim - zoom) * Math.min(1, .05 * step);
      const low = !tall && height < 500, unit = Math.min(width / (tall ? 2.35 : 3.6), height * (tall ? .5 : .6) / 2.05) * zoom, cx = width / 2, cy = height * (low ? .5 : .425);
      mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05;
      const X = (x: number, z = .5) => cx + x * unit + mouse.sx * z * 26, Y = (y: number, z = .5) => cy - y * unit + mouse.sy * z * 26;
      const grain = Math.max(.7, Math.min(1.25, unit / 260));

      for (let i = 0; i < DOTS; i++) {
        const d = f.dots[i], free = d.tone === 'field';
        alpha[i] += (d.alpha - alpha[i]) * near; size[i] += (d.r - size[i]) * near; loose[i] += (+free - loose[i]) * near;
        warm[i] += (+(d.tone === 'mark') - warm[i]) * near; spread[i] += ((free ? .5 : f.soft ?? .016 + d.r * .0062) - spread[i]) * near;
        const gray = loose[i] * .55, w = warm[i], red = (BASE[0] + (MARK[0] - BASE[0]) * w) / 255, green = (BASE[1] + (MARK[1] - BASE[1]) * w) / 255, blue = (BASE[2] + (MARK[2] - BASE[2]) * w) / 255;
        for (let j = 0; j < SWARM; j++) {
          const n = i * SWARM + j, a = angle[n] + clock * speed[n], tx = d.x + Math.cos(a) * reach[n] * spread[i], ty = d.y + Math.sin(a) * reach[n] * spread[i];
          if (jump) { px[n] = tx; py[n] = ty; vx[n] = vy[n] = 0; }
          else {
            const k = pull[n], drag = 1 + 2 * k * step;
            vx[n] = (vx[n] + (tx - px[n]) * k * k * step) / drag; vy[n] = (vy[n] + (ty - py[n]) * k * k * step) / drag;
            px[n] += vx[n] * step; py[n] += vy[n] * step;
          }
          const z = .5 + (depth[n] - .5) * loose[i], faint = loose[i], q = n * 7;
          points[q] = X(px[n], z); points[q + 1] = Y(py[n], z);
          points[q + 2] = 2 * grain * (j ? (2.6 + size[i] * .5) * (1 - faint) + (1.6 + depth[n] * 2.6) * faint : size[i] * 3.4);
          points[q + 3] = red + (.5 - red) * gray; points[q + 4] = green + (.63 - green) * gray; points[q + 5] = blue + (.6 - blue) * gray;
          points[q + 6] = alpha[i] * (j ? .5 * (1 - faint) + (.25 + depth[n] * .45) * faint : .95);
        }
      }
      const lines: number[] = [];
      for (const [x, fade] of [[leaving, leave], [current, arrive]] as const) for (const e of x?.edges ?? []) for (const end of [e.a, e.b]) {
        const n = end * SWARM; lines.push(X(px[n]), Y(py[n]), 1, BASE[0] / 255, BASE[1] / 255, BASE[2] / 255, e.alpha * fade);
      }
      pen?.draw(points, new Float32Array(lines));

      const wordy = (x: Extras | null) => !!x && (x.labels.length > 0 || x.values.length > 0);
      if (inked) ctx.clearRect(0, 0, width, height);
      inked = wordy(leaving) || wordy(current);
      for (const [x, fade] of [[leaving, leave], [current, arrive]] as const) {
        if (!x || !fade) continue;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = fade;
        for (const l of x.labels) {
          ctx.font = `${l.strong ? 600 : 400} ${low ? 10 : tall ? 13 : 15}px Inter, sans-serif`; ctx.fillStyle = l.strong ? '#f1f7f4' : '#a9bab3';
          ctx.fillText(l.text, X(l.x), Y(l.y));
        }
        if (x.values.length && !low) curve(x.values, x.now, x.name!, fade);
      }
      drawnAt = progress.current;
    };
    /** The run so far, drawn along the foot of the screen. */
    const curve = (values: number[], now: number, name: string, fade: number) => {
      const inset = tall ? 20 : 48, room = width - inset * 2, floor = height - 34, rise = height * .085;
      const at = (i: number): [number, number] => [inset + i / (values.length - 1) * room, floor - values[i] * rise];
      ctx.globalAlpha = .9 * fade; ctx.strokeStyle = `rgb(${MARK})`; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      ctx.beginPath(); for (let i = 0; i <= now; i++) ctx.lineTo(...at(i)); ctx.stroke();
      const [x, y] = at(now); ctx.globalAlpha = fade; ctx.fillStyle = '#ffd9c7'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = 'left'; ctx.fillStyle = '#a9bab3'; ctx.font = '400 13px Inter, sans-serif'; ctx.fillText(name, inset, floor + 16);
    };

    const loop = (time: number) => {
      frame = 0;
      if (!visible || document.hidden || !width) { last = 0; return; }
      const still = reduced.matches || held.current, step = Math.min(3, last ? (time - last) / 16.7 : 1); last = time;
      if (!still) clock += step * .016;
      if (!still || drawnAt !== progress.current || settling-- > 0) { paint(step); frame = requestAnimationFrame(loop); } else last = 0;
    };
    const start = () => { settling = 90; if (!frame) frame = requestAnimationFrame(loop); };
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [el, over]) { c.width = width * dpr; c.height = height * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); pen?.size(width, height, dpr); drawnAt = -1; start();
    };
    const resize = new ResizeObserver(() => {
      width = el.clientWidth; height = el.clientHeight; const upright = width < 760 && height > width;
      if (upright !== tall) { tall = upright; takes.clear(); }
      fit();
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || reduced.matches || held.current) return; mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; };
    const lost = (e: Event) => { e.preventDefault(); pen = null; }, restored = () => { pen = brush(el); fit(); };
    resize.observe(el); seen.observe(el);
    el.addEventListener('webglcontextlost', lost); el.addEventListener('webglcontextrestored', restored);
    window.addEventListener('scroll', start, { passive: true }); window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', start); reduced.addEventListener('change', start);
    wake.current = start;
    return () => {
      cancelAnimationFrame(frame); window.clearTimeout(ahead); resize.disconnect(); seen.disconnect(); wake.current = () => {};
      el.removeEventListener('webglcontextlost', lost); el.removeEventListener('webglcontextrestored', restored);
      window.removeEventListener('scroll', start); window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', start); reduced.removeEventListener('change', start);
    };
  }, [progress]);

  return <><canvas ref={dotsRef} className={className} aria-hidden="true" /><canvas ref={wordsRef} className={className} aria-hidden="true" /></>;
}
