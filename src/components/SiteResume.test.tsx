import React from 'react';
import { act, render } from '@testing-library/react';
import SiteResume from './SiteResume';
import NotFound from '@/app/not-found';

let mockPath = '/';
const mockReplace = jest.fn((to: string) => { mockPath = to; window.history.replaceState(null, '', to); }), mockRouter = { replace: mockReplace };
jest.mock('next/navigation', () => ({ usePathname: () => mockPath, useRouter: () => mockRouter }));

let tall: number;
const cookie = (name: string) => document.cookie.match(new RegExp(`${name}=([^;]*)`))?.[1];
const forget = () => ['ep_last_path', 'ep_last_scroll'].forEach(n => { document.cookie = `${n}=; path=/; max-age=0`; });
const left = (path: string, scroll: number) => { document.cookie = `ep_last_path=${encodeURIComponent(path)}; path=/`; document.cookie = `ep_last_scroll=${scroll}; path=/`; };
const at = (path: string, hash = '') => { mockPath = path; window.history.replaceState(null, '', path + hash); };
const scroll = (top: number) => { Object.assign(window, { scrollY: Math.min(top, tall) }); window.dispatchEvent(new Event('scroll')); };

beforeEach(() => {
  forget(); mockReplace.mockClear(); tall = 20000; Object.assign(window, { scrollY: 0 }); jest.useFakeTimers();
  window.scrollTo = ((o: ScrollToOptions) => scroll(o.top!)) as typeof window.scrollTo;
});
afterEach(() => jest.useRealTimers());

it('returns a visitor who opens the home page to the last page, at the place they left', () => {
  left('/theory', 4200); at('/');
  const { rerender } = render(<SiteResume />);
  expect(mockReplace).toHaveBeenCalledWith('/theory');
  rerender(<SiteResume />); // The router has moved to the last page.
  expect(window.scrollY).toBe(4200);
  expect([cookie('ep_last_path'), cookie('ep_last_scroll')]).toEqual(['%2Ftheory', '4200']);
});

it('returns a visitor who left partway through the story to that place in it', () => {
  left('/', 7982); at('/');
  render(<React.StrictMode><SiteResume /></React.StrictMode>);
  expect(mockReplace).not.toHaveBeenCalled(); expect(window.scrollY).toBe(7982);
});

it('starts at the top of the home page when nothing is saved, and keeps what it saves for 30 days', () => {
  const written = jest.spyOn(document, 'cookie', 'set'); at('/');
  render(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled(); expect(window.scrollY).toBe(0);
  expect(written.mock.calls.length).toBeGreaterThan(0);
  written.mock.calls.forEach(([c]) => expect(c).toContain('max-age=2592000'));
  written.mockRestore();
});

it('leaves a visitor who followed a link to a part of the page where they are', () => {
  left('/overview', 900); at('/', '#survive');
  render(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled(); expect(window.scrollY).toBe(0);
});

it('starts a page reached by a click at its top, home included', () => {
  left('/theory', 4200); at('/theory');
  const { rerender } = render(<SiteResume />);
  expect(window.scrollY).toBe(4200);
  Object.assign(window, { scrollY: 0 }); at('/');
  rerender(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled(); expect(window.scrollY).toBe(0);
  expect([cookie('ep_last_path'), cookie('ep_last_scroll')]).toEqual(['%2F', '0']);
});

it('holds the saved place while the page grows, then lets go', () => {
  left('/theory', 4200); at('/theory'); tall = 300;
  render(<React.StrictMode><SiteResume /></React.StrictMode>);
  expect(window.scrollY).toBe(300); expect(cookie('ep_last_scroll')).toBe('4200');
  tall = 20000; act(() => { jest.advanceTimersByTime(50); });
  expect(window.scrollY).toBe(4200);
  scroll(4300); // A diagram above loads, and the browser shifts the page.
  expect(cookie('ep_last_scroll')).toBe('4200');
  act(() => { jest.advanceTimersByTime(50); });
  expect(window.scrollY).toBe(4200);
  act(() => { jest.advanceTimersByTime(3100); });
  scroll(5000); act(() => { jest.advanceTimersByTime(50); });
  expect(window.scrollY).toBe(5000); expect(cookie('ep_last_scroll')).toBe('5000');
});

it.each(['wheel', 'touchstart', 'pointerdown', 'keydown', 'click'])('stops moving the page as soon as the visitor does: %s', move => {
  left('/theory', 4200); at('/theory'); tall = 300;
  render(<SiteResume />);
  const menu = document.body.appendChild(document.createElement('div')); menu.addEventListener(move, e => e.stopPropagation());
  menu.dispatchEvent(new Event(move, { bubbles: true })); menu.remove(); scroll(120); tall = 20000;
  act(() => { jest.advanceTimersByTime(100); });
  expect(window.scrollY).toBe(120); expect(cookie('ep_last_scroll')).toBe('120');
});

it.each(['reload', 'back_forward'])('stays on the home page after a %s', type => {
  Object.assign(performance, { getEntriesByType: () => [{ type }] });
  left('/theory', 4200); at('/');
  render(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled();
  delete (performance as Partial<Performance>).getEntriesByType;
});

it('keeps the search in the address, and restores a place only for the same address', () => {
  at('/search', '?q=entropy'); mockPath = '/search';
  const first = render(<SiteResume />); first.unmount();
  expect(decodeURIComponent(cookie('ep_last_path')!)).toBe('/search?q=entropy');
  left('/research-map', 3000); at('/research-map', '?claim=X'); mockPath = '/research-map';
  render(<SiteResume />);
  expect(window.scrollY).toBe(0);
});

it('never returns a visitor to a page that does not exist', () => {
  left('/theory', 4200); at('/gone');
  const { unmount } = render(<><NotFound /><SiteResume /></>);
  expect(cookie('ep_last_path')).toBe('%2Ftheory'); unmount();
  left('/gone', 10); render(<><NotFound /><SiteResume /></>);
  expect(cookie('ep_last_path')).toBe('%2F');
});

it('ignores a damaged saved address', () => {
  document.cookie = 'ep_last_path=%; path=/'; at('/');
  render(<SiteResume />);
  expect(mockReplace).not.toHaveBeenCalled();
});
