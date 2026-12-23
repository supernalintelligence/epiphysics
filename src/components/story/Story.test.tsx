import fs from 'fs';
import path from 'path';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import Story from './Story';
import { chapters, domains, energyRates, tests, transitions } from './chapters';

const doc = (href: string) => fs.readFileSync(path.join(process.cwd(), 'docs', `${href}.md`), 'utf8');

beforeAll(() => {
  const observer = class { observe() {} disconnect() {} unobserve() {} };
  Object.assign(window, { IntersectionObserver: observer, ResizeObserver: observer });
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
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

it('repeats the numbers and statuses recorded on the theory pages', () => {
  const life = doc('/theory/01c_thermodynamic_emergence_of_life').replace(/\{,\}/g, '');
  energyRates.forEach(([, value]) => expect(life).toContain(`$\\sim ${value}$`));
  const ladder = doc('/theory/cross_level_tracing');
  transitions.forEach(t => expect(ladder).toContain(`| ${t.from} → ${t.to} |`));
  const survival = doc('/theory/02_5_entity_interaction');
  domains.forEach(([name]) => expect(survival).toContain(`| ${name} |`));
});

it('a control drives the picture and Start again restores it', () => {
  render(<Story />);
  const card = screen.getByRole('region', { name: 'A few bonds carry the load' });
  act(() => { fireEvent.click(within(card).getByLabelText('Remove the center')); });
  expect(screen.getByText(/center removed/)).toBeInTheDocument();
  act(() => { fireEvent.click(screen.getByRole('button', { name: 'Start again' })); });
  expect(screen.getByText(/center in place/)).toBeInTheDocument();
});
