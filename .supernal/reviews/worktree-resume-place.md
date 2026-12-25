---
task: TASK-misty-bison-prairie
branch: worktree-resume-place
reviewed_patch_id: f903c9d44abb60c14a18fadf58cf1e2931044d8b
reviewer_model: opus
reviewer_agent_id: a46405916e4d86300
reviewer_output_sha256: aa6a70dd1d17431015f97a9b8f21b157b3b5129063aa5fd5dc812543c3b254f9
author_session_id: "d33a9e42-d891-4899-b79d-bf0c05ec111e"
verdict: fixed
findings: { critical: 0, high: 0, medium: 4, low: 2 }
resolved: { fixed: 4, skipped: 0 }
skip_class: ""
skip_reason: ""
size: { files: 3, lines: 190 }
review_scope: full
---
## Conclusion
Ready to land: yes
The reviewer read 8f48562, then the fixes in 77973ae.

## Checks run, and what each covered
At the code of 77973ae: the production build passed. In Chrome, at 1440x900 and 390x844, five pages (the story, two theory pages, the overview and the research map) were left partway and opened again from the home address: each came back to the same pixel, also after three returns in a row. A missing page was not remembered, a search kept its words, and a reload of home stayed on home. After the build only the test file changed. 47 tests in the affected folders pass, and lint is clean.

## Not verified
Safari, Firefox and a real phone were not used.

## Findings
- [medium] [fixed] The move ended before content above the place had loaded, so each return drifted lower.
- [medium] [open] Safari is reported to keep a cookie written by a script for about 7 days, so a visitor there may start at home sooner than 30 days. Not tested. A fix needs the server to set the cookie. The owner is told.
- [medium] [fixed] A page that does not exist was remembered.
- [medium] [fixed] Reload, back and forward could move a visitor off the home page.
- [low] [fixed] The search part of the address was ignored.
- [low] [open] The place is kept in pixels, so a different window height shows a nearby scene of the story.

## Reviewer report
Review of 8f48562 (SiteResume). I only read code; nothing was run, so browser behaviour below is inferred from the code and marked where it matters.

VERDICT: nothing critical. The core works as asked: home redirect, place restore, story included, clicks inside the site start at the top. I would fix 1 before landing, and decide on 2, because it contradicts the "30 days" claim on Safari.

FINDINGS, worst first

1. MEDIUM-HIGH, NEW. src/components/SiteResume.tsx:54. The move stops at the first frame that reaches the saved place, before content above it has finished growing. The visitor lands in the wrong place, and the error grows on each visit.
- Steps (Chrome or Firefox): open /theory/series_map (route inferred from docs/theory/series_map.md, diagrams at source lines 32 and 122 of 297). Read well below the second diagram, then reload or reopen the site.
- Evidence: SafeHTML.tsx:58-71 swaps each diagram for a short "Loading diagram..." box. MermaidDiagram.tsx then imports mermaid asynchronously and inserts the full SVG. The page is already tall enough, so `settle()` reaches e.g. 5000 at once and clears `place`. The diagrams then grow by D pixels. Browser scroll anchoring raises scrollY to 5000+D, and the `scroll` listener (line 62) saves 5000+D. The next open starts from there and adds D again. Images without reserved height would do the same.
- The scroll anchoring step is standard browser behaviour, not observed here. No `overflow-anchor` override exists in src.
- Fix: do not stop on first arrival. Keep re-applying the place until SETTLE_MS ends, or until page height has been stable for a while; visitor input still cancels. `save()` already writes `place` while it is pending, so the cookie stays right. The last line of the "still growing" test must then advance past the settle time or send a wheel event first. Add a case where the page grows after arrival.

2. MEDIUM, OLDER mechanism, but this commit restates the promise. SiteResume.tsx:8,12. In Safari, on Mac and iPhone, resume lasts about 7 days, not 30.
- Steps: visit in Safari, stay away 8 to 29 days, open the home page. It starts at home.
- Evidence: cookies are written with `document.cookie`. Safari's tracking prevention caps script-written cookies at 7 days whatever `max-age` says (from my knowledge of Safari, not tested). The test at SiteResume.test.tsx:42 only checks the `max-age` text, so it cannot catch this.
- Fix: there is no one-line fix. localStorage has a similar 7-day limit. It needs a first-party server response that sets the cookie. Otherwise accept it and tell the owner about the Safari limit.

3. MEDIUM, OLDER. SiteResume.tsx:34-35 and 44. A missing page is remembered, and home then keeps sending the visitor to a 404.
- Steps: follow a dead or mistyped link such as /theory/gone, close the tab, open the home page. You are sent back to the 404. This repeats on every open, and each visit renews the 30 days, until the visitor clicks Home on the 404 page. A saved page that is later deleted does the same.
- Evidence: `save()` stores any pathname. SiteResume is in the root layout, which also wraps not-found.tsx, and not-found.tsx does not clear the cookie.
- Fix: have not-found.tsx clear or reset `ep_last_path`. Its effect runs before SiteResume's, so also mark the page (for example a data attribute) and make `save()` skip it.

