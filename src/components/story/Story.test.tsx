import fs from 'fs';
import path from 'path';
import React from 'react';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import Story from './Story';
import { energyRates, otherResults, tests } from './evidence';
import { parts, screens, script, span, starts } from './script';

jest.mock('./Stage', () => ({ ...jest.requireActual('./Stage'), __esModule: true, default: () => <div data-testid="stage" /> }));

const scrollTo = (screen: number) => act(() => {
  jest.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ top: -screen * 100, height: screens * 100 + window.innerHeight } as DOMRect);
  window.dispatchEvent(new Event('scroll'));
});
const shown = (box: HTMLElement) => [...box.querySelectorAll('[data-on]')].map(x => x.textContent);
const motion = (reduce: boolean) => { window.matchMedia = (() => ({ matches: reduce, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia; };
beforeEach(() => motion(true));
afterEach(() => jest.restoreAllMocks());

it('glides to a new scroll position when motion is allowed', async () => {
  motion(false);
  const { container } = render(<Story />);
  scrollTo(1.6);
  expect(shown(container)).toEqual([expect.stringContaining('Things Assemble')]);
  await waitFor(() => expect(shown(container)).toEqual(script[0].lines), { timeout: 3000 });
});

it('shows one line at a time, in order, as the page scrolls', () => {
  const { container } = render(<Story />);
  expect(shown(container)).toEqual([expect.stringContaining('Things Assemble, Survive, and Grow.Epiphysics works to observe, understand, and represent how all things do it (the same and differently).')]);
  script.forEach((s, i) => s.lines.forEach((line, k) => { scrollTo(starts[i] + (k + .5) / s.lines.length * span(s)); expect(shown(container)).toEqual([line]); }));
});

it('ignores a last scroll that arrives while the page is being left', () => {
  const failed = jest.fn(); window.addEventListener('error', failed);
  const { unmount } = render(<Story />);
  // The browser can deliver a scroll after the story is gone and before its listener is.
  const late: EventListener[] = [], remove = window.removeEventListener.bind(window);
  jest.spyOn(window, 'removeEventListener').mockImplementation((type: string, listener: unknown) => { if (type === 'scroll') late.push(listener as EventListener); else remove(type, listener as EventListener); });
  unmount(); window.dispatchEvent(new Event('scroll'));
  late.forEach(x => remove('scroll', x)); remove('error', failed);
  expect(late).toHaveLength(1); expect(failed).not.toHaveBeenCalled();
});

it('keeps every line short', () => {
  script.flatMap(s => s.lines).forEach(line => expect(line.split(' ').length).toBeLessThanOrEqual(13));
});

it('marks the current part and links to each', () => {
  render(<Story />);
  const nav = screen.getByRole('navigation', { name: 'Parts of the story' });
  parts.forEach(p => {
    const link = within(nav).getByRole('link', { name: p });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toBeInTheDocument();
    scrollTo(starts[script.findIndex(s => s.part === p)] + .35);
    expect(link).toHaveAttribute('aria-current', 'step');
  });
});

it('shows no buttons, and keeps a link past the story for keyboard users', () => {
  render(<Story />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skip to the project' })).toHaveAttribute('href', '#home-title');
});

it('lists the source and status of every scene, the caveats, the open tests and the results', () => {
  const { container } = render(<Story />);
  const sources = container.querySelector('details')!;
  expect(sources).not.toHaveAttribute('open');
  const text = sources.textContent!, hrefs = [...sources.querySelectorAll('a')].map(a => a.getAttribute('href'));
  script.forEach(s => { expect(text).toContain(`${s.lines.join(' ')} ${s.status}.`); expect(hrefs).toContain(s.source.href); });
  tests.forEach(t => expect(text).toContain(t.claim));
  otherResults.forEach(r => expect(hrefs).toContain(r.href));
  expect(text).toMatch(/aren’t evidence for the ideas/); expect(text).toMatch(/measure is crude/); expect(text).toMatch(/isn’t an argument against trade/); expect(text).toMatch(/haven’t been run/);
});

it('cites lines that say what each scene shows', () => {
  const says: Record<string, RegExp> = {
    atom: /Ionize an atom; the proton is fine/, molecule: /Break a bond; the atoms survive/, flame: /heat/, polymerase: /Cell \(DNA \$\\to\$ protein \$\\to\$ maintenance\)/, ribosome: /protein synthesis[^]*replication produces new copies of the metabolic machinery/, cell: /entity dissolves/,
    heredity: /heredit|template|cop(y|ies)/i, body: /Most cells are replaced/, company: /persists[^]*no knowledge management will fail when key people leave/, country: /imports it cheaper[^]*not an argument against trade/,
    religion: /practitioners[^]*textual canons[^]*narratives, rituals/, levels: /levels nest/, energy: /Galaxies \(Milky Way\)[^]*Modern human society[^]*crude metric/, known: /Correlates exist[^]*Unsolved/,
  };
  script.forEach(({ id, source }) => {
    const page = fs.readFileSync(path.join(process.cwd(), 'docs', `${source.href}.md`), 'utf8').split('\n');
    const cited = source.at.split(', ').map(r => { const [a, b = a] = r.split('-').map(Number); return page.slice(a - 1, b).join('\n'); }).join('\n');
    expect(cited).toMatch(says[id]);
  });
});

it('states the energy gap the numbers give', () => {
  const value = (name: string) => energyRates.find(r => r[2] === name)![1];
  expect(value('Society') / value('Galaxy')).toBe(1_000_000);
});
