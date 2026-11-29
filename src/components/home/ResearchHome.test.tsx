import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import ResearchHome, { everydayUses } from './ResearchHome';
import { researchStages } from './research-stages';

jest.mock('./RepresentationLattice', () => ({ __esModule: true, default: ({ stage }: { stage: number }) => <div data-testid="lattice" data-stage={stage} /> }));

describe('ResearchHome first screen', () => {
  it('says what Epiphysics is in the first heading and lead', () => {
    render(<ResearchHome />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Which description of a changing thing predicts it best?');
    expect(screen.getByText(/Epiphysics is an open research project that tests which description helps predict what happens next/)).toBeInTheDocument();
  });

  it('labels the example as an illustration', () => {
    render(<ResearchHome />);
    expect(screen.getByText(/An illustration with made-up numbers/)).toBeInTheDocument();
  });

  it('steps through the example with Next, Back and the numbered steps, and moves the picture with it', () => {
    render(<ResearchHome />);
    const back = screen.getByRole('button', { name: 'Back' });
    const next = screen.getByRole('button', { name: 'Next step' });
    expect(back).toBeDisabled();
    expect(screen.getByText(researchStages[0].example)).toBeInTheDocument();
    expect(screen.getByTestId('lattice')).toHaveAttribute('data-stage', '0');

    fireEvent.click(next);
    expect(screen.getByText(researchStages[1].example)).toBeInTheDocument();
    expect(screen.getByTestId('lattice')).toHaveAttribute('data-stage', '1');
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument();

    fireEvent.click(within(screen.getByRole('group', { name: 'Research stages' })).getByRole('button', { name: /5\s*Revise/ }));
    expect(screen.getByText(researchStages[4].example)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next step' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByText(researchStages[3].example)).toBeInTheDocument();
  });

  it('keeps the pause control for the moving picture', () => {
    render(<ResearchHome />);
    const pause = screen.getByRole('button', { name: 'Pause motion' });
    fireEvent.click(pause);
    expect(screen.getByRole('button', { name: 'Resume motion' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps every link the page had', () => {
    const { container } = render(<ResearchHome />);
    const hrefs = Array.from(container.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
    ['#latest-evidence', '/overview', '/research-map', '/observatory', '/experiments/prospective-observatory',
      '/research/recursive-research-program', '/research/recursive-research-program#temporal-evidence',
      'https://github.com/supernalintelligence/epiphysics/issues', '/theory/series_map',
      '/experiments/results/2026-11-26-first-evidence-reader'].forEach(h => expect(hrefs).toContain(h));
  });
  it('shows everyday examples above the evidence, each linked to its page', () => {
    const { container } = render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const evidence = container.querySelector('#latest-evidence')!;
    expect(uses.compareDocumentPosition(evidence) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(uses).getAllByRole('article')).toHaveLength(everydayUses.length);
    everydayUses.forEach(use => {
      expect(within(uses).getByRole('heading', { name: use.title })).toBeInTheDocument();
      expect(within(uses).getByRole('link', { name: use.linkLabel })).toHaveAttribute('href', use.href);
    });
    expect(within(uses).getByRole('link', { name: 'See every application' })).toHaveAttribute('href', '/applications');
  });

  it('marks the made-up cases and keeps the examples to ideas and tests', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const statuses = within(uses).getAllByRole('article').map(card => card.querySelector('span')?.textContent);
    expect(statuses).toEqual(['Idea, not yet tested', 'Idea, not yet tested', 'Idea, not yet tested', 'Tested twice, on made-up cases']);
    expect(within(uses).getByText(/twelve made-up cases and then on 24 new ones\. Both runs ended level: neither summary did better/)).toBeInTheDocument();
    expect(within(uses).getByRole('link', { name: 'First run: twelve cases' })).toHaveAttribute('href', '/experiments/results/2026-11-26-decision-pilot');
    expect(within(uses).getByRole('link', { name: 'Second run: 24 new cases' })).toHaveAttribute('href', '/experiments/results/2026-11-26-fresh-decision-comparison');
  });

  it('shows one common saying inside each everyday example card', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const expected: Record<string, string> = {
      'Why an old habit is hard to change': 'Old habits die hard.',
      'Where a team\u2019s effort goes': 'The left hand doesn\u2019t know what the right hand is doing.',
      'Choosing before you know everything': 'Hindsight is 20/20.',
      'Should an automated helper pay for finished work?': 'Better safe than sorry.',
    };
    expect(within(uses).getAllByRole('article')).toHaveLength(4);
    Object.entries(expected).forEach(([title, saying]) => {
      const card = within(uses).getByRole('heading', { name: title }).closest('article')!;
      expect(card.querySelector('blockquote')?.textContent).toBe(`\u201c${saying}\u201d`);
      expect(within(card).getByText('As people say')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('says the ideas use models guided by physics, with the open question stated', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    expect(uses.textContent).not.toMatch(/borrow/);
    expect(within(uses).getByText(/^Epimechanics uses models guided by physics: the same math, applied to things that aren\u2019t physical objects/)).toBeInTheDocument();
    expect(within(uses).getByText(/Whether the match reflects a deeper identity or is only a formal analogy is still an open question\. Here are four examples\./)).toBeInTheDocument();
  });

  it('points to the everyday examples from the top of the page', () => {
    render(<ResearchHome />);
    expect(screen.getByRole('link', { name: 'See four everyday examples' })).toHaveAttribute('href', '#everyday-uses');
  });
});
