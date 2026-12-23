'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import progress from '@/components/home/research-progress.json';
import r from '@/components/home/ResearchExperience.module.css';
import { chapters, domains, energyRates, initialControls, otherResults, tests, transitions, type Chapter } from './chapters';
import type { Controls } from './models';
import StoryStage from './StoryStage';
import s from './Story.module.css';

const parts = ['Assemble', 'Survive', 'Grow'] as const;
const first = (part: string) => chapters.find(c => c.part === part)!.id;
const evidence = Object.fromEntries(progress.evidence.map(e => [e.id, e.href]));
const LOG = { min: -1, max: 6 };
const along = (value: number) => (Math.log10(value) - LOG.min) / (LOG.max - LOG.min) * 100;

function ChapterControls({ chapter, values, onChange }: { chapter: Chapter; values: Controls; onChange: (key: string, value: number) => void }) {
  if (!chapter.controls.length) return null;
  return <div className={s.controls} role="group" aria-label={`Try it: ${chapter.title}`}>
    {chapter.controls.map(c => {
      const id = `${chapter.id}-${c.key}`, value = values[c.key];
      if (c.kind === 'range') return <div key={c.key} className={s.range}>
        <label htmlFor={id}>{c.label}</label>
        <input id={id} type="range" min={c.min} max={c.max} step={c.step} value={value} aria-valuetext={c.names?.[value]} onChange={e => onChange(c.key, Number(e.target.value))} />
        <div aria-hidden="true"><span>{c.low}</span><span>{c.high}</span></div>
      </div>;
      if (c.kind === 'switch') return <label key={c.key} className={s.switch}><input type="checkbox" checked={Boolean(value)} onChange={e => onChange(c.key, e.target.checked ? 1 : 0)} />{c.label}</label>;
      return <button key={c.key} type="button" className={s.button} disabled={value >= c.max} onClick={() => onChange(c.key, value + 1)}>{c.label}</button>;
    })}
  </div>;
}

