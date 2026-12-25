import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import ResearchOverview from './ResearchOverview';
import { researchStages } from './research-stages';

jest.mock('./RepresentationLattice', () => ({ __esModule: true, default: ({ stage }: { stage: number }) => <div data-testid="lattice" data-stage={stage} /> }));
beforeEach(() => window.history.replaceState(null, '', '/overview'));

it('opens with the question, says the case is made up, and explains how to use the page', () => {
  render(<ResearchOverview />);
  expect(screen.getByRole('heading', { level: 1, name: 'Will the team’s update ship by Friday?' })).toBeInTheDocument();
  expect(screen.getByText(/This made-up case shows how Epiphysics runs a test/)).toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'How to use this page' })).getAllByRole('listitem')).toHaveLength(3);
});

it('steps through the example with the buttons and the step names, and moves the picture and its note', () => {
  render(<ResearchOverview />);
  const at = (i: number) => {
    expect(screen.getByText(`Step ${i + 1} of 5`)).toBeInTheDocument();
    expect(screen.getByText(researchStages[i].example)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(researchStages[i].dots))).toHaveTextContent('illustration, not measured data');
    expect(screen.getByTestId('lattice')).toHaveAttribute('data-stage', String(i));
  };
  at(0); expect(screen.queryByText('70% chance it ships')).not.toBeInTheDocument(); expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Next step' })); at(1);
  fireEvent.click(screen.getByRole('button', { name: 'Next step' })); at(2);
  expect(screen.getByText('70% chance it ships')).toBeInTheDocument(); expect(screen.getByText('40% chance it ships')).toBeInTheDocument();
  fireEvent.click(within(screen.getByRole('group', { name: 'Steps in the example' })).getByRole('button', { name: '5. Revise' })); at(4);
  expect(screen.queryByRole('button', { name: 'Next step' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Previous' })); at(3);
});

it('opens at the step named in the address', () => {
  window.history.replaceState(null, '', '/overview?stage=predict');
  render(<ResearchOverview />);
  expect(screen.getByText('Step 3 of 5')).toBeInTheDocument();
});
