/** @jest-environment jsdom */
import { render, screen } from '@testing-library/react';
import ResearchMap from './ResearchMap';
import snapshot from '@/data/public-research-map.json';
import type { ResearchMapData, SourceNode } from './model';

const data = snapshot as ResearchMapData;
const source = data.nodes.find(n => n.id === 'graphrag') as SourceNode;
const citation = data.edges.find(e => e.type === 'cites' && e.target === source.id)!;

beforeEach(() => window.history.replaceState(null, '', `/research-map?claim=${citation.source}`));

it('shows the actual GraphRAG first submission separately from the cited revision and local review date', () => {
  render(<ResearchMap data={data} />);
  const row = screen.getByRole('link', { name: source.title }).closest('li')!;
  expect(row.textContent).toContain('First submitted: 2024-04-24');
  expect(row.textContent).toContain('arxiv revision: 2025-02-19');
  expect(row.textContent).toContain('Reviewed 2026-11-25');
  expect(row.querySelector('time[datetime="2024-04-24"]')).toBeTruthy();
});

it('does not infer a missing first submission from a revision date', () => {
  const missing = { ...data, nodes: data.nodes.map(n => {
    if (n.id !== source.id) return n;
    const { firstSubmitted, ...withoutDate } = n as SourceNode;
    return withoutDate;
  }) };
  render(<ResearchMap data={missing} />);
  const row = screen.getByRole('link', { name: source.title }).closest('li')!;
  expect(row.textContent).not.toContain('First submitted:');
  expect(row.textContent).toContain('arxiv revision: 2025-02-19');
});
