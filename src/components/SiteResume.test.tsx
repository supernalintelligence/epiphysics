import React from 'react';
import { render } from '@testing-library/react';
import SiteResume from './SiteResume';

const mockReplace = jest.fn(), mockRouter = { replace: mockReplace };
jest.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => mockRouter }));

beforeEach(() => { mockReplace.mockClear(); document.cookie = 'ep_last_path=%2Foverview; path=/'; });

it('takes a returning visitor who opens the home page to the last page read', () => {
  window.history.replaceState(null, '', '/');
  render(<SiteResume />);
  expect(mockReplace).toHaveBeenCalledWith('/overview');
});

it('leaves a visitor who followed a link to a part of the home page where they are', () => {
  window.history.replaceState(null, '', '/#survive');
  render(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled();
});
