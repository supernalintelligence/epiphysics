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

// Everyday examples. Each one restates a published page in plain words; none claims a result the page lacks.
export const everydayUses = [
  {
    id: 'belief-mass',
    status: 'Idea, not yet tested',
    title: 'Why a deeply held belief is hard to change',
    body: 'In physics, a body with more mass needs more force to speed up, slow down or turn at the same rate. In Epimechanics, a force is any influence that changes the momentum of a system, its tendency to continue along its current trajectory. An argument that shifts someone’s rate of belief revision is a force. Epimechanics gives a deeply held belief a high mass, because it’s tied to many other things: a person’s identity, memories, emotional ties, habits and social commitments. To change the belief, all of those links have to change at once. “Institutional inertia” maps to high mass too: an institution resists state change because its auto-causal events, the ones that keep it going, are dense and tightly coupled. A new startup has low mass and can change course quickly. As it grows, it gets harder to redirect.',
    href: '/theory/01_generalized_mechanics',
    linkLabel: 'Read about mass and resistance to change',
  },
  {
    id: 'changing-person',
    status: 'Idea, not yet tested',
    title: 'How a person changes',
    body: 'A person deeply committed to a career identity has a peaked belief state (high confidence around a particular state) that is hard to shift. In Epimechanics, that belief state has mass. Epimechanics predicts that a belief’s mass decomposes into components that can be measured independently, such as identity integration, social reinforcement and emotional valence. It predicts that an intervention targeting the dominant component produces a larger change than an equally intense one targeting a minor component. It also predicts that a person in crisis who is simultaneously losing support structures, and so losing mass, accelerates through state space (the range of possible states) faster than external forces alone would predict. This “unraveling” effect is a positive feedback loop: losing structure causes faster change, which causes further structure loss.',
    href: '/applications/decision_and_trajectory',
    linkLabel: 'Read about career choices',
    moreLinks: [
      { href: '/theory/05_ontology_and_open_questions', label: 'Read the prediction about parts of a belief' },
      { href: '/theory/01_generalized_mechanics', label: 'Read about crisis and unraveling' },
    ],
  },
  {
    id: 'team-effort',
    status: 'Idea, not yet tested',
    title: 'Where a team’s effort goes',
    body: 'Knowledge that nobody shares, two teams doing the same job, and meetings, approvals and status updates all use up effort. The project compares these losses to heat that escapes, to disorder piling up, and to friction. It also proposes that a team needs some coordination. With too little, work gets chaotic. With too much, it slows down.',
    href: '/applications/efficiency_limits',
    linkLabel: 'Read about limits on team efficiency',
  },
  {
    id: 'choosing',
    status: 'Idea, not yet tested',
    title: 'Choosing before you know everything',
    body: 'A person, an institution or an AI system often has to act before it can see the whole picture. The project describes a choice as acting on a belief: a set of odds about what’s going on. The belief is then updated as new observations arrive.',
    href: '/applications/decision_and_trajectory',
    linkLabel: 'Read about decisions with partial information',
  },
  {
    id: 'payment',
    status: 'Tested twice, on made-up cases',
    title: 'Should an automated helper pay for finished work?',
    body: 'An automated helper must decide whether to release a payment for a delivered job or hold it. Permission to pay can be withdrawn, and the notice can arrive late. The test compares two compact ways of keeping the same records, using pretend credits and no real money. It ran twice, first on twelve made-up cases and then on 24 new ones. Both runs ended level: neither method did better.',
    href: '/experiments/control-exchange-decision-pilot',
    linkLabel: 'Read how the test works',
    moreLinks: [
      { href: '/experiments/results/2026-11-26-decision-pilot', label: 'First run: twelve cases' },
      { href: '/experiments/results/2026-11-26-fresh-decision-comparison', label: 'Second run: 24 new cases' },
    ],
  },
];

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
          <p className={s.intro}>It uses representations guided by physics to look at things such as why a deeply held belief is hard to change or where a team’s effort goes. <a href="#everyday-uses">See five everyday examples</a>.</p>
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
      <section className={s.uses} id="everyday-uses" aria-labelledby="uses-heading">
        <h2 id="uses-heading">Where these ideas apply</h2>
        <p className={s.intro}>Epimechanics uses representations guided by physics. A representation is a model of the state a thing is in. It uses the same math as physics, applied to things that aren’t physical objects, such as a belief, an institution or a team. Then it asks whether those representations help describe everyday things. Whether the match reflects a deeper identity or a useful formal analogy that captures real but limited structure is still an open question. Here are five examples. Each one is an idea to test or a test in progress.</p>
        <div className={s.useGrid}>
          {everydayUses.map(use => <article className={s.useCard} key={use.id}>
            <span className={s.workStatus}>{use.status}</span>
            <h3>{use.title}</h3>
            <p>{use.body}</p>
            <div className={s.useLinks}><Link href={use.href}>{use.linkLabel}</Link>{use.moreLinks?.map(r => <Link key={r.href} href={r.href}>{r.label}</Link>)}</div>
          </article>)}
        </div>
        <Link className={s.secondary} href="/applications">See every application</Link>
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
