'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { domains, energyRates, otherResults, tests, transitions } from './evidence';
import { parts, screens, script, starts } from './script';
import Stage, { glide, locate } from './Stage';
import s from './Story.module.css';

/** The landing story. Scrolling plays it; every line it shows is listed with its source at the end. */
export default function Story() {
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [shown, setShown] = useState('-1 0');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let target = 0, frame = 0, last = 0;
    const show = () => {
      const { scene, t } = locate(progress.current);
      setShown(`${scene} ${scene < 0 ? 0 : Math.floor(t * script[scene].lines.length)}`);
    };
    const follow = (time: number) => {
      progress.current = glide(progress.current, target, Math.max(0, Math.min(50, time - last))); last = time; show();
      frame = progress.current === target ? 0 : requestAnimationFrame(follow);
    };
    const read = () => {
      const box = track.current!.getBoundingClientRect(), room = box.height - window.innerHeight;
      target = Math.max(0, Math.min(1, room > 0 ? -box.top / room : 0)) * screens;
      if (reduced.matches) { cancelAnimationFrame(frame); frame = 0; progress.current = target; show(); }
      else if (!frame && progress.current !== target) { last = performance.now(); frame = requestAnimationFrame(follow); }
    };
    read();
    window.addEventListener('scroll', read, { passive: true }); window.addEventListener('resize', read);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', read); window.removeEventListener('resize', read); };
  }, []);

  const [scene, line] = shown.split(' ').map(Number), part = scene < 0 ? null : script[scene].part;
  return <section className={s.story} aria-labelledby="story-title">
    <div ref={track} className={s.track} style={{ height: `calc(${screens} * 85vh + 100vh)` }}>
      {parts.map(p => <span key={p} id={p.toLowerCase()} className={s.anchor} style={{ top: `calc(${starts[script.findIndex(x => x.part === p)] + .35} * 85vh)` }} />)}
      <div className={s.stage}>
        <Stage progress={progress} paused={paused} className={s.canvas} />
        <nav className={s.parts} aria-label="Parts of the story">{parts.map(p => <a key={p} href={`#${p.toLowerCase()}`} aria-current={p === part ? 'step' : undefined}>{p}</a>)}</nav>
        <div className={s.lines}>
          <div className={s.title} data-on={scene < 0 || undefined}>
            <h1 id="story-title">How things assemble, survive and grow</h1>
            <p>Epiphysics is an open research project. Scroll from atoms to society.</p>
          </div>
          {script.map((x, i) => <div key={x.id}>{x.lines.map((words, k) => <p key={words} className={s.line} data-on={(i === scene && k === line) || undefined}>{words}</p>)}</div>)}
        </div>
        <div className={s.controls}>
          <a href="#home-title">Skip to the project</a>
          <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>{paused ? 'Resume motion' : 'Pause motion'}</button>
        </div>
      </div>
    </div>

    <details className={s.sources}>
      <summary>Sources, and what has been tested</summary>
      <p>The moving dots are illustrations that run in your browser. They aren’t evidence for the ideas.</p>
      <ul>{script.map(x => <li key={x.id}>{x.lines.join(' ')} <span>{x.status}.</span> {x.note} <Link href={x.source.href}>{x.source.label}</Link></li>)}</ul>
      <h2>The least each thing needs</h2>
      <p>Each has a core loop, and a least amount of causal power below which that loop can’t be kept going.</p>
      <div className={s.scroller}><table><thead><tr><th scope="col">Entity</th><th scope="col">Core loop</th><th scope="col">Analogue of the minimum power</th></tr></thead>
        <tbody>{domains.map(([name, loop, least]) => <tr key={name}><th scope="row">{name}</th><td>{loop}</td><td>{least}</td></tr>)}</tbody></table></div>
      <h2>Energy use per gram</h2>
      <p>In erg per second per gram. These are outside estimates collected by the astrophysicist Eric Chaisson. The measure is crude: a forest fire uses a lot of energy per gram without being complex in any structured sense, and microbes on rich food can exceed a brain.</p>
      <div className={s.scroller}><table><thead><tr><th scope="col">System</th><th scope="col">Value</th></tr></thead><tbody>{energyRates.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{value.toLocaleString('en-US')}</td></tr>)}</tbody></table></div>
      <h2>How well each step up is understood</h2>
      <ul>{transitions.map(t => <li key={t.to}>{t.from} to {t.to}: <span>{t.status}.</span> {t.note}</li>)}</ul>
      <h2>What would count against it</h2>
      <p>The project’s four planned experiments on the theory haven’t been run. These predictions are also open.</p>
      <ul>{tests.map(t => <li key={t.claim}>{t.claim} <span>It fails if:</span> {t.against} <Link href={t.href}>Read the prediction</Link></li>)}</ul>
      <h2>Published results</h2>
      <p>These are small checks of the project’s research tools. None of them tests this story. <a href="#latest-evidence">See the first evidence reader</a>.</p>
      <ul>{otherResults.map(x => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}</ul>
    </details>
  </section>;
}
