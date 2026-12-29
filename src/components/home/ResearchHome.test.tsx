import React from 'react';
import { render, screen, within } from '@testing-library/react';
import ResearchHome from './ResearchHome';
import { questionTree, rootQuestion } from './question-tree';

const useRegion = () => screen.getByRole('region', { name: 'Where these ideas apply' });
const leafItem = (question: string) => within(useRegion()).getByRole('link', { name: question }).closest('li')!;

describe('ResearchHome first screen', () => {
  it('says what Epiphysics is in its heading and lead', () => {
    render(<ResearchHome />);
    expect(screen.getByRole('heading', { level: 2, name: 'Which description of a changing thing predicts it best?' })).toBeInTheDocument();
    expect(screen.getByText(/Epiphysics is an open research project that tests which description helps predict what happens next/)).toBeInTheDocument();
  });

  it('links to the example on its own page', () => {
    render(<ResearchHome />);
    expect(screen.getByRole('link', { name: 'Step through an example' })).toHaveAttribute('href', '/overview');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('keeps every link the page had', () => {
    const { container } = render(<ResearchHome />);
    const hrefs = Array.from(container.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
    ['#latest-evidence', '/overview', '/research-map', '/observatory', '/experiments/prospective-observatory',
      '/research/recursive-research-program', '/research/recursive-research-program#temporal-evidence',
      'https://github.com/supernalintelligence/epiphysics/issues', '/theory/series_map',
      '/experiments/results/2026-11-26-first-evidence-reader'].forEach(h => expect(hrefs).toContain(h));
  });
  it('shows the tree above the evidence: one root, general questions, and cases under each', () => {
    const { container } = render(<ResearchHome />);
    const uses = useRegion();
    const evidence = container.querySelector('#latest-evidence')!;
    expect(uses.compareDocumentPosition(evidence) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(uses).getByText(rootQuestion)).toBeInTheDocument();
    questionTree.forEach(group => {
      const section = within(uses).getByRole('region', { name: group.title });
      group.branches.forEach(branch => {
        const item = within(section).getByRole('heading', { level: 4, name: branch.question }).closest('li')!;
        branch.leaves.forEach(leaf => {
          if (leaf.href) expect(within(item).getByRole('link', { name: leaf.question })).toHaveAttribute('href', leaf.href);
          else expect(item.textContent).toContain(leaf.question);
        });
      });
    });
    expect(within(uses).getByRole('link', { name: 'See every application' })).toHaveAttribute('href', '/applications');
  });

  it('says which question was tested, on made-up cases, and links both runs', () => {
    render(<ResearchHome />);
    expect(within(useRegion()).getByText(/They are ideas\. This project has tested only one of them, on made-up cases\./)).toBeInTheDocument();
    const marked = questionTree.flatMap(g => g.branches).flatMap(b => b.leaves).filter(l => l.status);
    expect(marked.map(l => l.status).sort()).toEqual(['Planned, no page yet', 'Tested twice, on made-up cases. Neither method did better']);
    const payment = leafItem('When should an automated helper release a payment rather than hold it?');
    expect(payment.textContent).toMatch(/Tested twice, on made-up cases\. Neither method did better/);
    expect(payment.textContent).toMatch(/twelve made-up cases and then on 24 new ones\. Both runs ended level: neither method did better/);
    expect(within(payment).getByText('First run: twelve cases')).toHaveAttribute('href', '/experiments/results/2026-11-26-decision-pilot');
    expect(within(payment).getByText('Second run: 24 new cases')).toHaveAttribute('href', '/experiments/results/2026-11-26-fresh-decision-comparison');
  });

  it('shows no saying or proverb markup in the tree', () => {
    render(<ResearchHome />);
    const uses = useRegion();
    expect(uses.querySelector('figure, figcaption, blockquote')).toBeNull();
    expect(uses.textContent).not.toMatch(/As people say|Old habits die hard|Hindsight|Better safe than sorry|left hand/);
  });

  it('states how a person changes in the words of its three source pages', () => {
    render(<ResearchHome />);
    const item = leafItem('When does a person committed to a career change direction?');
    expect(item.querySelector('details p')?.textContent).toBe(
      "A person deeply committed to a career identity has a peaked belief state (high confidence around a particular state) that is hard to shift. In Epimechanics, that belief state has mass. Epimechanics predicts that a belief\u2019s mass decomposes into components that can be measured independently, such as identity integration, social reinforcement and emotional valence. It predicts that an intervention targeting the dominant component produces a larger change than an equally intense one targeting a minor component.",
    );
    expect(item.textContent).not.toMatch(/ego|unravel|in crisis/i);
    expect(within(item).getByText('Read about career choices')).toHaveAttribute('href', '/applications/decision_and_trajectory');
    expect(within(item).getByText('Read the prediction about parts of a belief')).toHaveAttribute('href', '/theory/05_ontology_and_open_questions');
  });

  it('bases the belief case on the belief and institution examples of the theory page', () => {
    render(<ResearchHome />);
    const item = leafItem('When does an argument shift a deeply held belief more: when it targets the dominant component, or a minor one?');
    expect(item.textContent).toMatch(/In physics, a body with more mass needs more force to speed up, slow down or turn at the same rate\./);
    expect(item.textContent).toMatch(/In Epimechanics, a force is any influence that changes the momentum of a system, its tendency to continue along its current trajectory\. An argument that shifts someone’s rate of belief revision is a force\./);
    expect(item.textContent).toMatch(/Epimechanics gives a deeply held belief a high mass, because it\u2019s tied to many other things: a person\u2019s identity, memories, emotional ties, habits and social commitments\./);
    expect(item.textContent).toMatch(/\u201cInstitutional inertia\u201d maps to high mass too: an institution resists state change because its auto-causal events, the ones that keep it going, are dense and tightly coupled\. A new startup has low mass and can change course quickly\. As it grows, it gets harder to redirect\./);
    expect(within(item).getByText('Read about mass and resistance to change')).toHaveAttribute('href', '/theory/01_generalized_mechanics');
    expect(useRegion().textContent).not.toMatch(/old habit/);
  });

  it('states the team and choosing text in their pages\u2019 own terms', () => {
    render(<ResearchHome />);
    const team = leafItem('When does more coordination help an organization, and when does it slow it down?');
    expect(team.querySelector('details p')?.textContent).toBe('Knowledge that nobody shares, two teams doing the same job, and meetings, approvals and status updates all use up effort. The project compares these losses to heat that escapes, to disorder piling up, and to friction. It also proposes that a team needs some coordination. With too little, work gets chaotic. With too much, it slows down.');
    const choosing = within(useRegion()).getByRole('heading', { name: 'When should something act before it knows everything?' }).closest('li')!;
    expect(choosing.querySelector('p')?.textContent).toBe('A person, an institution or an AI system often has to act before it can see the whole picture. The project describes a choice as acting on a belief: a set of odds about what\u2019s going on. The belief is then updated as new observations arrive.');
  });

  it('says the ideas use representations guided by physics, with the open question stated', () => {
    render(<ResearchHome />);
    const uses = useRegion();
    expect(uses.textContent).not.toMatch(/borrow/);
    expect(within(uses).getByText(/^Epimechanics uses representations guided by physics\. A representation is a model of the state a thing is in\. It uses the same math as physics, applied to things that aren\u2019t physical objects, such as a belief, an institution or a team\./)).toBeInTheDocument();
    expect(within(uses).getByText(/Whether the match reflects a deeper identity or a useful formal analogy that captures real but limited structure is still an open question\.$/)).toBeInTheDocument();
  });

  it('points to the tree from the top of the page', () => {
    render(<ResearchHome />);
    const link = screen.getByRole('link', { name: 'See where these ideas apply' });
    expect(link).toHaveAttribute('href', '#everyday-uses');
    expect(link.closest('p')!.textContent).toBe('It uses representations guided by physics to look at things such as why a deeply held belief is hard to change or where a team\u2019s effort goes. See where these ideas apply.');
    expect(document.body.textContent).not.toMatch(/borrow|old habit/);
  });
});
