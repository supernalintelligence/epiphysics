'use client';

import { useState } from 'react';
import Link from 'next/link';
import RepresentationLattice from './RepresentationLattice';
import { researchStages } from './research-stages';
import progress from './research-progress.json';
import s from './ResearchExperience.module.css';

const evidenceLinks = Object.fromEntries(progress.evidence.map(item => [item.id, item.href]));
const recordDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${progress.recordDate}T00:00:00Z`));

export default function ResearchHome() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  return <div className={s.site}>
    <div className={s.container}>
      <section className={s.hero} aria-labelledby="home-title">
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>What is Epiphysics?</p>
          <h1 id="home-title" className={s.title}>Which description of a changing thing predicts it best?</h1>
          <p className={s.lead}>You can describe the same team, company or machine in many ways. Epiphysics is an open research project that tests which description helps predict what happens next.</p>
          <ol className={s.glance} aria-label="How a test works">
            <li><strong>Write the prediction down first.</strong></li>
            <li><strong>Wait for the real outcome.</strong></li>
            <li><strong>Keep the score, misses included.</strong></li>
          </ol>
          <p className={s.intro}>The work is early. The first tests are small, and no description has yet been shown to predict better than a simple one.</p>
          <div className={s.actions}><a className={s.primary} href="#latest-evidence">Latest findings</a><Link className={s.secondary} href="/overview">An introduction</Link><Link className={s.secondary} href="/research-map">Explore the research map</Link></div>
        </div>
        <div className={s.kiosk} role="region" aria-labelledby="kiosk-heading">
          <div className={s.visualTop}>
            <h2 id="kiosk-heading" className={s.kioskHeading}>Step through an example</h2>
            <button className={s.pause} onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? 'Resume motion' : 'Pause motion'}</button>
          </div>
          <div className={s.kioskSteps} role="group" aria-label="Research stages">
            {researchStages.map((item, i) => <button key={item.id} className={s.kioskStep} aria-pressed={stage === i} onClick={() => setStage(i)}><span>{i + 1}</span>{item.label}</button>)}
          </div>
          <div className={s.canvas}><RepresentationLattice stage={stage} paused={paused} /></div>
          <div className={s.kioskText} aria-live="polite">
            <p className={s.kioskTitle}>{stage + 1}. {researchStages[stage].title}</p>
            <p>{researchStages[stage].example}</p>
          </div>
          <div className={s.kioskNav}>
            <button className={s.secondary} onClick={() => setStage(stage - 1)} disabled={stage === 0}>Back</button>
            <span>Step {stage + 1} of {researchStages.length}</span>
            <button className={s.primary} onClick={() => setStage(stage + 1)} disabled={stage === researchStages.length - 1}>Next step</button>
          </div>
          <p className={s.caption}>An illustration with made-up numbers. The dots stand for the same facts, grouped differently at each step; they aren’t measured data.</p>
        </div>
      </section>
      <section className={s.evidence} id="latest-evidence" aria-labelledby="evidence-heading">
        <div className={s.evidenceTop}><p>Latest published evidence</p><time dateTime={progress.recordDate}>{recordDate}</time></div>
        <h2 id="evidence-heading">{progress.heading}</h2>
        <p className={s.intro}>{progress.scope}</p>
        <div className={s.resultRows}>
          {progress.results.map(result => <article className={s.resultRow} key={result.id}>
            <div className={s.resultLabel}><h3>{result.label}</h3><span>{result.status === 'completed' ? 'Completed' : 'Planned'}</span></div>
            <div className={s.resultMeasure}><strong>{result.value}</strong><p>{result.measure}</p></div>
            <div className={s.resultDetail}><p>{result.summary}</p><Link href={evidenceLinks[result.id]}>{result.linkLabel}</Link></div>
          </article>)}
        </div>
        <p className={s.evidenceLimits}>{progress.limits}</p>
        <div className={s.nextQuestion}>
          <p className={s.nextLabel}>{progress.next.status === 'planned' ? 'Next · planned, not run' : 'Next · status requires review'}</p>
          <div><h3>{progress.next.question}</h3><p>{progress.next.description}</p><p>{progress.next.budget}</p><Link href={evidenceLinks[progress.next.evidenceId]}>{progress.next.linkLabel}</Link></div>
        </div>
      </section>
      <section className={s.section} id="method">
        <h2>The research method</h2>
        <p className={s.intro}>Epimechanics proposes a mathematical language for change. Epiphysics tests its usefulness. A representation might describe a physical system, an organization, or an AI agent; its value depends on the question being asked.</p>
        <ol className={s.stageList}>{researchStages.map(item => <li key={item.id}><strong>{item.label}.</strong> {item.description}</li>)}</ol>
        <Link href="/overview" className={s.secondary}>Follow the five steps</Link>
      </section>
    </div>
    <section className={s.dark}><div className={`${s.container} ${s.split}`}>
      <div><h2>Systems that change themselves</h2><p>An AI company uses its models to make decisions. Those decisions affect its resources, dependencies, and what its next models can learn. The system being predicted is partly changed by predictions made inside it.</p><p>We want to study how capability and control accumulate, how value moves between participants, and when open alternatives remain viable.</p><Link href="/research/recursive-research-program">Research program</Link></div>
      <div className={s.loop}>Models influence decisions.<br />Decisions change dependencies.<br />Dependencies shape what can be learned.<small>This is a set of mechanisms to investigate. It does not assume that concentration or decentralization is inevitable.</small></div>
    </div></section>
    <div className={s.container}>
      <section className={s.section}><h2>What runs today, and what remains open</h2>
        <div className={s.cards}>
          <article className={s.card}><span className={s.workStatus}>Implemented locally</span><h3><Link href={evidenceLinks.diagnosis}>Evidence and checked handoffs</Link></h3><p>Fixed programs preserve sources, check results, and record the completed step with its next task. Building and reviewing new steps still involves agents and people. <Link href="/observatory">See a synthetic forecast record.</Link></p></article>
          <article className={s.card}><span className={s.workStatus}>Protocol draft</span><h3><Link href="/experiments/prospective-observatory">Prediction comparisons</Link></h3><p>A plan for testing simpler and learned representations on the same future questions, with costs and failures included. Predictive benefit has not been established.</p></article>
          <article className={s.card}><span className={s.workStatus}>Planned</span><h3><Link href="/research/recursive-research-program#temporal-evidence">Independent timestamps</Link></h3><p>Witnesses for when records existed, alongside an archive of what they contained. The current records establish local integrity; they have no independent timestamp or execution witness.</p></article>
        </div>
      </section>
      <section className={s.closing}><div className={s.split}><div><h2>Contribute a question or a result</h2><p className={s.intro}>A clean source, a reproducible comparison, or a correction is useful whether or not you agree with the theory.</p><div className={s.actions}><a className={s.primary} href="https://github.com/supernalintelligence/epiphysics/issues">Project discussions and issues</a><Link className={s.secondary} href="/theory/series_map">Theory and assumptions</Link></div></div><div><p className={s.fine}>Ian Derrington and Parnian Barekatain<br />With AI assistance in development and review.</p><p className={s.fine}>Predictive advantage and transfer across domains remain open research questions.</p></div></div></section>
    </div>
  </div>;
}
