# Nuclear Hustle · Crew Call project record

**Resume here on `design/crew-call-search`.** The creative review and resulting homepage refinements are complete. The owner confirmed validation is complete. Following the [31-section review](brief-review.md), the role, state-and-role and engineering discipline directories are ready for review. The [outage audit and research](outage-audit.md) are complete. The owner chose date order. The [Section 23 critique](outage-critique.md) is complete. The approved date-first schedule is integrated at [/outages](../../src/app/outages/page.tsx). Release approval remains separate.

[Original 31-section brief](original-brief.md) · [Design system](../../design.md) · [Verification and release notes](../../crew-call-handover.md) · [Homepage source](../../src/app/page.tsx)

The original brief is preserved verbatim. Its Stage 1 instruction describes the starting point. The owner subsequently selected Crew Call, approved A3 and authorised implementation. Use this record for later decisions. Last evidence update before this record was `7b1ca24`.

## Current decision · Public pages only

The owner limited work to [public pages](remaining-scope.md). Revised Board was approved and integrated in 0e33df4. The owner approved the [combined account flow](auth/README.md). All six public routes now use Crew Call. The owner approved the [revised salary reference](salary/retrieval.md). The branch now implements it at /nuclear-salary. Review the [Skills Report options and audit](skills/README.md) before implementation.

## Work already done

| Brief | Outcome | Evidence |
| --- | --- | --- |
| Sections 1–13, 28 and 31 | Reviewed the existing live site and visual references, explored three interactive directions, compared desktop and mobile presentations and selected Crew Call. | Private A/B/C prototypes, screenshots, mascot studies and baseline remain in the separate creative archive. The selected [illustration and type files](../../public/crew) are on this branch. |
| Sections 14–22 | Implemented the responsive homepage, search, community links, featured section, job rows, navigation, FAQ disclosures and design system. | [Homepage styles](../../src/app/crew.css), [components](../../src/components/home), commits 702f6f3 through f4a12be. |
| Section 23 | Completed critique and iteration. Compared the existing site, Crew Call and a compact variant. Retained the hero and phone layout, tightened tablet and desktop rows. | 432bc90 and df116f2. The matched desktop sample went from two to four complete listings at 1440 × 900. |
| Sections 24–25 | Compared metadata, schema and internal links. Ran responsive, automated accessibility, browser and local performance checks. The AI review measured layout. The owner confirmed completion. Individual results are outside this record. | [Recorded results and limitations](../../crew-call-handover.md), e731e2a and 7b1ca24. |
| Sections 26–30 | Documented design decisions, risks and measurement recommendations. Implementation stays on the design branch. Production sign-off is open. | [Design guide](../../design.md) and [handover](../../crew-call-handover.md). |

## Decisions to retain

- Use the smiling A3 helmet, lowercase wordmark, amber and plum, Anton headings and DM Sans body text. A1 is archived for possible creative work.
- Keep “Find your next nuclear job.” and “Post a job”. Search leads, with Facebook and LinkedIn below. Only expandable menu controls get chevrons.
- Separate paid featured placements from ordinary jobs. Keep the promotion link, show salary when supplied and keep each FAQ question visible.
- Preserve existing URLs and location pages. The reference for the original site is www.nuclearhustle.com. Keep experimental prototypes private.

## Later work outside the homepage brief

Search and location filters (eebb785, fdc7483), job detail, account stars and Copy link (153bc0a, fff2ca6), companies (7fe4b6b, 818e3e5) and plant directory and profiles (4108538, 91a3768) are implemented on this branch. The plant illustration has no vapour lines. Existing outage information remains on plant pages. The standalone outage page was unchanged during research. See the subsequent integration below.

## State directory milestone

The [state template](../../src/app/jobs/%5Bstate%5D/page.tsx) reuses Crew Call search, A3, local role counts, featured placement and save controls. The location is prefilled. More jobs and Back to results retain the numbered directory URL. That milestone left state-and-role, national role, discipline and outage templates unchanged.

- Compared Illinois before and after with the same preview feed. All 76 distinct root-relative anchor destinations, title, description, canonical and three JSON-LD blocks matched. Single-position metadata now uses singular wording.
- Inspected Chromium captures of Illinois and North Carolina at 320, 390, 768, 1024 and 1440 pixels with no horizontal document overflow. Included the 320px District of Columbia case with one job. Illinois axe checks at 390 and 1440 reported no violations for the selected WCAG A/AA tags.
- Both [state directory checks](../../e2e/state-directory.spec.ts) and the homepage keyboard obstruction regression passed. Changed TypeScript files passed ESLint and the project passed type checking. These were targeted development-preview checks with the branch feed and a sample featured placement. Signed-in persistence and release verification remain separate.

## Role directory milestone

The [directory layout](../../src/components/CategoryJobsList.tsx) now shares [server-rendered results](../../src/app/jobs/DirectoryResults.tsx) with state pages. Keyword search stays within each role or discipline. State, sort and pagination choices survive returning from job details. The three templates retain their existing route validation, canonical paths and schema generators. Filtered variants request noindex, follow.

