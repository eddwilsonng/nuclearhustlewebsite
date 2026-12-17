# Crew Call · Original brief review

**Recommendation** — Close the homepage design phase and agree on the next page family. The owner confirmed that validation tests are complete. No repeat round is scheduled. Production approval is separate.

Reviewed the [original brief](original-brief.md) against branch history through `1b5dfcf`, the [project record](README.md), [design system](../../design.md) and [handover](../../crew-call-handover.md). “Recorded” means prior work is documented or owner-confirmed. Private studies and participant records were not independently inspected. “Partial” identifies limits on evidence or release readiness.

## Discovery and selection

| § | Status | Evidence and limits |
|---|---|---|
| 01 | Delivered | The homepage leads with nuclear vacancies, search and direct employer access. |
| 02 | Delivered | Identity, reusable patterns and homepage are in scope. Later route extensions are tracked separately. |
| 03 | Recorded | Three directions preceded selection, implementation and comparative refinement. |
| 04 | Partial evidence | Browser prototyping and motion refinement are documented. The branch does not establish which Emil Kowalski skills were consulted. |
| 05 | Recorded | Existing site and repository review informed the retained search, directory, alert and employer journeys. |
| 06 | Recorded | Comparison with the live baseline informed search prominence, visible FAQs and listing density. Original captures stay private. |
| 07 | Partial evidence | Saved HTML comparisons cover metadata, schema and 44 non-job internal destinations. Search rankings, field performance and full crawl-depth parity are unproven. |
| 08 | Partial evidence | A3 and the workwear imagery show the selected approach. A primary-source research inventory is unavailable in this branch. |
| 09 | Recorded | Reference review is documented in the tracker. Individual reference analyses are outside this review. |
| 10 | Delivered | The outlined wordmark, smiling helmet and direct language distinguish the brand while keeping vacancies primary. |
| 11 | Recorded | The owner reviewed three directions and chose Crew Call. |
| 12 | Recorded | Private prototypes, mascot studies and screenshots are indexed. Individual moodboards and specimens were not checked here. |
| 13 | Recorded | Desktop and mobile interactive presentations informed selection. The archive remains private. |

## Homepage and design system

| § | Status | Evidence and limits |
|---|---|---|
| 14 | Delivered | [Homepage](../../src/app/page.tsx) places search first, then discovery by field, state, role and operator, with alerts and FAQ. |
| 15 | Delivered | [JobRow](../../src/components/home/JobRow.tsx) separates salary, employer, location and date. Featured placements sit apart from ten regular rows. Unknown pay is omitted. |
| 16 | Delivered | [Anton and DM Sans](../../public/crew) ship locally with SIL Open Font License 1.1 notices. The font-loading refinement is in `432bc90`. |
| 17 | Delivered | [Crew styles](../../src/app/crew.css) define amber, plum, surfaces and focus colours. Automated scans cover sampled states only. |
| 18 | Delivered | A3, the wordmark, simplified browser icon and line icons have distinct roles in the design guide. |
| 19 | Delivered | Nine viewport widths were reviewed. The matched desktop sample went from two to four full listings at 1440 × 900 after `df116f2`. |
| 20 | Delivered | The guide documents tokens, shared patterns and route boundaries. [Homepage components](../../src/components/home) are reused in search. |
| 21 | Delivered | Search focus, menu return, reduced motion, FAQ and simulated alert feedback have recorded browser evidence. |
| 22 | Delivered | The custom masthead, illustrated helmet and compact listing structure retain the selected identity. |
| 23 | Recorded | Critique retained the phone layout and tightened tablet and desktop rows. Listing density alone cannot establish discovery speed. |

## Verification and handover

| § | Status | Evidence and limits |
|---|---|---|
| 24 | Validation complete | Owner confirmation supplements the browser, SEO and performance records. No participant counts, preference winner or conversion change are inferred. Post-launch measurement is planned. |
| 25 | Checks recorded, release partial | Earlier build, bundle, 35 outage tests and 46 public checks are recorded separately from seven targeted checks at `1b5dfcf`. Full lint has known failures. Preview data cannot prove live integrations. |
| 26 | Delivered | Git history, rendered comparisons, Playwright and axe support the design decisions. |
| 27 | Ongoing | Work remains isolated on the design branch. Review shared components and weekly-picks changes before any merge. |
| 28 | Handover ready | Stages 1 and 2 were approved and implemented. Stage 3 findings, evidence limits and release work are documented. Owner sign-off remains separate. |
| 29 | Ongoing | The tracker records approval decisions and separates observed results from assumptions. |
| 30 | Partial evidence | The identity and reusable system are visible across routes. Organic traffic, field speed and business outcomes require comparable live data. |
| 31 | Fulfilled | The Stage 1 pause ended with owner selection of Crew Call and A3. It does not restart discovery. |

## Next design decision

Start with the **state and role landing pages** if the priority is continuity in job discovery. Compare searching Illinois from the masthead with following Jobs by state to Illinois. Both journeys serve similar intent, yet [search](../../src/app/jobs/page.tsx), [state](../../src/app/jobs/%5Bstate%5D/page.tsx) and [role](../../src/app/jobs/role/%5Bcategory%5D/page.tsx) use different page structures. Preserve the directory URLs, headings, crawlable links and canonical relationships. Review one representative state before extending the pattern.

The public Save controls are implemented. The [signed-in saved list](../../src/app/dashboard/saved/page.tsx) still uses dashboard components. Treat a dashboard redesign as a separate decision. The standalone outage page remains paused.

Keep lint, staging transactions, weekly-picks rules, feed verification and post-launch comparisons in the [release handover](../../crew-call-handover.md#before-merging). None requires reopening the creative selection.
