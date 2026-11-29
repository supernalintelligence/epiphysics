import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('./SafeImage', () => ({ __esModule: true, default: () => null }));
jest.mock('./SocialShare', () => ({ __esModule: true, default: () => null }));

import FolderListView from './FolderListView';
import FolderIconView from './FolderIconView';

const post = (slug: string, title: string) => ({ slug, metadata: { title }, excerpt: '' }) as any;
// "blog" has an index page; "results" has none, so /experiments/results is a 404.
const items = [
  { slug: 'blog', fullSlug: 'experiments/blog', posts: [post('experiments/blog/a', 'A')], indexPost: post('experiments/blog', 'Blog') },
  { slug: 'results', fullSlug: 'experiments/results', posts: [post('experiments/results/a', 'A')] },
] as any;
const props = { items, section: 'experiments', getImagePath: () => '/x.png', defaultImage: '/x.png' };

describe.each([
  ['list view', FolderListView],
  ['icon view', FolderIconView],
])('%s', (_name, View) => {
  it('links a folder with an index page and shows a folder without one by name, without a link', () => {
    render(<View {...props} />);
    const hrefs = screen.getAllByRole('link').map(a => a.getAttribute('href'));
    expect(hrefs).toContain('/experiments/blog');
    expect(hrefs).not.toContain('/experiments/results');
    expect(screen.getByText('Results')).toBeInTheDocument();
  });
});