- Compared the same preview feed before and after. Engineering retained all 67 internal anchor destinations, Illinois engineering all 76 and mechanical engineering all 65. Their titles, descriptions, canonical URLs and JSON-LD blocks matched. The unfiltered engineering development HTML dropped from about 1.22 MB to 0.28 MB by passing only visible rows to client components. Production performance remains unmeasured.
- Checked all three plus the empty District of Columbia health physics directory at 320, 390, 768, 1024 and 1440 CSS pixels in Chromium. No horizontal document overflow. Reserved space for dates beside long job titles and used a labelled alerts icon on the narrowest phones.
- [Role tests](../../e2e/role-directory.spec.ts) cover the Illinois engineering filter, A–Z, pagination, return from details, mobile discipline navigation, empty search recovery and cross-links. The state directory tests cover the shared results. Preview uses the saved feed and a sample featured job.
- All five role and state browser tests passed in the development preview. The selected WCAG A and AA axe checks reported no violations on Engineering and Mechanical at 390px and Illinois Engineering at 1440px. TypeScript and changed-file ESLint passed.

## Outage research milestone

The [product audit](outage-audit.md) records four Chromium widths, the Byron lookup, 35 passing outage library tests and industry research. The private review board compares date order, timeline and plant lookup using a dated public capture. All three sketches switched without document overflow at 320, 390, 768 and 1440px. The development outage feed was unavailable. The owner subsequently chose A with timeline and plant lookup from B and C.

## Date-first outage prototype

The [private review files](outage-prototype/) live outside application routes. To reproduce in an isolated Crew Call preview, run `node build.cjs` in the prototype directory after editing board.template.html or the fixture, then copy board.html, board.css, board.js, records.js and sample.js into public/outage/ in the preview copy only. Visit /outage/board.html. Add ?view=timeline or ?q=North%20Anna to compare views. Keep these files out of the deployed public directory.

- The Dec 18, 2026 sample includes 93 forecast windows and three outages in progress. Each group uses the midpoint month. Four-month timelines include overlapping windows and indicate when a range continues beyond the visible months. Typical lengths appear where supplied. The prototype links to statewide jobs without implying site vacancies.
- The private Hatch profile returned HTTP 500 on a fleet fetch. A local dialog compares sibling units from the same report. Production integration still needs the existing profile links, full data, availability states, map, sort and season controls, alerts, methodology, metadata and other preservation checks in the audit.
- Chromium checks passed at 320, 390, 768, 1024 and 1440px for view and period changes, Byron search and reload, clear, more rows, Virginia filtering, North Anna and empty results. The timeline had no horizontal document overflow with the root font at 200% across those widths. At 390px Enter expanded Hatch, Escape returned focus after comparing both units, and Back from Georgia jobs restored the search and expanded row.
- Axe reported no violations in sampled default date views at 390 and 1440px and timeline at 390px after fixing a heading level. These are prototype checks only. Live data, cross-browser and field usability remain unverified.

## Schedule introduction and discoverability

Restored the approved “Nuclear Outage Schedule 2026–27” heading, US refueling and jobs introduction, source date and fleet summary. The build derives the season from the report year and counts estimated starts by forecast midpoint within 90 days. The fixed report shows 96 units, three outages and ten upcoming starts. Avoid a daily update claim until the feed supports it.

The preview remains noindex. The HTML response contains all 96 records and statewide job links. With scripts disabled all 93 forecast summaries display and native disclosures work. In the enhanced default view Show More reveals ten at a time. Verify the same content and permanent plant destinations on the server-rendered production candidate. These checks do not establish search rankings or AI citations.

Chromium verified both script modes at 320, 390, 768, 1024 and 1440px without document overflow at default and doubled root font sizes. On a fresh 390 × 844 visit the first forecast ends at 832px. On a 320px phone the first row extends below 844px. The earlier interaction checks and sampled axe scans passed again.

## Section 23 outage review

The [critique](outage-critique.md) compares the original, date-first prototype and compact study at five widths. The 390px study fits two full forecasts with the approved introduction. The compact controls are illustrative. The corrected private fixture and generated HTML match all 93 source ranges. See [the snapshot check](outage-prototype/verify-snapshot.cjs).

## Compact outage prototype · Section 23 refinement

The working prototype keeps the full heading, introduction and report date. Plant search stays visible while the mobile Filters control reveals state and operator and counts active selections. Clear filters, Copy link and a visible result count remain available. Month labels identify possible starts and the typical length appears separately when supplied. The timeline names the nearest matching four-month period for empty results. Show More reveals the existing rows, preserves open units and focuses the first new summary. Plant details leads with the selected unit.

| Chromium viewport | Complete date rows before → after | Complete timeline rows after |
| --- | ---: | ---: |
| 320 × 844 | 0 → 1 | 1 |
| 390 × 844 | 1 → 2 | 1 |
| 768 × 900 | 2 → 4 | 2 |
| 1024 × 900 | 2 → 3 | 2 |
| 1440 × 900 | 2 → 3 | 2 |