4. MEDIUM, OLDER redirect. SiteResume.tsx:33-35. Reload, and back or forward, are treated as "opening the site".
- Steps: tab A is on home, partway through the story. Tab B opens /overview, which writes the shared cookie. Reload tab A: it leaves the story for /overview. Going to another site from tab A and pressing Back does the same when the browser rebuilds the page instead of restoring it from its back/forward cache. `router.replace` also overwrites that history entry.
- Evidence: `opened` checks only `previous.current === null` and the hash.
- Fix: skip the redirect when `performance.getEntriesByType('navigation')[0]?.type` is `reload` or `back_forward`. Keep the place restore when the path matches.

5. LOW-MEDIUM. SiteResume.tsx:33, 38, 44. The query string is ignored in both directions.
- (a) OLDER: leave from /search?q=entropy, open home, and you get /search with an empty query. search/page.tsx reads `q` from the URL.
- (b) NEW: last visit was /research-map at 3000px. Open a shared /research-map?claim=X link and the page now jumps to 3000px. ResearchMap.tsx:61 uses `claim`. The "Copy step link" ?stage= links in ResearchOverview have the same problem.
- Fix: save `pathname + window.location.search`, redirect to that, and restore the place only when both match. `save()` should read `location.search` when it runs, because these pages change it with pushState.

6. LOW, NEW for the story. SiteResume.tsx:43. The place is saved in pixels, but the story's height is `screens * 85vh + 100vh` (Story.tsx:40).
- Steps: leave the story at 7982px in an 800px-high window (about 11.7 screens in). Return in a 500px-high window, or with the phone rotated, and the same 7982px is about 18.8 screens in, a different scene.
- Fix: also save `innerHeight` and scale the place by it while inside the story, or accept it.

TESTS
All seven are meaningful for their main claim. By reading, breaking the redirect, the hash rule, the click-to-top rule, waiting for growth, or stopping on wheel would fail the matching test. Gaps:
- Nothing tests the 3-second limit. Deleting `|| performance.now() > until` leaves every test passing, although a page that never grows would then be pinned until the visitor acts.
- The StrictMode test uses a page that is already tall, so the move finishes in the first effect run. A pending move surviving the second run is untested; the code looks right.
- Only `wheel` is tested. Removing `keydown`, `touchstart` or `pointerdown` would go unnoticed.
- No test covers growth after arrival (finding 1), a query, or a bad cookie.

CHECKED AND FOUND SOUND
- Next 15.5.29 scroll handling: its scroll-to-top runs in componentDidMount/DidUpdate, before SiteResume's passive effect, and there is no loading.tsx to delay it. It should not undo the restore or leave an old scroll value saved against a new page.
- Clicks inside the site, including Home, start at the top. They also now save path and scroll together, which closes an older 250ms window where they disagreed.
- Hash links: no redirect and no restore. /story redirects to /#story and stays there.
- StrictMode: a repeated `replace` is harmless, and a pending place survives because it is held in a ref.
- A page that never grows tall enough: held at its bottom for at most 3 seconds, released by any wheel, touch, pointer or key.
- ReadingMemory: no real conflict on open. It is mounted only when the contents panel is opened (Navigation.tsx renders children only then), and by then the cookie holds the current position. Its 180ms delayed scroll could pull back someone who scrolls right after opening the panel; that is older and minor.
- Bad scroll cookie: text becomes 0; negative or infinite values cost at most 3 seconds of pinning.
- Bad path cookie: a malformed value such as `%` makes `decodeURIComponent` throw inside the root layout. That is older, but it can now happen on any page opened without a hash, not only home. It is unlikely, because the site always encodes. A try/catch in `getCookie` settles it.
- The 30 days are counted from the last visit, because every open and scroll renews both cookies.

NOT CHECKED
Nothing was run in a real browser. Not confirmed: Safari's cookie limit, scroll anchoring, back/forward cache behaviour, how large the diagram shift is, and whether the tests pass.

**Second look, at 77973ae**

No faults to report: by reading 77973ae (nothing run), I found nothing this commit breaks, and every finding of mine that its message claims to fix is fixed (drift, missing page, reload and back, dropped search, damaged cookie).

The commit does not claim to fix two of my earlier findings, and both still stand: Safari's roughly 7-day limit on script-written cookies (from my knowledge, not tested), and the story place being saved in pixels, so it shifts when the window height changes. Tell the owner about the Safari limit, because it cuts "resume within 30 days" short there.
