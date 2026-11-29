import React from 'react';
import { readFileSync } from 'fs';
import { join } from 'path';
import yaml from 'js-yaml';
import { render, screen } from '@testing-library/react';
// React's server-only cache() is absent in the jsdom build of React.
jest.mock('react', () => ({ ...jest.requireActual('react'), cache: (fn: unknown) => fn }));

import Footer from './Footer';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '@/lib/server/config';

const yamlConfig = yaml.load(
  readFileSync(join(process.cwd(), 'docs', 'site.config.yaml'), 'utf8'),
) as SiteConfig;

// Server-rendered pages cannot read docs/** (excluded from the bundle in
// next.config.js), so they get DEFAULT_SITE_CONFIG. Both configs must give the
// footer the same addresses.
describe.each([
  ['docs/site.config.yaml (prerendered pages)', yamlConfig],
  ['built-in fallback (server-rendered pages)', DEFAULT_SITE_CONFIG],
])('Footer social icons with %s', (_name, config) => {
  it('shows Twitter, GitHub and LinkedIn, each with a real address', () => {
    const { container } = render(<Footer config={config} />);
    const icon = (label: string) => container.querySelector(`a[aria-label="${label}"]`);
    expect(icon('Twitter')).toHaveAttribute('href', 'https://x.com/ian_derrington');
    expect(icon('GitHub')).toHaveAttribute('href', 'https://github.com/supernalintelligence/epiphysics');
    expect(icon('LinkedIn')).toHaveAttribute('href', 'https://www.linkedin.com/in/ian-derrington');
    expect(container.querySelectorAll('a[aria-label]')).toHaveLength(3);
  });

  it('has no Bluesky or Threads icon', () => {
    render(<Footer config={config} />);
    expect(screen.queryByRole('link', { name: 'Bluesky' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Threads' })).toBeNull();
  });

  it('keeps the RSS copy button', () => {
    render(<Footer config={config} />);
    expect(screen.getByRole('button', { name: 'Copy RSS Feed URL' })).toBeInTheDocument();
  });
});

it('fallback social addresses match docs/site.config.yaml', () => {
  expect(DEFAULT_SITE_CONFIG.author.social).toEqual(yamlConfig.author.social);
});