export default function Story() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);
  const [acted, setActed] = useState(0);
  const [values, setValues] = useState(() => chapters.map(initialControls));
  const cards = useRef<(HTMLElement | null)[]>([]);
  const chapter = chapters[active];

  useEffect(() => {
    // The chapter crossing a thin band below the middle of the screen drives the picture.
    const seen = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(cards.current.indexOf(e.target as HTMLElement)); }), { rootMargin: '-60% 0px -39% 0px' });
    cards.current.forEach(card => card && seen.observe(card));
    return () => seen.disconnect();
  }, []);

  const change = (index: number, key: string, value: number) => { setActive(index); setActed(n => n + 1); setValues(all => all.map((v, i) => i === index ? { ...v, [key]: value } : v)); };
  const restart = () => { setValues(all => all.map((v, i) => i === active ? initialControls(chapters[i]) : v)); setRun(n => n + 1); setActed(n => n + 1); };

  return <div className={`${r.site} ${s.story}`}>
    <div className={`${r.container} ${s.intro}`}>
      <h1 className={r.title}>How things assemble, survive and grow</h1>
      <p className={r.lead}>Epimechanics describes a flame, a cell, a company and a religion with the same two parts: bonds and loops. This page builds those parts up one step at a time. Then it shows what has been tested and what hasn’t.</p>
      <p className={r.intro}>The moving dots are small models that run in your browser. They illustrate the ideas and aren’t evidence for them.</p>
      <nav className={s.parts} aria-label="Parts of the story">
        {parts.map(p => <a key={p} href={`#${first(p)}`}>{p}</a>)}<a href="#same-parts">Compare</a><a href="#tested">Test</a>
      </nav>
    </div>

    <div className={`${r.container} ${s.scroll}`}>
      <div className={s.stage}>
        <div className={s.stageTop}>
          <span><strong>{chapter.part}</strong> {active + 1} of {chapters.length}</span>
          <span><button type="button" onClick={restart}>Start again</button><button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Resume motion' : 'Pause motion'}</button></span>
        </div>
        <StoryStage id={chapter.id} controls={values[active]} run={run} acted={acted} paused={paused} />
      </div>
      <div className={s.chapters}>
        {chapters.map((c, i) => <section key={c.id} id={c.id} ref={el => { cards.current[i] = el; }} className={s.chapter} data-active={i === active || undefined} aria-labelledby={`${c.id}-title`}>
          {(i === 0 || chapters[i - 1].part !== c.part) && <p className={s.part}>{c.part}</p>}
          <h2 id={`${c.id}-title`}>{c.title}</h2>
          {c.body.map(text => <p key={text}>{text}</p>)}
          <ChapterControls chapter={c} values={values[i]} onChange={(key, value) => change(i, key, value)} />
          <p className={s.source}><span>{c.status}.</span> <Link href={c.source.href}>{c.source.label}</Link></p>
        </section>)}
      </div>
    </div>

    <section id="same-parts" className={`${r.container} ${s.band}`} aria-labelledby="same-title">
      <h2 id="same-title">The same parts in different things</h2>
      <p className={r.intro}>Each of these has a core loop, and a least amount of causal power below which that loop can’t be kept going. A larger, more complex entity usually needs more, so growth can leave something unable to sustain itself without outside help.</p>
      <div className={s.tableWrap}><table className={s.table}>
        <thead><tr><th scope="col">Entity</th><th scope="col">Core loop</th><th scope="col">Analogue of the minimum power</th></tr></thead>
        <tbody>{domains.map(([name, loop, least]) => <tr key={name}><th scope="row">{name}</th><td>{loop}</td><td>{least}</td></tr>)}</tbody>
      </table></div>
      <p className={s.source}><Link href="/theory/02_5_entity_interaction">The survival threshold</Link></p>

      <h3>Energy use rises along the sequence</h3>
      <p className={r.intro}>These are estimates from outside this project, collected by the astrophysicist Eric Chaisson: power used per gram, in erg per second. Each step along the scale is ten times the one before.</p>
      <table className={s.energy}>
        <caption>Energy rate density, erg per second per gram</caption>
        <thead><tr><th scope="col">System</th><th scope="col">Position on the scale</th><th scope="col">Value</th></tr></thead>
        <tbody>{energyRates.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td><span className={s.track}><i style={{ left: `${along(value)}%` }} /></span></td><td>{value.toLocaleString('en-US')}</td></tr>)}</tbody>
      </table>
      <p className={r.intro}>It’s a crude measure. A forest fire uses a lot of energy per gram without being complex in any structured sense, and microbes on rich food can exceed a brain.</p>
      <p className={s.source}><Link href="/theory/01c_thermodynamic_emergence_of_life">The energy budget of self-maintenance</Link></p>
    </section>

    <section id="tested" className={`${r.container} ${s.band}`} aria-labelledby="tested-title">
      <h2 id="tested-title">What has been tested</h2>
      <p className={r.intro}>The story above runs from physics to institutions. The evidence doesn’t yet. This is how well each step from one level to the next is understood.</p>
      <ol className={s.ladder}>
        {transitions.map(t => <li key={t.to}><div className={s.step}><span>{t.from}</span><i data-strength={t.strength} aria-hidden="true" /><span>{t.to}</span></div><p><strong>{t.status}.</strong> {t.note}</p></li>)}
      </ol>
      <p className={s.source}><Link href="/theory/cross_level_tracing">Status of cross-level derivation</Link></p>

      <h3>What would count against it</h3>
      <p className={r.intro}>The project’s four planned experiments on the theory haven’t been run. These predictions are also open.</p>
      <div className={s.tests}>{tests.map(t => <article key={t.claim}><h4>{t.claim}</h4><p><strong>It fails if:</strong> {t.against}</p><Link href={t.href}>Read the prediction</Link></article>)}</div>

      <h3>What has been run so far</h3>
      <p className={r.intro}>The published results are small checks of the project’s research tools. None of them tests the story on this page.</p>
      <h4>The first evidence reader</h4>
      <p className={r.intro}>{progress.scope}</p>
      <ul className={s.results}>{progress.results.map(x => <li key={x.id}><strong>{x.value}</strong> {x.measure}. {x.summary} <Link href={evidence[x.id]}>{x.linkLabel}</Link></li>)}</ul>
      <p className={r.intro}><strong>Limits:</strong> {progress.limits}</p>
      <h4>Other published results</h4>
      <ul className={s.results}>{otherResults.map(x => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}</ul>
      <div className={r.actions}><Link className={r.primary} href="/research-map">Explore the research map</Link><Link className={r.secondary} href="/experiments">See the planned experiments</Link><Link className={r.secondary} href="/theory/series_map">Theory and assumptions</Link></div>
    </section>
  </div>;
}
