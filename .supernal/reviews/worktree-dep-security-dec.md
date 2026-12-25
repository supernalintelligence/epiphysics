---
task: TASK-rapid-osprey-woodland
branch: worktree-dep-security-dec
reviewed_patch_id: 3e3f4e01a352b20ccbbfa703daedfccabf315195
reviewer_model: opus
reviewer_agent_id: a7a1849ffd5df0b61
reviewer_output_sha256: 36080f655f190a12054af710f7aaf880b08d99b843c4c65a686a200ab394eb12
author_session_id: "d33a9e42-d891-4899-b79d-bf0c05ec111e"
verdict: fixed
findings: { critical: 0, high: 0, medium: 2, low: 1 }
resolved: { fixed: 3, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 4, lines: 412 }
review_scope: full
---
## Conclusion
Ready to land: yes
The reviewer read 93ddf0a in full and read c11ccfe. The fix for its first finding is dece6c4, which no reviewer has read.

## Checks run, and what each covered
On an installed copy of the final lock file: all 24 test files pass (147 tests), next build completes, and npm audit --audit-level=high passes with 11 low findings left. The type errors were the same 37 as before the update, and lint was clean, both at 93ddf0a.
All 186 docs pages were rendered with the old and the new packages. The text and tags are identical; only blank lines next to table tags differ.
Eight main pages of the build at 93ddf0a returned 200, and six were looked at.

## Not verified
The Node version set in the Vercel project, and rendered mermaid diagrams. React error 418 shows on some loads of /theory and /research; the live site shows it too, so it is older than this change.

## Findings
- [medium] [fixed] parse5 8 with hast-util-raw 9.1.0 crashed on raw HTML that ends in text. Reproduced. hast-util-raw 9.2.2 is made for parse5 8 and keeps the text; a test covers it.
- [medium] [fixed] Jest could not load the ES module packages. Fixed in c11ccfe.
- [low] [fixed] The first commit message left out the forced parse5 version. The last one names it.

## Reviewer report
**Verdict:** two real findings. One is a silent content-loss trap in the forced parse5 version; no current page hits it. The other is a test break that a later commit, c11ccfe, addresses. I found nothing that breaks the site as its content stands today.

**Scope:** I reviewed 93ddf0a (package.json and package-lock.json). While I worked, c11ccfe (jest.config.js) landed on top, so I read that too. I ran no tests, builds or package code. Finding 1 comes from reading the source, not from running it.

## Findings

### 1. MEDIUM: forced parse5 8.1.1 breaks `hast-util-raw` 9.1.0
This would be high if any doc contained the pattern below. It affects package.json, override `"parse5@>=7.0.0 <8.1.1": "8.1.1"`.

`hast-util-raw` (used by `rehype-raw`) declares parse5 `^7.0.0` and drives parse5's private tokenizer fields directly. Module format and exports are fine; the private internals changed.

**Mechanism**
- **7.3.0:** text is added to `currentCharacterToken.chars` one character at a time (`_emitCodePoint` calls `_appendCharToCurrentCharacterToken`).
- **8.1.1:** the token starts with `chars: ''`. The text stays pending in `runStart`/`runEnd` until `_flushRun()` runs (parse5/dist/tokenizer/index.js lines 462-475, 531-565 and 689-700).
- `hast-util-raw`'s `resetTokenizer` reads `currentCharacterToken` directly, never calls `_flushRun`, and never resets `runStart`/`runEnd`.

**Input that breaks:** a raw HTML block whose last line ends in text, not in a tag.
```
<div>
Hello

<b>x</b> more
```
- "Hello" is dropped silently.
- The next raw node that starts with a tag calls `_createStartTagToken`, then `_flushRun('')`. Both `currentToken` and `currentCharacterToken` are null, so it throws a TypeError at line 540.
- In scripts/preprocess-content-simple.js, `markdownToHtml` catches the error and returns `''`. That page would publish blank while the build still passes.
- src/lib/content/markdown.ts uses the same `rehypeRaw` step.
- `<details><summary>…</summary>` followed by text and a blank line is a common way to hit this.

**Exposure today:** none found.
- A regex scan of the 186 .md files under docs found no line that starts with an HTML tag, so no raw HTML blocks.
- Inline tags and the generated mermaid `<div …></div>` end in a tag, so they are safe.
- In the trial's generated content-data.json, no page has empty html.

