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
    expect(statuses).toEqual(['Idea, not yet tested', 'Idea, not yet tested', 'Idea, not yet tested', 'Idea, not yet tested', 'Tested twice, on made-up cases']);
    expect(within(uses).getByText(/twelve made-up cases and then on 24 new ones\. Both runs ended level: neither method did better/)).toBeInTheDocument();
    expect(within(uses).getByRole('link', { name: 'First run: twelve cases' })).toHaveAttribute('href', '/experiments/results/2026-11-26-decision-pilot');
    expect(within(uses).getByRole('link', { name: 'Second run: 24 new cases' })).toHaveAttribute('href', '/experiments/results/2026-11-26-fresh-decision-comparison');
  });

  it('shows no saying or proverb markup in the everyday examples', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    expect(uses.querySelector('figure, figcaption, blockquote')).toBeNull();
    expect(uses.textContent).not.toMatch(/As people say|Old habits die hard|Hindsight|Better safe than sorry|left hand/);
    everydayUses.forEach(use => expect(use).not.toHaveProperty('saying'));
  });

  it('states how a person changes in the words of its three source pages', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const card = within(uses).getByRole('heading', { name: 'How a person changes' }).closest('article')!;
    expect(card.querySelector('p')?.textContent).toBe(
      "A person deeply committed to a career identity has a peaked belief state (high confidence around a particular state) that is hard to shift. In Epimechanics, that belief state has mass. Epimechanics predicts that a belief\u2019s mass decomposes into components that can be measured independently, such as identity integration, social reinforcement and emotional valence. It predicts that an intervention targeting the dominant component produces a larger change than an equally intense one targeting a minor component. It also predicts that a person in crisis who is simultaneously losing support structures, and so losing mass, accelerates through state space (the range of possible states) faster than external forces alone would predict. This \u201cunraveling\u201d effect is a positive feedback loop: losing structure causes faster change, which causes further structure loss.",
    );
    expect(card.textContent).not.toMatch(/ego/i);
    expect(card.querySelector('span')?.textContent).toBe('Idea, not yet tested');
    expect(within(card).getByRole('link', { name: 'Read about career choices' })).toHaveAttribute('href', '/applications/decision_and_trajectory');
    expect(within(card).getByRole('link', { name: 'Read the prediction about parts of a belief' })).toHaveAttribute('href', '/theory/05_ontology_and_open_questions');
    expect(within(card).getByRole('link', { name: 'Read about crisis and unraveling' })).toHaveAttribute('href', '/theory/01_generalized_mechanics');
  });

  it('bases the first example on the belief and institution examples of the theory page', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const card = within(uses).getByRole('heading', { name: 'Why a deeply held belief is hard to change' }).closest('article')!;
    expect(card.textContent).toMatch(/In physics, a body with more mass needs more force to speed up, slow down or turn at the same rate\./);
    expect(card.textContent).toMatch(/In Epimechanics, a force is any influence that changes the momentum of a system, its tendency to continue along its current trajectory\. An argument that shifts someone’s rate of belief revision is a force\./);
    expect(card.textContent).toMatch(/Epimechanics gives a deeply held belief a high mass, because it\u2019s tied to many other things: a person\u2019s identity, memories, emotional ties, habits and social commitments\./);
    expect(card.textContent).toMatch(/\u201cInstitutional inertia\u201d maps to high mass too: an institution resists state change because its auto-causal events, the ones that keep it going, are dense and tightly coupled\. A new startup has low mass and can change course quickly\. As it grows, it gets harder to redirect\./);
    expect(card.querySelector('span')?.textContent).toBe('Idea, not yet tested');
    expect(within(card).getByRole('link', { name: 'Read about mass and resistance to change' })).toHaveAttribute('href', '/theory/01_generalized_mechanics');
    expect(uses.textContent).not.toMatch(/old habit/);
  });

  it('states the team and choosing examples in their pages\u2019 own terms', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    const team = within(uses).getByRole('heading', { name: 'Where a team\u2019s effort goes' }).closest('article')!;
    expect(team.querySelector('p')?.textContent).toBe('Knowledge that nobody shares, two teams doing the same job, and meetings, approvals and status updates all use up effort. The project compares these losses to heat that escapes, to disorder piling up, and to friction. It also proposes that a team needs some coordination. With too little, work gets chaotic. With too much, it slows down.');
    const choosing = within(uses).getByRole('heading', { name: 'Choosing before you know everything' }).closest('article')!;
    expect(choosing.querySelector('p')?.textContent).toBe('A person, an institution or an AI system often has to act before it can see the whole picture. The project describes a choice as acting on a belief: a set of odds about what\u2019s going on. The belief is then updated as new observations arrive.');
  });

  it('says the ideas use representations guided by physics, with the open question stated', () => {
    render(<ResearchHome />);
    const uses = screen.getByRole('region', { name: 'Where these ideas apply' });
    expect(uses.textContent).not.toMatch(/borrow/);
    expect(within(uses).getByText(/^Epimechanics uses representations guided by physics\. A representation is a model of the state a thing is in\. It uses the same math as physics, applied to things that aren\u2019t physical objects, such as a belief, an institution or a team\./)).toBeInTheDocument();
    expect(within(uses).getByText(/Whether the match reflects a deeper identity or a useful formal analogy that captures real but limited structure is still an open question\. Here are five examples\./)).toBeInTheDocument();
  });

  it('points to the everyday examples from the top of the page', () => {
    render(<ResearchHome />);
    expect(screen.getByRole('link', { name: 'See five everyday examples' })).toHaveAttribute('href', '#everyday-uses');
    const hero = screen.getByRole('link', { name: 'See five everyday examples' }).closest('p')!;
    expect(hero.textContent).toBe('It uses representations guided by physics to look at things such as why a deeply held belief is hard to change or where a team\u2019s effort goes. See five everyday examples.');
    expect(document.body.textContent).not.toMatch(/borrow|old habit/);
  });
});
