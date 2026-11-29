import React from 'react';

// The deployed server does not bundle docs/, so the root .pages config reads as null there.
jest.mock('@/lib/content/pages-config', () => ({ getRootPagesConfig: jest.fn(async () => null) }));
// Content folders arrive in scan order, including folders that are not site sections.
jest.mock('@/lib/content', () => ({
  getCachedSections: jest.fn(async () => ['experiments', 'research', 'planning', 'theory', 'applications']
    .map(id => ({ id, name: id.charAt(0).toUpperCase() + id.slice(1) }))),
}));
jest.mock('@/lib/server/config', () => ({ loadSiteConfig: () => ({ site: { url: 'https://epiphysics.xyz' } }) }));
jest.mock('@/components/PageLayout', () => ({ __esModule: true, default: function PageLayout() { return null; } }));
jest.mock('@/app/providers', () => ({ Providers: ({ children }: { children: React.ReactNode }) => children }));
jest.mock('@/components/Analytics', () => ({ Analytics: () => null }));
jest.mock('@/components/seo', () => ({ PersonSchema: () => null, WebSiteSchema: () => null }));
jest.mock('@/components/TTSInitializer', () => ({ __esModule: true, default: () => null }));
jest.mock('@/components/SiteResume', () => ({ __esModule: true, default: () => null }));

import RootLayout from './layout';
import PageLayout from '@/components/PageLayout';

function findProps(node: unknown, type: unknown): Record<string, unknown> | null {
  if (!node || typeof node !== 'object') return null;
  const el = node as { type?: unknown; props?: { children?: unknown } & Record<string, unknown> };
  if (el.type === type) return el.props ?? null;
  const children = el.props?.children;
  for (const child of Array.isArray(children) ? children : [children]) {
    const found = findProps(child, type);
    if (found) return found;
  }
  return null;
}

describe('RootLayout header tabs', () => {
  it('passes the four sections in fixed order when the .pages config is missing at runtime', async () => {
    const tree = await RootLayout({ children: null });
    const props = findProps(tree, PageLayout);
    expect(props).not.toBeNull();
    expect((props!.sections as Array<{ id: string }>).map(s => s.id)).toEqual(['theory', 'applications', 'research', 'experiments']);
  });
});
