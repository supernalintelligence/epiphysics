import React from 'react';
import { render, screen, within } from '@testing-library/react';

let mockPath = '/';
jest.mock('next/navigation', () => ({ usePathname: () => mockPath, useRouter: () => ({ push: jest.fn() }) }));
jest.mock('@/app/providers', () => {
  const R = jest.requireActual('react');
  return { BlogContext: R.createContext({ posts: [] }) };
});
jest.mock('@/contexts/MobileMenuContext', () => ({ useMobileMenu: () => ({ isOpen: false, toggleMenu: jest.fn(), closeMenu: jest.fn() }) }));
jest.mock('lucide-react', () => ({ __esModule: true, Search: () => null, QrCode: () => null, Menu: () => null, X: () => null, ChevronDown: () => null }));
jest.mock('qrcode.react', () => ({ QRCodeSVG: () => null }));
jest.mock('./SearchBar', () => ({ __esModule: true, default: () => null }));
jest.mock('./ThemeToggle', () => ({ __esModule: true, default: () => null }));
jest.mock('./MobileMenu', () => ({ __esModule: true, default: () => null }));

import Header from './Header';

const sections = ['theory', 'applications', 'research', 'experiments'].map(id => ({ id, title: id.charAt(0).toUpperCase() + id.slice(1) }));

describe('Header main tabs', () => {
  it('shows Start here first, linking to the introduction, then the four sections', () => {
    mockPath = '/';
    render(<Header sections={sections} />);
    const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link');
    expect(links.map(l => [l.textContent, l.getAttribute('href')])).toEqual([
      ['Start here', '/overview'], ['Theory', '/theory'], ['Applications', '/applications'], ['Research', '/research'], ['Experiments', '/experiments'],
    ]);
  });

  it('marks the current tab for assistive technology', () => {
    mockPath = '/overview';
    render(<Header sections={sections} />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Start here' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Theory' })).not.toHaveAttribute('aria-current');
  });
});
