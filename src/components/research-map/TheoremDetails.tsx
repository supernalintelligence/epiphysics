'use client';

import { useState } from 'react';
import type { TheoremApplication } from './model';
import s from './ResearchMap.module.css';

const premiseNames: Record<string, string> = {
  reviewed_theorem_record: 'Statement and source match the retained rule',
  selected_price_is_the_theorem_witness: 'H is chosen from the reported existence theorem (assumed)',
  supported_field_and_geometry: 'Rational coefficients and three distinct Euclidean sites',
  equal_grouped_dimensions: 'Every site has the same grouped basis dimension',
  coefficients_match_diagonal_in_supplied_basis: 'Complete coefficients match a shared-label diagonal',
};

export default function TheoremDetails({ theorem }: { theorem: TheoremApplication }) {
  const [selected, setSelected] = useState(theorem.applications[0].id);
  const app = theorem.applications.find(a => a.id === selected) ?? theorem.applications[0];
  const conclusion = app.conclusion;
  return <section className={s.theorem} aria-labelledby="theorem-heading">
    <h3 id="theorem-heading">Where does the theorem apply?</h3>
    <p>Keep the shared labels and ports when representing these tensors. Pairwise site adjacency alone cannot justify the price calculation.</p>
    <p><a href={theorem.source.href}>{theorem.title}, PDF page {theorem.source.page}</a></p>
    <p>{theorem.quantifiers}</p>
    <details className={s.theoremDisclosure}><summary>Statement and native entities</summary>
      <ol>{theorem.clauses.map(clause => <li key={clause}>{clause}</li>)}</ol>
      <dl className={s.entityDefinitions}>{theorem.entities.map(entity => <div key={entity.id}>
        <dt>{entity.name} <code>{entity.id}</code></dt><dd>{entity.definition}</dd>
      </div>)}</dl>
      <details><summary>Scoped symbolic statement</summary><pre className={s.symbolic}>{JSON.stringify(theorem.statement, null, 2)}</pre></details>
    </details>
    <p className={s.theoremScope}>{theorem.scope}</p>
    <div className={s.applicationChoice} role="group" aria-label="Choose a theorem application">
      {theorem.applications.map(a => <button key={a.id} aria-pressed={app.id === a.id} onClick={() => setSelected(a.id)}>{a.title}</button>)}
    </div>
    <div className={s.applicationResult} aria-live="polite" aria-atomic="true">
      <p className={app.decision === 'accepted' ? s.accepted : s.rejected}>{app.decision === 'accepted' ? 'Accepted application' : 'Rejected application'}</p>
      <h4>{app.title}</h4>
      <p>Grouped dimensions: {Object.entries(app.dimensions).map(([site, dimension]) => `${site}: ${dimension}`).join(' · ')}.</p>
      {conclusion ? <>
        <p className={s.formula}>H = {conclusion.mean_width} × log₂({conclusion.q}) = {conclusion.numeric_value}</p>
        <p>The complete coefficients satisfy the shared-label hypothesis in the supplied basis. The reported theorem then gives this price.</p>
      </> : <>
        <p className={s.formula}>The shared-label assumption fails.</p>
        {app.counterexample && <p>At grouped indices {Object.entries(app.counterexample.site_basis_indices).map(([site, index]) => `${site}=${index}`).join(', ')}, this tensor has coefficient <strong>{app.counterexample.tensor_coefficient}</strong>. The required diagonal has coefficient <strong>{app.counterexample.required_diagonal_coefficient}</strong>.</p>}
        <p>This clause gives no conclusion for this representation. The separate product-of-wires calculation gives {app.separateProductPrice}; rejection does not refute the theorem.</p>
      </>}
      <ul className={s.premiseList}>{app.checks.map(check => <li key={check.predicate}>
        <strong>{check.predicate === 'selected_price_is_the_theorem_witness' ? 'Assumed' : check.passed ? 'Pass' : 'Fail'}: </strong>{premiseNames[check.predicate] ?? check.predicate}
      </li>)}</ul>
    </div>
    <details className={s.theoremDisclosure}><summary>Inspect this application’s ports and bindings</summary>
      <ul>{app.ports.map(port => <li key={port.id}><code>{port.id}</code>: {port.site}, slot {port.slot}, label <code>{port.label}</code></li>)}</ul>
      <pre className={s.symbolic}>{JSON.stringify(app.bindings, null, 2)}</pre>
    </details>
    <div className={s.theoremLimits}><h4>What remains unsupported?</h4>
      <p>Using this price as money, organizational control or AI capability needs a justified mapping of entities, operations and quantities, plus evidence in that domain.</p>
      <p>{theorem.assurance}</p>
    </div>
    <details className={s.theoremDisclosure}><summary>Source identity</summary><p className={s.hash}>PDF SHA-256: {theorem.source.pdfSha256}</p></details>
  </section>;
}
