'use client';

import { useState } from 'react';
import type { Chart } from './models';
import s from './Story.module.css';

const at = (points: [number, number][], x: number) => points.reduce((best, p) => Math.abs(p[0] - x) < Math.abs(best[0] - x) ? p : best, points[0]);

/** Shares from 0 to 100% against one x axis. The second series is dashed, so color is never the only cue. */
export default function LineChart({ chart }: { chart: Chart }) {
  const [hover, setHover] = useState<number | null>(null);
  const read = hover === null ? null : chart.series.filter(x => x.points.length && hover <= x.points[x.points.length - 1][0]).map(x => ({ ...x, point: at(x.points, hover) }));
  return <figure className={s.chart} data-many={chart.series.length > 1 || undefined}>
    <figcaption>
      <span>{chart.title}</span>
      {chart.series.length > 1 && <span className={s.legend}>{chart.series.map(x => <span key={x.label}><svg width="22" height="8" aria-hidden="true"><line x1="0" x2="22" y1="4" y2="4" className={s[x.tone]} /></svg>{x.label}</span>)}</span>}
    </figcaption>
    <div className={s.plot} onPointerMove={e => { const box = e.currentTarget.getBoundingClientRect(); setHover(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * chart.xMax); }} onPointerLeave={() => setHover(null)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`${chart.title}, by ${chart.xLabel}`}>
        {[0, 50, 100].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} className={s.grid} />)}
        {chart.limit && <line x1="0" x2="100" y1={100 - chart.limit.value * 100} y2={100 - chart.limit.value * 100} className={s.limit} />}
        {chart.series.map(x => <polyline key={x.label} className={s[x.tone]} points={x.points.map(([px, py]) => `${(px / chart.xMax * 100).toFixed(2)},${(100 - py * 100).toFixed(2)}`).join(' ')} />)}
        {read && read.length > 0 && <line x1={hover! / chart.xMax * 100} x2={hover! / chart.xMax * 100} y1="0" y2="100" className={s.cross} />}
      </svg>
      <span className={s.top}>100%</span><span className={s.bottom}>0%</span>
      {chart.limit && <span className={s.limitLabel} style={{ top: `${100 - chart.limit.value * 100}%` }}>{chart.limit.label}</span>}
      {chart.marker && <span className={s.marker} style={{ left: `${chart.marker[0] / chart.xMax * 100}%`, top: `${100 - chart.marker[1] * 100}%` }} />}
      {read && read.length > 0 && <span className={s.tip} style={hover! > chart.xMax / 2 ? { right: `${100 - hover! / chart.xMax * 100}%` } : { left: `${hover! / chart.xMax * 100}%` }}>{read.map(x => <span key={x.label}>{x.label}: <strong>{Math.round(x.point[1] * 100)}%</strong></span>)}</span>}
    </div>
    <div className={s.axis}><span>{chart.ends?.[0]}</span><span>{chart.xLabel}</span><span>{chart.ends?.[1]}</span></div>
  </figure>;
}
