#!/usr/bin/env node

/**
 * Pre-process all markdown content at build time
 * Simplified version that doesn't rely on TypeScript imports
 * Outputs to public/content-data.json for runtime access without bundling docs/
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { unified } = require('unified');
// Fix ESM/CommonJS compatibility by using .default fallback
const remarkParse = require('remark-parse').default || require('remark-parse');
const remarkRehype = require('remark-rehype').default || require('remark-rehype');
const rehypeRaw = require('rehype-raw').default || require('rehype-raw');
const rehypeStringify = require('rehype-stringify').default || require('rehype-stringify');
const remarkGfm = require('remark-gfm').default || require('remark-gfm');
const remarkMath = require('remark-math').default || require('remark-math');
const rehypeKatex = require('rehype-katex').default || require('rehype-katex');
const rehypeSlug = require('rehype-slug').default || require('rehype-slug');

const DOCS_DIR = path.join(process.cwd(), 'docs');
const OUTPUT_FILE = path.join(process.cwd(), 'public', 'content-data.json');

// Walk AST tree to find nodes of a given type
function walkTree(node, type, callback) {
  if (node.type === type) callback(node);
  if (node.children) {
    for (const child of node.children) {
      walkTree(child, type, callback);
    }
  }
}

// Routes of every page the site publishes (a title and not a draft, the same
// test processMarkdownFile applies). Filled by collectPublishedRoutes() before
// any file is rendered, so a link can be checked against it.
const publishedRoutes = new Set();

// Remark plugin to resolve relative .md links to absolute route paths.
// A link to a page the site does not publish (a draft, a file without a title,
// or a file that does not exist) would lead to a 404, so its link markup is
// removed and its visible words are kept. The markdown source keeps the link,
// which still works when the file is read in the repository.
function remarkResolveMdLinks(options) {
  const { relativePath } = options;
  // Get the directory of the current file relative to docs/
  const currentDir = path.dirname(relativePath).replace(/\\/g, '/');

  // Returns the nodes that replace this link: the link itself, or its
  // children when the target page is not published.
  function resolveLink(node) {
    if (!node.url || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(node.url)) return [node];
    const match = node.url.match(/^([^#?]+\.mdx?)((?:[?#].*)?)$/i);
    if (!match) return [node];
    const [, encodedTarget, suffix] = match;
    // Markdown keeps percent-encoding (my%20note.md); file names do not.
    let target;
    try { target = decodeURIComponent(encodedTarget); } catch { target = encodedTarget; }
    // Resolve the relative path against the current file's directory
    const resolved = (target.startsWith('/') ? target.slice(1) : path.posix.join(currentDir, target))
      .replace(/\.(md|mdx)$/i, '')
      .replace(/\/index$/, '');
    if (publishedRoutes.size > 0 && !publishedRoutes.has(resolved)) return node.children || [];
    // Make it absolute for the browser
    node.url = encodeURI('/' + resolved) + suffix;
    return [node];
  }

  function visit(parent) {
    if (!parent.children) return;
    parent.children = parent.children.flatMap(child => {
      if (child.type === 'link') {
        const replacement = resolveLink(child);
        replacement.forEach(visit);
        return replacement;
      }
      visit(child);
      return [child];
    });
  }

  return (tree) => visit(tree);
}

function collectPublishedRoutes(dir, basePath = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.join(basePath, entry.name);
    if (entry.isDirectory()) {
      collectPublishedRoutes(fullPath, relativePath);
    } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
      try {
        const { data } = matter(fs.readFileSync(fullPath, 'utf8'));
        if (data.title && data.draft !== true) publishedRoutes.add(generateSlug(relativePath));
      } catch {
        // processMarkdownFile skips a file it cannot parse, so it is not published
      }
    }
  }
}

// Rehype plugin to resolve relative image sources to absolute /docs/ URLs.
// Images are served from public/docs/, so a path relative to the markdown file
// does not resolve against the page URL in the browser.
function rehypeResolveImageSrc(options) {
  const { relativePath } = options;
  const currentDir = path.dirname(relativePath).replace(/\\/g, '/');

  return (tree) => {
    walkTree(tree, 'element', (node) => {
      const src = node.tagName === 'img' ? node.properties?.src : undefined;
      // Leave URLs with a scheme, root-absolute paths and fragments untouched
      if (!src || /^([a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) return;
      node.properties.src = path.posix.join('/docs', currentDir, src);
    });
  };
}

// Remark plugin to process Mermaid code blocks into renderable divs
function remarkProcessMermaid() {
  return (tree) => {
    walkTree(tree, 'code', (node) => {
      if (node.lang === 'mermaid') {
        node.type = 'html';
        node.value = `<div data-mermaid="${encodeURIComponent(node.value)}"></div>`;
      }
    });
  };
}

// Remark plugin to process sidenotes: > [!sidenote] blockquotes → div[data-sidenote]
function remarkProcessSidenotes() {
  return (tree) => {
    let counter = 0;
    walkTree(tree, 'blockquote', (node) => {
      if (node.children && node.children.length > 0) {
        const firstChild = node.children[0];
        if (
          firstChild &&
          firstChild.type === 'paragraph' &&
          firstChild.children &&
          firstChild.children.length > 0 &&
          firstChild.children[0].type === 'text'
        ) {
          const text = firstChild.children[0].value;
          const match = text.match(/^\[!sidenote\]/i);
          if (match) {
            counter++;
            // Remove the [!sidenote] prefix
            firstChild.children[0].value = text.replace(/^\[!sidenote\]\s*/i, '');
            if (firstChild.children[0].value === '') {
              firstChild.children.shift();
            }
            if (firstChild.children.length === 0) {
              node.children.shift();
            }
            // Convert blockquote to div with sidenote data attributes
            node.data = node.data || {};
            node.data.hName = 'div';
            node.data.hProperties = node.data.hProperties || {};
            node.data.hProperties.dataSidenote = 'true';
            node.data.hProperties.dataSidenoteId = `sn-${counter}`;
          }
        }
      }
    });
  };
}

