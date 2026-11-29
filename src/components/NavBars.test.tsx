import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

jest.mock('lucide-react', () => ({ __esModule: true, ChevronLeft: () => null, ChevronRight: () => null, ChevronDown: () => null }));

import NavBars from './NavBars';

beforeAll(() => {
  window.matchMedia = ((query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) as any;
});

// "results" is a folder without an index page, so /experiments/results is a 404.
const chapters = [
  { href: '/experiments/blog', title: 'Blog' },
  { href: '/experiments/results', title: 'results', noPage: true },
  { href: '/experiments/representation-comparison', title: 'Representation comparison' },
];

describe('NavBars chapters', () => {
  it('skips a folder without a page in the previous and next arrows', () => {
    const { container, unmount } = render(<NavBars chapters={chapters} currentChapterHref="/experiments/blog" currentChapterTitle="Blog" />);
    expect(container.querySelector('a[title="results"]')).toBeNull();
    expect(container.querySelector('a[title="Representation comparison"]')).toHaveAttribute('href', '/experiments/representation-comparison');
    unmount();
    const other = render(<NavBars chapters={chapters} currentChapterHref="/experiments/representation-comparison" currentChapterTitle="Representation comparison" />);
    expect(other.container.querySelector('a[title="Blog"]')).toHaveAttribute('href', '/experiments/blog');
  });

  it('lists a folder without a page by name, without a link', () => {
    render(<NavBars chapters={chapters} currentChapterHref="/experiments/blog" currentChapterTitle="Blog" />);
    fireEvent.click(screen.getByRole('button', { name: /Blog/ }));
    expect(screen.getByText('results').closest('a')).toBeNull();
    const hrefs = screen.getAllByRole('link').map(a => a.getAttribute('href'));
    expect(hrefs).toContain('/experiments/representation-comparison');
    expect(hrefs).not.toContain('/experiments/results');
  });
});