**Smallest fix:** in both pipelines, before `rehypeRaw`, append `<!---->` to any `html` node whose value does not end in `>`. Starting a comment token forces the flush. Add the input above as a case in scripts/preprocess-content-simple.test.js. Run that case first to confirm the finding.

**Alternative:** pin parse5 7.3.0 under `hast-util-raw` only. That probably brings the audit finding back and fails the pre-push audit gate. I did not check whether a newer `hast-util-raw` supports parse5 8.

### 2. MEDIUM at 93ddf0a, apparently fixed by c11ccfe: CommonJS code requires an ESM-only package under Jest
- **Break:** `html-react-parser/lib/index.js` line 14 and `lib/dom-to-react.js` line 8 call `require("domhandler")`. domhandler 6.0.1 is ESM-only, and Jest 29 cannot load it untransformed.
- **Evidence:** scratchpad/jest-dep.log shows 2 of 24 suites failing with "Cannot use import statement outside a module": CollectionTTSContent.test.tsx and CollectionDisplay.test.tsx. The other 22 suites passed (131 tests).
- **Impact:** the pre-push hook has `test_suite` enabled, so 93ddf0a alone would fail it.
- **Fix in c11ccfe:** it reads correctly. next/jest does put its own `/node_modules/` ignore rule first, as its message says, and the new list covers the ESM packages involved. I saw no test log from after that commit.
- **Action:** run the full suite at c11ccfe before pushing, and push both commits together.

### 3. LOW: the commit message leaves out part of the change
The six versions it names match the lock file. It does not mention:
- `@typescript-eslint/*` 8.59.3 to 8.77.0
- nested minimatch 11.0.9 to 11.0.23 and brace-expansion 5.1.0 to 5.1.6
- major bumps to htmlparser2 (10 to 12), html-dom-parser (5 to 8), domhandler (5 to 6) and entities (7 to 8)
- that parse5 is forced outside the `^7` range declared by `hast-util-raw`, `hast-util-from-html` and `jsdom`

"semver 6.3.2" covers only the nested 6.x copies; the top-level copy is 7.8.6. No code fix is needed. A line about parse5 would help the next reader.

## Checked and found sound
- **Lock file:** every non-link entry resolves to registry.npmjs.org and has an integrity hash. The trial's package.json and lock file were identical to the branch, and installed versions match the lock.
- **New packages:** only three new paths, all nested under html-react-parser: style-to-js 2.0.2, style-to-object 2.0.2 and inline-style-parser 0.2.9. Four packages have install scripts (esbuild, fsevents, puppeteer, unrs-resolver); none is among the changed packages.
- **Node versions:** the changed packages need at most Node 20.19. The highest I saw anywhere is lighthouse at 22.19, equal to the stated floor. `require()` of an ES module works unflagged from 22.12, so jsdom 26's `require("parse5")` loads.
- **jsdom 26 with parse5 8:** its tree adapter has the methods I compared against parse5 8's calls, and the 22 passing suites use jsdom.
- **domutils 4:** its only dependent is htmlparser2 12, which asks for `^4.0.2`. No older dependent is forced onto it.
- **html-react-parser 6:** accepts React 18, still exports `htmlToDOM` and `Element`, and still uses node type `tag`. `hasLevelOneHeading` still works, including its `template` skip. html-dom-parser's CommonJS build bundles its own copies of domhandler and htmlparser2, which npm audit will not see.
- **dompurify 3.5.2:** no file in src or scripts imports dompurify or isomorphic-dompurify. It reaches the site through mermaid, which uses the default import, `sanitize` and `addHook`. SafeHTML.tsx does not sanitize; it assigns `innerHTML` directly, as before this change.
- **Build:** build2.log shows a completed Next.js build with 18 of 18 static pages.

## Not checked
- The audit claims ("passes", "11 low findings are left"); I did not run npm audit.
- Whether integrity hashes match the live registry.
- DOMPurify's sanitizing rules line by line between versions, and rendered mermaid output.
- The Node version set in the Vercel project.
- Old against new HTML page by page. The branch's content-data.json has 43 entries and the trial's has 72, so it is not a clean baseline.
- The parse5 8 parser rewrite beyond the parts `hast-util-raw` and jsdom touch.
