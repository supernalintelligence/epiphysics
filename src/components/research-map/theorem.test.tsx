/** @jest-environment jsdom */
import { fireEvent, render, screen, within } from '@testing-library/react';
import snapshot from '../../data/public-research-map.json';
import ResearchMap from './ResearchMap';
import { claimsIn, type ResearchMapData } from './model';

const data = snapshot as ResearchMapData;

describe('source to theorem application in the actual public map', () => {
  beforeEach(() => window.history.replaceState(null, '', '/research-map?claim=claim_euclidean_price'));

  it('shows the source, preserved entities and accepted conclusion from the deep link', () => {
    render(<ResearchMap data={data} />);
    const detail = within(document.getElementById('selected-claim')!);
    expect(detail.getByText('Accepted application')).toBeTruthy();
    expect(detail.getByText('H = 6 × log₂(2) = 6')).toBeTruthy();
    expect(detail.getByRole('link', { name: /Theorem 1.1: Euclidean prices, PDF page 2/ }).getAttribute('href')).toMatch(/paper.pdf$/);
    fireEvent.click(detail.getByText('Statement and native entities'));
    expect(detail.getByText('egt:field')).toBeTruthy();
    expect(detail.getByText('egt:price')).toBeTruthy();
    expect(detail.getByText(/there exists one compatible price assignment/)).toBeTruthy();
    expect(detail.getByText(/proof was not checked locally/)).toBeTruthy();
  });

  it('rejects independent wires with the actual witness and exposes their six ports', () => {
    render(<ResearchMap data={data} />);
    const detail = within(document.getElementById('selected-claim')!);
    fireEvent.click(detail.getByRole('button', { name: 'Independent edge wires' }));
    expect(detail.getByText('Rejected application')).toBeTruthy();
    expect(detail.queryByText('H = 6 × log₂(2) = 6')).toBeNull();
    expect(detail.getByText(/At grouped indices A=0, B=1, C=2/).textContent).toContain('coefficient 1');
    expect(detail.getByText(/separate product-of-wires calculation gives 12/)).toBeTruthy();
    fireEvent.click(detail.getByText('Inspect this application’s ports and bindings'));
    for (const port of ['A.ab', 'A.ca', 'B.ab', 'B.bc', 'C.bc', 'C.ca']) expect(detail.getByText(`port:${port}`)).toBeTruthy();
    fireEvent.click(detail.getByRole('button', { name: 'Shared binary label' }));
    expect(detail.getByText('Accepted application')).toBeTruthy();
  });

  it('keeps qualifications, graph and return navigation connected to the theorem', () => {
    render(<ResearchMap data={data} />);
    const detail = within(document.getElementById('selected-claim')!);
    fireEvent.click(detail.getByRole('button', { name: 'Show diagram' }));
    expect(detail.getByRole('img')).toBeTruthy();
    fireEvent.click(detail.getByRole('button', { name: 'Spectral price does not establish a price for organizations or AI control' }));
    expect(detail.queryByText('Accepted application')).toBeNull();
    expect(detail.getByRole('heading', { level: 2 }).textContent).toContain('organizations or AI control');
    fireEvent.click(detail.getByRole('button', { name: 'Shared labels and independent wires require different representations' }));
    expect(detail.getByText('Accepted application')).toBeTruthy();
    expect(claimsIn(data).find(c => c.id === 'claim_euclidean_price')?.theorem?.entities).toHaveLength(11);
  });

  it('keeps a second paper inspectable without inheriting the tensor checker’s conclusion', () => {
    render(<ResearchMap data={data} />);
    expect(screen.getByText('Accepted application')).toBeTruthy();
    const browser = within(screen.getByRole('complementary', { name: 'Browse claims' }));
    fireEvent.click(browser.getByRole('button', { name: /Actions change prediction targets/ }));
    const detail = within(document.getElementById('selected-claim')!);
    expect(detail.getByText('Using forecasts to select actions can alter the distribution of subsequent outcomes.')).toBeTruthy();
    expect(detail.getByRole('link', { name: 'Performative Prediction' }).getAttribute('href')).toBe('https://proceedings.mlr.press/v119/perdomo20a.html');
    expect(detail.getByText(/Convergence and stability results depend on formal assumptions/)).toBeTruthy();
    expect(detail.getByText(/No application checker is attached/)).toBeTruthy();
    expect(detail.queryByText('Accepted application')).toBeNull();
    expect(detail.queryByText('Rejected application')).toBeNull();
  });
});
