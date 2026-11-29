import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('next/navigation', () => ({ usePathname: () => '/experiments' }));
jest.mock('@/contexts/MobileMenuContext', () => ({ useMobileMenu: () => ({ isOpen: true, closeMenu: jest.fn(), isMobile: true }) }));
jest.mock('lucide-react', () => ({ __esModule: true, ChevronDown: () => null, ChevronRight: () => null, X: () => null }));
jest.mock('./ThemeToggle', () => ({ __esModule: true, default: () => null }));
jest.mock('@/app/providers', () => {
  const R = jest.requireActual('react');
  // "blog" has an index page; "results" has only posts inside it, so /experiments/results is a 404.
  const posts = [
    { slug: 'experiments/blog', metadata: { title: 'Blog' } },
    { slug: 'experiments/blog/day-1', metadata: { title: 'Day 1' } },
    { slug: 'experiments/results/run-1', metadata: { title: 'Run 1' } },
  ];
  return { BlogContext: R.createContext({ posts }) };
});

import MobileMenu from './MobileMenu';

it('lists a folder without an index page by name, without a link', () => {
  render(<MobileMenu sections={[{ id: 'experiments', title: 'Experiments' }]} />);
  const hrefs = screen.getAllByRole('link').map(a => a.getAttribute('href'));
  expect(hrefs).toContain('/experiments/blog');
  expect(hrefs).not.toContain('/experiments/results');
  expect(screen.getByText('results').closest('a')).toBeNull();
});
