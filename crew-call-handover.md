# Crew Call homepage review

Earlier review target [432bc90](https://github.com/eddwilsonng/nuclearhustlewebsite/tree/432bc90252d407d1d7a112931f10f13d1761a6e9). The implementation is ready for user review. Production sign-off remains open. The companion [design guide](design.md) describes the current route boundaries.

## Current status

The owner confirmed completion of the validation tests. The [31-section review](docs/crew-call/brief-review.md) supersedes earlier testing priorities. The historical evidence below does not specify every device, participant result or assistive technology used. No repeat validation round is planned.

## Public accounts after c0bc3b4

The owner approved the combined account flow. The six public routes use Crew Call. Existing auth actions, redirects, signed-in onboarding, dashboards and payment code remain unchanged. The next creative review is the Nuclear Salary Guide. Keep release and connected service testing separate.

Branch TypeScript and targeted ESLint passed. All five Chromium cases in e2e/public-auth.spec.ts and e2e/pricing.spec.ts passed on the isolated compiled preview. These exercise the pricing handoff with scripts enabled and disabled, both role choices, Google and email consent, return paths, password visibility, login error and recovery navigation. No credentials, real signups, OAuth exchanges or email sends were tested.

All eight states rendered without document overflow at 320, 390, 768, 899, 900, 1024 and 1440px. Compared titles, descriptions, robots, canonicals, Open Graph and JSON-LD where present against the previous fixture build. All matched. Axe at 390 and 1440px reported only the existing shared skip-link landmark finding. Revisit the shared shell at consistency review. Verified all six public routes returned HTTP 200 after switching the preview.

The current private snapshot is /workspace/accounts on port 3000. It supersedes older preview locations below. Only this disposable copy simulates email confirmation at /forgot-password?demo=sent and a valid recovery session at /reset-password?demo=valid. It skips type checks on fixtures and blocks auth submissions. The build completed with a dynamic font fetch warning for star and arrow glyphs during static generation. Check generated share imagery before release.

## Pricing review after 3332b92

The owner limited the project to public pages, including public authentication. Exclude all signed-in work. Review [Board, Rates and Calendar](docs/crew-call/pricing/README.md) at /study/pricing.html?v=1, 2 or 3 in the private Cloud copy. The live application route /pricing remains unchanged. Board is recommended pending owner review. The study links to signup for inspection only. No account actions were exercised.

## Private scope review after cb71af9

The [route inventory](docs/crew-call/remaining-scope.md) is the current decision point. The private Cloud review runs a compiled copy outside Git on port 3000. In this workspace the copy is /workspace/stable. Its launcher restarts on wake. It is disposable and must never be used as a release build. The branch contains no preview overrides.

The checkout supplied no database credentials. Use the Nov 25, 2026 job index and matching descriptions, one simulated featured placement and a browser-session shortlist seeded with two Illinois jobs. The star bypasses authentication in this copy. The older dashboard uses fallback type in place of remote Geist. Local Crew Call fonts remain. The Dec 18, 2026 archive provides 96 units and 93 forecast windows. Midpoints and fleet states are reconstructed and full history is absent. No live hiring, payment, application, email or account claim follows. Other dashboard pages and backend actions are outside this preview. External destinations may leave it.

Development compilation produced intermittent manifest and script errors. The replacement compiled preview uses request rendering and skips TypeScript validation of local mocks. HTTP checks on the Cloud network address returned 200, noindex and the expected headings for all 14 requested examples, plus pricing and employer signup. Both outage responses contained 96 unit rows. In Chromium at 390px the timeline opened from its query string, Byron jumped to May–August 2027, and removing the Site Reactor Engineer from Saved then saving it on detail restored both rows. The hosted gateway required owner authentication. These checks cover the server behind it. They do not repeat the homepage validation round.

Use /job/site-reactor-engineer-byron-illinois-7412, /companies/constellation and /plants/byron as matching review examples for this snapshot. Recheck slugs on a different feed. Keep the next decision with the owner.

## Outage integration on the redesign branch

The date-first board is part of /outages. See the [implementation checkpoint](docs/crew-call/README.md#outage-route-integration). The source route uses the existing fleet and schedule readers. The separate preview workspace uses a dated sample and disables indexing. The compact prototype remains an archive.

When reviewing integration on staging, compare the same day’s source records with the rendered start windows, typical lengths, overdue forecasts, current outages and last refueling dates. Check current and older report labels separately for fleet and schedule. Open a plant profile and verify its history against the connected feed. Exercise alert delivery only with the approved staging setup. Compare release-build performance with the same feed. No change to the original homepage validation decision.

## What changed

The homepage pairs the A3 helmet with a search-first masthead, community links and a field filter. Paid listings sit in their own section with a promotion link. Published pay is a separate attribute. The FAQ uses native disclosures. At narrow widths, the search fields share an outline and Post a job stays in the signed-out header. Search, job details and company screens share these design rules. Private studies stay outside the public repository.

## Homepage verification after compact listings

The original brief centres on the brand system and homepage. The compact homepage at [df116f2](https://github.com/eddwilsonng/nuclearhustlewebsite/commit/df116f2) was checked again in the private preview after the plant work. The preview uses a saved job feed and sample employer listings.

- At 1440 × 900, four complete listings fit before scrolling. At 390 × 844, two fit. Titles and job mix affect these counts. These measurements do not demonstrate faster job discovery.
- Chromium showed a single H1 and no horizontal document overflow at widths of 320, 390, 768, 1024 and 1440 pixels. Automated axe checks reported no violations at 390 and 1440. Enter opened the first FAQ at 320. That automated run did not establish manual accessibility coverage.
- All 44 distinct root-relative destinations outside individual job pages from the saved live HTML remained present. The title, description, canonical and parsed Organization, WebSite and FAQPage data matched.
- Historical comparison protocol — compare the existing and compact homepages with new visitors using the same vacancies. Record what they understand after five seconds and whether they can find a recent Illinois engineering role, identify pay and reach the employer. Record errors and time separately. AI critique and browser checks cannot establish visitor preference or recognition.

## Keyboard and zoom after fd156ef

Chromium 156 on Linux, driven by Playwright with screenshot inspection. The isolated Next development preview used the branch job index, one temporary featured engineering placement and no connected backend. Anton and DM Sans are local. Remote Geist downloads failed and used fallback fonts.

- At 1440 × 900, Enter opened Find work, ArrowDown advanced and Escape restored focus. At 720 × 450 and 320 × 450 the mobile menu opened and Escape restored focus. Tab reached search, community links, the field selector, job links, alerts and FAQ. Enter toggled the FAQ.
- At 720 × 450 the unanswered analytics notice covered the focused field selector and promotion. The homepage now keeps that notice in normal flow during keyboard focus in the content or footer. Consent remains unanswered. The regression test checks the element under each focus centre through the filter.
- At actual 200% browser zoom (720 × 406 CSS pixels, document width 720), the skip link reached main and the next Tab reached search. After the fix each focused control centre through the first FAQ was unobstructed. Space opened the FAQ. At 320 × 450 the document remained 320 pixels wide and no homepage animations were active during search focus with reduced motion enabled.
- Engineering persisted through browser Back from both a featured and an ordinary listing. Submitting engineer and Illinois preserved the role and rendered 20 rows on page one. The signed-out Save dialog returned focus on Escape.
- Seven selected public-a11y tests passed against this preview using system Chromium and a local test configuration without staging setup. They covered skip link, homepage axe serious/critical thresholds, focus visibility, search submission, separate save and title controls, detail actions and alerts. Invalid email failed native validation. Intercepted API responses exercised accessible error text and retry confirmation without subscribing anyone. ESLint passed on the changed spec. Earlier build and full-suite evidence remains historical.

These checks do not establish WCAG conformance. The Chromium evidence alone does not cover human keyboard users, reverse navigation, text-only enlargement, touch or screen readers. Verify actual submissions on staging.

## Earlier evidence

- The saved live baseline and the latest rendered homepage share the title, description, canonical, Organization, WebSite and FAQPage JSON. All recorded internal homepage destinations outside individual jobs remain. Ten historical job links rotated out. The preview includes sample records. Rankings and external social destinations remain unverified.
- Chromium screenshots at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels showed one H1 and no document overflow. At 390 × 844 the first regular job moved from 746 to 649 pixels down the page with one sample featured job. On a different feed this position varies.
- Five fresh local Chromium contexts per version, alternating order, compared 818e3e5 with 432bc90. Median initial layout shift fell from 0.107 to 0.002. Median early LCP was 484 ms and 508 ms respectively. Approximately 202 KB of encoded script resources loaded in both. These short local measurements cannot establish a production speed gain. Measure field LCP, CLS and INP separately.
- The earlier Next build with webpack caching disabled in a scratch copy, client bundle check and 35 outage tests passed. The browser tests now target the Search jobs control and linked rows. The title action and save control remain separate.
- All 46 selected public Playwright checks passed against the local production build with preview data, including sampled sitemap URLs, search, job schema and accessibility checks. The run excluded wrong-password login and two API submission tests. No authenticated or payment flow was exercised.
- Full lint reported three errors in files unchanged from bcda3c1. WeeklyCurationEditor.tsx and job/[slug]/opengraph-image.tsx have JSX comment diagnostics. parseJobDescription.ts has a prefer-const error. Three additional warnings remain. Lint passed on the two revised browser test files.

## Before merging

1. Review weekly picks separately. The branch reads scraped_at and isEmployerJob. Direct employer records map created_at into scraped_at. A fixed-clock dry run with the publisher stubbed selected direct jobs first and excluded missing dates and eight-day-old records. It also accepted a future date, a duplicate slug and an age of 7.9 days. Flooring age before comparing to seven explains the last case. Agree on a rolling window or calendar-day rule and verify upstream uniqueness before changing behaviour.
2. Exercise saved jobs across login, valid and invalid alerts, applications, redirects and employer payment in a controlled staging account. Confirm the LinkedIn showcase destination and community tracking. Check the rendered canonical and schema against the release feed.

## Historical validation protocol

The original plan included Safari, Android, screen readers, keyboard order, enlarged text and reduced motion. Ask new visitors what the site does after five seconds. With matched job data and alternating versions, time finding an Illinois engineering job, identifying salary and date, saving the listing and finding employer pricing. Record completion and confusion. Run a separate unlabelled preference and recognition comparison. No independent user outcomes are claimed.

## After release

Compare equal four-week windows by device, traffic source and available jobs. Check search-to-detail visits, apply clicks, confirmed subscriptions, posting completions and repeat visits. Review indexed pages, organic clicks and field performance by template. Verify event coverage first. Investigate drops alongside job volume and seasonal changes. Extend the existing directory and detail patterns only after reviewing these findings. Treat new features such as a map as a separate scope decision.

### Revised private pricing study

Use /study/pricing.html?v=1&solo for the revised Board. Switch Standard and Featured, then follow Get featured to the upgrade details. The public /pricing implementation and all signed-in routes remain untouched.

## Approved Board integration

The branch now serves Board at /pricing. The former study remains an archive. TypeScript and targeted ESLint passed. Both Chromium cases in e2e/pricing.spec.ts passed with scripts enabled and disabled against the isolated compiled Next copy. Verified Standard and Featured at 320, 390, 768, 1024 and 1440px with no document overflow. At 390px the main CTA began at 364px including the preview notice. Reviewed desktop and mobile captures. Registration opened with its encoded posting destination. No signup was submitted.

Compared the old and new signed-out pages on the same private preview. All four original main destinations remained, with #featured and /contact added. Title, description, canonical, Open Graph and four parsed JSON-LD blocks matched. The H1 now names nuclear job posting directly. The isolated build omits connected services and skips type validation of mocks. Branch type checking ran separately. Signed-in rendering, payments and release checks remain deferred.

## Private preview after 0e33df4

The active isolated compiled copy is now /workspace/public-review on port 3000. The prior fixture limitations still apply. The final pricing comparison again matched all metadata and schema. Axe at 390 and 1440px in both placement states reported a region best-practice finding on the shared skip link outside a landmark after labelling the preview notice. Keep skip access first and check source order across the shell at consistency review. No other findings in those scans.

Review /study/auth.html?layout=compact#login and /study/auth.html?layout=split#employer. See [limitations and research](docs/crew-call/auth/README.md). Fields use fixed examples. No production authentication code changed.

Review /study/auth.html?layout=flow#signup for the combined account study. Fixed examples only. No application or signed-in changes.

## Salary review after 2641ce7

See the [audit, BLS comparison, critique and checks](docs/crew-call/salary/README.md). The offline package is /workspace/Nuclear-Hustle-Salary-Guide.html. Mobile comparison at /workspace/Salary-Guide-Mobile.jpg. The owner decision is the opening layout. Recommend Compare and retain the history chart further down. Reconcile employment, historical and state values before integration. The current public report is unchanged. The study is documentation only and uses a dated posting snapshot.

## Salary reference revision after 744bd58

The private /study/salary.html?v=2 now serves [reference.html](docs/crew-call/salary/reference.html). [Retrieval audit and release safeguards](docs/crew-call/salary/retrieval.md). The public route is unchanged. Compare supplied the working layout. Approval remains open.

Checked four tables with scripts enabled and disabled at widths 320, 375, 390, 760, 768, 1024 and 1440. No document overflow. Inspected desktop and phone captures. Axe reported no violations at 320, 390, 768 and 1440 in the tested initial view. Tested state sorting, technician history, four clipboard citations, actual CSV downloads and all seven FAQ pairs. The script-free check also passed against the repository file. No real-world search or AI inclusion assessment was possible on the private preview.

## Salary Guide integration after 5111ca2

The approved guide is integrated at /nuclear-salary. [Retrieval decisions](docs/crew-call/salary/retrieval.md) include citation and snapshot limits. The prior location-by-location reactor counts are excluded pending verification. Occupation and state wages are dated BLS estimates. The advertising table uses the job index. The current private build in /workspace/report-preview on port 3000 uses November 25, 2026 listings and the earlier preview-only restrictions. It is configured to restart on wake. No production deployment.

Branch TypeScript and targeted lint passed separately from the isolated Next build, which skips validation of its local mocks. Both e2e/salary-guide.spec.ts cases passed, with and without JS, on the final build. Inspected the 1200×630 generated share image. Static generation logged a font request failure for star and arrow glyphs. The salary card rendered with the correct wordmark and all three dollar amounts. On the integrated report checked document width at 320, 375, 390, 760, 768, 1024 and 1440px, and visually inspected mobile and desktop. Axe at 320, 390, 768 and 1440 reported the existing skip-link landmark warning. All 31 internal article destinations returned 200. Downloaded four CSVs and matched their numeric content to the tables, tested clipboard output and checked FAQ schema parity. No real alert was submitted.

### Local SEO CLI evidence

The audit-page action reports cover only the isolated private build. Coverage is marked unknown. These results cannot establish indexing, search demand or visibility.

| Local route | Findings before / after | Disposition and checks |
| --- | --- | --- |
| /nuclear-salary | 0 / 0 | No finding IDs returned. Verified canonical, redirect and FAQ parity by browser. The tool excluded four non-HTTP links, the four downloadable data URLs checked separately. |
| /nuclear-skills | 0 / 0 | No finding IDs returned. Existing public route preserved. Private study under /study only. |

| Inventory | URLs returned | Disposition |
| --- | --- | --- |
| Both page action reports | None | No inventory rows or pagination. Review real host and Search Console after an authorized release. |

## Skills study after 9c873b7

Open /study/skills.html or the standalone /workspace/Nuclear-Hustle-Skills-Review.html. [Audit, sources and critique](docs/crew-call/skills/README.md). Switch between Rankings and Compare roles. The live /nuclear-skills route remains unchanged. No signed-in work.

Checked both openings at 320, 390, 768, 1024, 1280 and 1440px with Chromium. Exercised category selection, distinct roles, row counts and disclosure controls. No document overflow observed. Inspected phone and desktop captures. Axe reported no violations on the initial views at 390 and 1440px. Verified the offline fonts and an Operations versus Maintenance comparison. The study uses the November 25, 2026 snapshot. Verify sample bias, the dynamic pipeline, URLs, exports and non-script fallback as part of integration.
