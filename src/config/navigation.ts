/**
 * Site navigation, defined in code so every page shows the same tabs.
 *
 * The root layout used to read the tab order from docs/.pages at request
 * time. docs/** is excluded from the server bundle (next.config.js), so on
 * dynamically rendered pages the file was missing and the header fell back to
 * every content folder in arbitrary order (Planning appeared, the order
 * changed, and the Planning tab led to a 404). PRIMARY_SECTION_IDS must match the `nav` list in docs/.pages; a
 * test enforces that.
 */

export const PRIMARY_SECTION_IDS = ['theory', 'applications', 'research', 'experiments'] as const;

/** One short plain-words hint per tab, shown in the mobile menu and as a tooltip. */
export const SECTION_HINTS: Record<string, string> = {
  theory: 'The mathematical ideas',
  applications: 'The ideas tried on real domains',
  research: 'Papers, notes and proofs',
  experiments: 'Tests, plans and results',
};

export interface NavLink {
  href: string;
  title: string;
  hint?: string;
  external?: boolean;
}

/** The first stop for a new visitor. Shown before the section tabs. */
export const START_LINK: NavLink = { href: '/overview', title: 'Start here', hint: 'A five-step introduction' };

/** Pages outside the four sections. Listed in the mobile menu and the footer. */
export const MORE_LINKS: NavLink[] = [
  { href: '/research-map', title: 'Research map', hint: 'Claims, sources and next tests' },
  { href: '/observatory', title: 'Forecast example', hint: 'A synthetic forecast record' },
  { href: '/about', title: 'About' },
  { href: 'https://github.com/supernalintelligence/epiphysics', title: 'GitHub', external: true },
];

/** Keep only the primary sections, in PRIMARY_SECTION_IDS order. */
export function orderPrimarySections<T extends { id: string }>(sections: T[], order: readonly string[] = PRIMARY_SECTION_IDS): T[] {
  return order
    .map(id => sections.find(s => s.id === id || s.id === `${id}.md`))
    .filter((s): s is T => s !== undefined);
}
