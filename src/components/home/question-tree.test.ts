import fs from 'fs';
import path from 'path';
import { questionTree, rootQuestion } from './question-tree';

// The same rule that rehype-slug uses for heading ids: lower case, no punctuation, spaces become hyphens.
const slug = (heading: string) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '').replace(/ /g, '-');

const docs = path.join(process.cwd(), 'docs');
const index = fs.readFileSync(path.join(docs, 'applications/index.md'), 'utf8');
const branches = questionTree.flatMap(group => group.branches);
const leaves = branches.flatMap(branch => branch.leaves);

describe('question tree', () => {
  it('shows the same groups, branches and cases, in the same order, as the applications page', () => {
    expect(index).toContain(`**${rootQuestion}**`);
    const page = index.split('\n').flatMap(line => {
      const heading = line.match(/^#{2,3} (.+)$/)?.[1];
      const row = line.match(/^\| (When .+?) \|/)?.[1];
      return heading ?? row ?? [];
    });
    const tree = questionTree.flatMap(group => [group.title, ...group.branches.flatMap(branch => [branch.question, ...branch.leaves.map(leaf => leaf.question)])]);
    expect(page.slice(page.indexOf(questionTree[0].title), page.indexOf('Not placed yet'))).toEqual(tree);
  });

  it('sends each case to the same section as the applications page', () => {
    leaves.forEach(leaf => {
      const row = index.split('\n').find(line => line.startsWith(`| ${leaf.question} |`))!;
      const target = row.match(/\]\(([^)]+)\)/)?.[1];
      if (!leaf.href) expect(target).toBeUndefined();
      else expect(path.posix.join('/applications', target!).replace('.md', '')).toBe(leaf.href);
    });
  });

  it('gives each case the same state as the applications page', () => {
    leaves.forEach(leaf => {
      const row = index.split('\n').find(line => line.startsWith(`| ${leaf.question} |`))!;
      const state = row.split('|')[3].trim();
      expect(leaf.href ? leaf.status ?? 'Draft, not tested' : 'Planned').toBe(state);
      if (!leaf.href) expect(leaf.status).toBe('Planned, no page yet');
    });
  });

  it('keeps every topic and blog link of the applications page', () => {
    ['Entropy in the Household', 'The Cost of Owning Things', 'Robustness vs. Assembly Cost', 'Future Cost of Decisions',
      'Unshared Knowledge as Waste Heat', 'Efficiency Limits for Organizations', 'Companies as Auto-Causal Entities',
      'Costly Signaling and Adversarial Coupling', 'Intelligent Organizations as Meta-Entities', 'Belief Dynamics and Persuasion',
      'Power Structure Dynamics', 'AI Scaling Laws as Thermodynamics', 'Decision and Trajectory', 'Digital Entities and AI Consciousness',
      'Perverse Incentives as Field Distortion', 'Moloch as Turbulent Attractor', 'Civilizational Phase Transitions', 'The Existential Imperative',
    ].forEach(topic => expect(index).toContain(`**${topic}**`));
    expect(index.match(/\]\(https:\/\/www\.ian\.ceo/g)).toHaveLength(34);
  });

  it('links only to sections that exist on published pages', () => {
    const hrefs = leaves.flatMap(leaf => [leaf.href, ...(leaf.more?.links.map(link => link.href) ?? [])]).filter(Boolean) as string[];
    hrefs.forEach(href => {
      const file = path.join(docs, `${href.split('#')[0]}.md`);
      expect(fs.existsSync(file)).toBe(true);
      const text = fs.readFileSync(file, 'utf8');
      expect(text).not.toMatch(/^draft: true/m);
      const anchor = href.split('#')[1];
      if (!anchor) return;
      const ids = Array.from(text.matchAll(/^#{1,6} (.+)$/gm), match => slug(match[1]));
      expect(ids).toContain(anchor);
    });
  });

  it('asks a question at every level, and a case is never alone under its branch', () => {
    [...branches, ...leaves].forEach(item => expect(item.question).toMatch(/^When .+\?$/));
    branches.forEach(branch => expect(branch.leaves.length).toBeGreaterThanOrEqual(2));
    expect(new Set([...branches, ...leaves].map(item => item.id)).size).toBe(branches.length + leaves.length);
  });
});
