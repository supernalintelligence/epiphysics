import fs from 'fs';
import path from 'path';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import Story from './Story';
import { chapters, domains, energyRates, otherResults, tests, transitions } from './chapters';

const doc = (href: string) => fs.readFileSync(path.join(process.cwd(), 'docs', `${href}.md`), 'utf8');

beforeAll(() => {
  const observer = class { observe() {} disconnect() {} unobserve() {} };
  Object.assign(window, { IntersectionObserver: observer, ResizeObserver: observer });
  // Reduced motion settles each change at once, so the models step without waiting for frames. Drawing itself is not covered.
  window.matchMedia = jest.fn().mockReturnValue({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() });
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as CanvasRenderingContext2D);
});

it('shows every chapter with its status and a source page that exists', () => {
  render(<Story />);
  chapters.forEach(c => {
    const card = screen.getByRole('region', { name: c.title });
    expect(within(card).getByRole('link', { name: c.source.label })).toHaveAttribute('href', c.source.href);
    expect(card).toHaveTextContent(c.status);
    expect(doc(c.source.href)).toBeTruthy();
  });
  tests.forEach(t => expect(doc(t.href)).toBeTruthy());
});

const words = (text: string) => text.replace(/[*$\\]|sim|\{,\}/g, '').replace(/’/g, "'");
/** Cells of the table row whose first cell is `name`. */
const row = (page: string, name: string) => {
  const line = page.split('\n').find(l => l.startsWith('|') && words(l.split('|')[1]).trim() === words(name));
  return line?.split('|').slice(1, -1).map(cell => words(cell).trim()) ?? [];
};

it('repeats the numbers and statuses recorded on the theory pages, row by row', () => {
  const life = doc('/theory/01c_thermodynamic_emergence_of_life');
  energyRates.forEach(([name, value]) => expect(Number(row(life, name)[1])).toBe(value));
  const ladder = doc('/theory/cross_level_tracing');
  // The page shortens one status: "Correlates exist (...; no principled derivation)".
  transitions.forEach(t => expect(row(ladder, `${t.from} → ${t.to}`)[1]).toMatch(new RegExp(`^${t.status === 'Correlates only' ? 'Correlates exist' : t.status}`)));
  const survival = doc('/theory/02_5_entity_interaction');
  domains.forEach(([name, , least]) => expect(row(survival, name)[2].replace('+', 'and')).toBe(least));
  otherResults.forEach(x => expect(doc(x.href)).toContain(`title: "${x.title}"`));
});

it('a control changes the model already on screen, and Start again restores it', () => {
  render(<Story />);
  const card = screen.getByRole('region', { name: 'A few bonds carry the load' });
  act(() => { fireEvent.click(within(card).getByLabelText('Remove the center')); });
  expect(screen.getByText(/center removed\. 20%/)).toBeInTheDocument();
  act(() => { fireEvent.click(within(card).getByLabelText('Add backup links')); });
  expect(screen.getByText(/center removed\. 98%/)).toBeInTheDocument();
  act(() => { fireEvent.click(screen.getByRole('button', { name: 'Start again' })); });
  expect(screen.getByText(/center in place/)).toBeInTheDocument();
});

it('announces the outcome of a control once', () => {
  jest.useFakeTimers();
  const { container } = render(<Story />);
  const live = container.querySelector('[aria-live]')!;
  act(() => { jest.advanceTimersByTime(3000); });
  expect(live).toBeEmptyDOMElement();
  act(() => { fireEvent.click(screen.getByLabelText('Wax supply')); });
  act(() => { jest.advanceTimersByTime(3000); });
  expect(live).toHaveTextContent('The flame is out.');
  jest.useRealTimers();
});
