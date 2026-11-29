import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('./SafeImage', () => ({ __esModule: true, default: () => null }));
jest.mock('./SocialShare', () => ({ __esModule: true, default: () => null }));
jest.mock('@/lib/content/markdown', () => ({ markdownToHtml: async (s: string) => s }));

import FolderCard from './FolderCard';

const post = (slug: string, title: string) => ({ slug, metadata: { title }, excerpt: '' }) as any;

describe('FolderCard', () => {
  it('links a folder that has an index page', () => {
    render(<FolderCard section="experiments" defaultImage="/x.png"
      item={{ slug: 'blog', fullSlug: 'experiments/blog', posts: [post('experiments/blog/a', 'A')], indexPost: post('experiments/blog', 'Blog') }} />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/experiments/blog');
    expect(screen.getByText('→')).toBeInTheDocument();
  });

  it('shows a folder without an index page by name, without a link', () => {
    render(<FolderCard section="experiments" defaultImage="/x.png"
      item={{ slug: 'results', fullSlug: 'experiments/results', posts: [post('experiments/results/a', 'A')] }} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText('Results')).toBeInTheDocument();
    expect(screen.getByText('Browse 1 post')).toBeInTheDocument();
    expect(screen.queryByText('→')).toBeNull();
  });
});
