import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { MORE_LINKS, orderPrimarySections, PRIMARY_SECTION_IDS, SECTION_HINTS, START_LINK } from './navigation';

describe('site navigation', () => {
  it('matches the nav list in docs/.pages, so the tabs do not depend on runtime file access', () => {
    const pages = yaml.load(fs.readFileSync(path.join(process.cwd(), 'docs', '.pages'), 'utf8')) as { nav: string[] };
    expect([...PRIMARY_SECTION_IDS]).toEqual(pages.nav);
  });

  it('keeps only primary sections in a fixed order, whatever order the content folders arrive in', () => {
    const scanned = ['experiments', 'research', 'planning', 'theory', 'applications'].map(id => ({ id, title: id }));
    expect(orderPrimarySections(scanned).map(s => s.id)).toEqual(['theory', 'applications', 'research', 'experiments']);
  });

  it('gives every primary section a plain-words hint', () => {
    PRIMARY_SECTION_IDS.forEach(id => expect(SECTION_HINTS[id]).toBeTruthy());
  });

  it('keeps the non-section pages reachable', () => {
    const hrefs = [START_LINK, ...MORE_LINKS].map(l => l.href);
    expect(hrefs).toEqual(expect.arrayContaining(['/overview', '/research-map', '/observatory', '/about', 'https://github.com/supernalintelligence/epiphysics']));
  });
});