// Simple markdown to HTML converter
async function markdownToHtml(markdown, relativePath) {
  try {
    const result = await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkMath)
      .use(remarkProcessMermaid)
      .use(remarkProcessSidenotes)
      .use(remarkResolveMdLinks, { relativePath: relativePath || '' })
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeRaw)
      .use(rehypeResolveImageSrc, { relativePath: relativePath || '' })
      // Skip rehypeSanitize - this is our own trusted content
      .use(rehypeSlug)
      .use(rehypeKatex)
      .use(rehypeStringify)
      .process(markdown);

    return String(result);
  } catch (error) {
    console.error('Error converting markdown:', error);
    return '';
  }
}

// Generate excerpt from markdown
function generateExcerpt(markdown, maxLength = 160) {
  const text = markdown
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/```[\s\S]*?```/g, '')
    .trim();

  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

// Generate slug from file path
function generateSlug(filePath) {
  return filePath
    .replace(/\.(md|mdx)$/i, '')
    .replace(/\\/g, '/')
    .replace(/^\//, '')
    .replace(/\/index$/, '');
}

// Process a single markdown file
async function processMarkdownFile(filePath, relativePath) {
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data: frontmatter, content: markdownContent } = matter(fileContents);

    // Skip if no title
    if (!frontmatter.title) {
      console.log(`  ⚠️  Skipping ${relativePath} (no title)`);
      return null;
    }

    // Skip drafts
    if (frontmatter.draft === true) {
      console.log(`  📝 Skipping ${relativePath} (draft)`);
      return null;
    }

    // Generate excerpt
    const excerpt = frontmatter.description || frontmatter.excerpt || generateExcerpt(markdownContent);

    // Process markdown to HTML (pass relativePath for link resolution)
    const html = await markdownToHtml(markdownContent, relativePath);

    // Generate slug
    const slug = generateSlug(relativePath);
    const isIndex = filePath.endsWith('index.md') || filePath.endsWith('index.mdx') ||
                   slug.endsWith('/index') || slug === 'index';

    // Get path segments
    const pathSegments = slug.split('/').filter(Boolean);
    const normalizedSlug = isIndex ? slug.replace(/\/index$/, '') : slug;

    // Create search text
    const searchText = markdownContent
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/```[\s\S]*?```/g, '')
      .trim()
      .toLowerCase()
      .substring(0, 500);

    console.log(`  ✓ Processed ${relativePath}`);

    return {
      slug: normalizedSlug,
      isIndex,
      path: pathSegments,
      metadata: {
        ...frontmatter,
        date: frontmatter.date ? new Date(frontmatter.date).toISOString() : null,
        lastModified: frontmatter.lastModified ? new Date(frontmatter.lastModified).toISOString() : null,
      },
      html,
      excerpt,
      searchText
    };
  } catch (error) {
    console.error(`  ❌ Error processing ${relativePath}:`, error.message);
    return null;
  }
}

// Process directory recursively
async function processDirectory(dir, basePath = '') {
  const results = [];

  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relativePath = path.join(basePath, entry.name);

      if (entry.isDirectory()) {
        const subdirResults = await processDirectory(fullPath, relativePath);
        results.push(...subdirResults);
      } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
        const post = await processMarkdownFile(fullPath, relativePath);
        if (post) {
          results.push(post);
        }
      }
    }
  } catch (error) {
    console.error(`  ❌ Error reading directory ${dir}:`, error.message);
  }

  return results;
}

async function main() {
  console.log('📚 Pre-processing markdown content with HTML rendering...\n');

  if (!fs.existsSync(DOCS_DIR)) {
    console.error('❌ Error: docs/ directory not found');
    process.exit(1);
  }

  // Ensure public directory exists
  const publicDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Record which pages are published, so links to other pages can be checked
  collectPublishedRoutes(DOCS_DIR);

  // Process all markdown files
  const allContent = await processDirectory(DOCS_DIR);

  // Sort by date (newest first)
  allContent.sort((a, b) => {
    const dateA = a.metadata.date ? new Date(a.metadata.date).getTime() : 0;
    const dateB = b.metadata.date ? new Date(b.metadata.date).getTime() : 0;
    return dateB - dateA;
  });

  // Write to output file
  const output = {
    generatedAt: new Date().toISOString(),
    contentCount: allContent.length,
    content: allContent
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output), 'utf8');

  const sizeInMB = (fs.statSync(OUTPUT_FILE).size / 1024 / 1024).toFixed(2);

  console.log(`\n✅ Pre-processing complete!`);
  console.log(`   Processed: ${allContent.length} content items`);
  console.log(`   Output: ${path.relative(process.cwd(), OUTPUT_FILE)}`);
  console.log(`   Size: ${sizeInMB} MB`);
  console.log(`\nNote: This JSON file will be served as a static asset, not bundled into functions.\n`);
}

// Exported for tests (scripts/preprocess-content-simple.test.js).
module.exports = { markdownToHtml, collectPublishedRoutes, publishedRoutes };

if (require.main === module) {
  main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}
