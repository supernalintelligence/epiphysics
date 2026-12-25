/** @jest-environment jsdom */
import { fireEvent, render, screen, within } from '@testing-library/react';
import snapshot from '../../data/public-research-map.json';
import ResearchMap from './ResearchMap';
import { evidenceCounts, evidenceOrigin, REVIEWED_ORIGINS, REVIEWED_PAYLOAD_HASH } from './evidence';
import { claimsIn, type ResearchMapData } from './model';

const data = snapshot as ResearchMapData;

describe('evidence origin on the retained public map', () => {
  beforeEach(() => window.history.replaceState(null, '', '/research-map'));

  it('requires an explicit review for every exported claim and a linked source for every finding', () => {
    expect(data.payloadHash).toBe(REVIEWED_PAYLOAD_HASH);
    expect(Object.keys(REVIEWED_ORIGINS).sort()).toEqual(claimsIn(data).map(claim => claim.id).sort());
    for (const claim of claimsIn(data)) {
      expect(data.edges.some(edge => edge.source === claim.id && edge.type === 'cites')).toBe(true);
    }
    expect(evidenceCounts(data)).toEqual({ research_interpretation: 1, local_observation: 2, published_research: 2, source_documentation: 3,
      simulation: 5, hypothesis: 5, definition: 4, unclassified: 0 });
  });

  it('never treats an observed basis as proof of a real-world observation', () => {
    const observed = claimsIn(data).filter(claim => claim.basis === 'observed');
    expect(observed).toHaveLength(7);
    expect(observed.filter(claim => evidenceOrigin(data, claim.id) === 'simulation')).toHaveLength(5);
    expect(evidenceOrigin(data, 'new_observed_claim')).toBe('unclassified');
  });

  it('discards origin annotations when the source export changes', () => {
    const changed = { ...data, payloadHash: 'unreviewed-export' };
    expect(evidenceCounts(changed).unclassified).toBe(claimsIn(data).length);
    render(<ResearchMap data={changed} />);
    expect(screen.getByRole('combobox', { name: 'Evidence origin' }).textContent).not.toContain('Local observation');
    expect(screen.getAllByText('Origin not reviewed').length).toBeGreaterThan(0);
  });

  it('opens the measured retrieval finding and exposes its selection-budget limitation', () => {
    render(<ResearchMap data={data} />);
    const detail = within(document.getElementById('selected-claim')!);
    expect(detail.getByRole('heading', { level: 2 }).textContent).toBe('Separate clauses recover support under a larger selection budget');
    expect(detail.getByText(/ten distinct passages rather than five/)).toBeTruthy();
    expect(detail.getByText('Local observation')).toBeTruthy();
    expect(detail.getByRole('link', { name: 'Fixed clause recovery with a larger retrieval budget' }).getAttribute('href'))
      .toBe('/experiments/results/2026-11-26-retrieval-probe');
  });

  it('filters simulations out of local observations while preserving their explicit deep links', () => {
    render(<ResearchMap data={data} />);
    fireEvent.click(screen.getByRole('button', { name: '2 Local observation' }));
    const browser = within(screen.getByRole('complementary', { name: 'Browse claims' }));
    expect(browser.getAllByRole('button', { pressed: false }).length + browser.getAllByRole('button', { pressed: true }).length).toBe(2);
    expect(browser.queryByText('Scripted simulation')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe(`2 of ${claimsIn(data).length} claims`);
    const originButton = screen.getByRole('button', { name: '2 Local observation' });
    originButton.focus();
    fireEvent.click(originButton);
    expect(document.activeElement).toBe(within(document.getElementById('selected-claim')!).getByRole('heading', { level: 2 }));
    window.history.pushState(null, '', '/research-map?claim=claim_exchange_quality_gap');
    fireEvent.popState(window);
    const detail = within(document.getElementById('selected-claim')!);
    expect(detail.getByText('Scripted simulation')).toBeTruthy();
    expect(detail.getByText(/outside the current filters/)).toBeTruthy();
    fireEvent.click(detail.getByRole('button', { name: 'Show diagram' }));
    expect(within(detail.getByRole('img')).getByText('Scripted simulation')).toBeTruthy();
  });
});
