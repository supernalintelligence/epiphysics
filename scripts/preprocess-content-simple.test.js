/** @jest-environment node */
// Tests the .md link step of the content preprocessor. The script loads
// ESM-only remark/rehype packages, so each case runs it in a real node process.
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const script = path.join(__dirname, 'preprocess-content-simple.js');
let docs;

function write(rel, frontmatter) {
  const file = path.join(docs, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---\n${frontmatter}\n---\n\nBody.\n`);
}

beforeAll(() => {
  docs = fs.mkdtempSync(path.join(os.tmpdir(), 'preprocess-links-'));
  write('theory/index.md', 'title: Theory');
  write('theory/a.md', 'title: A');
  write('theory/draft.md', 'title: Draft\ndraft: true');
  write('theory/no-title.md', 'description: no title, so not published');
  write('research/b c.md', 'title: B C');
});

afterAll(() => fs.rmSync(docs, { recursive: true, force: true }));

/** Renders one markdown line as if it were docs/theory/src.md. */
function render(markdown) {
  const code = `
    const m = require(${JSON.stringify(script)});
    m.collectPublishedRoutes(${JSON.stringify(docs)});
    m.markdownToHtml(${JSON.stringify(markdown)}, 'theory/src.md').then(h => process.stdout.write(h));`;
  return execFileSync(process.execPath, ['-e', code], { encoding: 'utf8' });
}

describe('preprocessor .md links', () => {
  it('points a link to a published page at its route', () => {
    expect(render('[A page](./a.md)')).toContain('<a href="/theory/a">A page</a>');
  });

  it('removes the link to a draft and keeps the words', () => {
    const html = render('See [the draft](./draft.md) here.');
    expect(html).not.toContain('<a');
    expect(html).toContain('See the draft here.');
  });

  it('removes the link to a missing file or a file without a title and keeps the words', () => {
    const html = render('[Gone](./missing.md) and [Untitled](./no-title.md)');
    expect(html).not.toContain('<a');
    expect(html).toContain('Gone and Untitled');
  });

  it('keeps the fragment of a link with an anchor', () => {
    expect(render('[Part](./a.md#open-question-2)')).toContain('<a href="/theory/a#open-question-2">Part</a>');
  });

  it('points a link to an index file at its folder route', () => {
    expect(render('[Theory](./index.md)')).toContain('<a href="/theory">Theory</a>');
  });

  it('resolves an absolute path from the docs root', () => {
    expect(render('[A page](/theory/a.md)')).toContain('<a href="/theory/a">A page</a>');
    expect(render('[Gone](/theory/missing.md)')).not.toContain('<a');
  });

  it('decodes a percent-encoded address before the lookup', () => {
    expect(render('[B C](../research/b%20c.md)')).toContain('<a href="/research/b%20c">B C</a>');
  });

  it('leaves external links alone', () => {
    expect(render('[Ext](https://example.org/x.md)')).toContain('<a href="https://example.org/x.md">Ext</a>');
  });
});

describe('preprocessor raw HTML', () => {
  it('keeps text on the last line of a raw HTML block', () => {
    const html = render('<div>\nHello\n\n<b>x</b> more');
    expect(html).toContain('Hello');
    expect(html).toContain('<b>x</b> more');
  });
});