The [browser checks](outage-prototype/check-prototype.cjs) exercise keyboard expansion and focus, selected Hatch unit, Byron timeline jump and reload, state and operator filtering, North Anna, no matches, enlarged text and script-free use. Run `node check-prototype.cjs http://localhost:3000/outage/board.html` from the prototype folder with the isolated preview running. Set CHROMIUM_PATH if using a system browser. The snapshot check verified all 93 windows against the dated source. Axe reported no violations in the sampled date and timeline views at 390 and 1440px. These are browser checks, not worker research. The private comparison is at /outage/review/refined.html while the preview workspace is available.

## Outage route integration

The [route](../../src/app/outages/page.tsx) now renders the [Crew Call board](../../src/components/outages/OutageBoard.tsx) with the application’s existing data sources and hourly revalidation. The private prototype and sample remain outside the application. Both the all-reactors list and the fleet map remain below the schedule. Restore a filtered view with the board’s Copy link. The social buttons at the bottom share the general schedule.

The isolated preview uses the Dec 18, 2026 report for both schedule and fleet, labelled Preview. Its reconstructed window midpoints and available typical lengths are for interface review. Plant profiles in this preview lack the full history feed. No snapshot or database change was applied to the application branch.

The populated HTML contained all 96 records, including the 93 matching forecast ranges, and all 149 distinct baseline main-link destinations. Checked the canonical, Dataset, FAQPage and BreadcrumbList. With the disconnected feed, the page returned 200 and an explicit unavailable message. See [route checks](../../e2e/outage-board.spec.ts) and the [handover](../../crew-call-handover.md).

## Integrated route verification · 13000c1

- TypeScript, targeted ESLint and all 35 outage library tests passed. Both Playwright tests in e2e/outage-board.spec.ts passed in Chromium against the isolated Next preview with extended timeouts. The tests cover script-free access, selected-unit comparison, Escape, keyboard focus after expansion, filters and reload.
- A development reload interrupted a responsive run. Replayed the integrated HTML and compiled assets without automatic reloads. With analytics dismissed, complete date rows at 320, 390, 768, 1024 and 1440px were 1, 2, 4, 3 and 3, respectively. No horizontal document overflow. The 390px timeline showed one complete row. The current-outage rail opened at desktop width.
- Confirmed the Byron jump to May–August 2027 and reload, North Anna with Virginia, Dominion Energy and spring filters, descending plant sort, 56 map markers and the map skip destination. Axe reported no violations with the selected WCAG A/AA tags in the 390px date view and 1440px timeline view.
- The cloud development server was slow. Release performance, production feed freshness, full history, alert delivery and actual worker use remain unverified. No merge or deployment.

## Website scope review after cb71af9

See the [remaining scope and priorities](remaining-scope.md) before any new design. The inventory covers all 55 page files including redirects and internal tools. Public shortlisting is implemented, while the account list retains dashboard components. The proposed next study pairs pricing with direct employer signup and follows the first listing to publication and optional promotion. No direction for that journey has been approved. Preserve the current route boundaries in design.md.

## Where to continue

**Sections 24–25 after fd156ef.** The fixed analytics notice obscured keyboard focus on short screens. The homepage now puts the notice after the footer while keyboard focus moves through content. Seven targeted Chromium checks passed, including new coverage for focus obstruction and simulated alert errors and retry. See the [keyboard and zoom evidence](../../crew-call-handover.md#keyboard-and-zoom-after-fd156ef). The original brief and approved design are unchanged.

1. Review the public account implementation. Review /outages on the branch. Keep the connected-feed and history checks for staging. The directories from 03fe13f remain available for review.
2. Keep the completed validation round closed. The handover preserves the earlier protocol and limits on what can be claimed.
3. Use the handover for staging-only flows, existing lint failures, weekly picks, release-feed checks and post-launch measurement. Preview fixtures cannot validate payments, email or account persistence. Infrastructure review, merge and deployment remain deferred.

Update this record as work is verified. Keep the original brief unchanged. No merge or production deployment without explicit approval.

### Board revision

Owner feedback focused on Board's pricing hierarchy and indistinct placement toggle. [Revised Board](pricing/README.md#board-revision-after-c71b0d6) leads with free posting and gives Featured the first dedicated comparison section. Integrated in 0e33df4. Rates and Calendar remain available.

## Board approved and integrated after 0a75d28

The owner selected revised Board and authorised integration. /pricing now uses the shared Crew Call shell and a script-free placement comparison. This supersedes the earlier selection pause. See the [handover](../../crew-call-handover.md) for checks. No signed-in screens or production services are in scope.

The [suggested account flow](auth/README.md#suggested-flow-after-a50aa56) combines the two layouts and restores Google branding in the private study. The owner approved this direction after c0bc3b4. The application now uses it.
