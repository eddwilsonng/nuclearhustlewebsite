# Nuclear outages · Product audit and creative research

[Original brief](original-brief.md) §§5–9 applied to the standalone outage page at 03fe13f. This is an extension of Crew Call. The homepage decision and validation stand. No outage layout has been selected.

**Recommendation — lead with the next plausible start by unit.** Let someone look up a plant immediately. Show what the report measured, what Nuclear Hustle inferred and what an employer actually advertised as separate facts. Test this against a timeline and a plant directory before choosing.

## What we could verify

Replayed a capture of the [public page](https://www.nuclearhustle.com/outages) in Chromium with its scripts, fonts and styles. Its NRC report label reads **Dec 18, 2026**. Treat this as a fixed example, never a current work schedule. The page showed 96 units including two restarting, three classified as refueling and ten upcoming forecasts within its 90-day horizon. The private development route failed to fetch data. The replay excludes remote map tiles and external services. Direct NRC access was blocked and a DOE guide link returned 404, so there is no independent confirmation of the readings or dates.

| Viewport | First outage section Y | Schedule Y | Table / visible width |
| --- | ---: | ---: | ---: |
| 1440 × 900 | 657 | 2288 | 1102 / 1102 |
| 768 × 900 | 794 | 2489 | 934 / 718 |
| 390 × 844 | 888 | 2697 | 934 / 340 |
| 320 × 844 | 964 | 3041 | 934 / 270 |

Positions in CSS pixels from the top before using jump links. The full document fits. At 320px the pinned 160px column leaves 110px for the rest of the schedule. In the phone capture, stacked filters and the consent notice fill the schedule view before the results. Searching **Byron** returned two units at all four widths and left the URL unchanged. The existing outage library suite passed 35 tests via `node_modules/.bin/tsx --test src/lib/outages/*.test.ts`. These checks establish a baseline for this page only.

## Design critique

| Before | After to test | Why |
| --- | --- | --- |
| Four summary numbers and a 96-segment strip lead the page. | Keep report date and current count beside a plant lookup. Move the fleet overview below the first units. | A phone visitor can reach a named unit immediately. Keep the compact strip for fleet readers. |
| A wide table separates unit, window, state and operator. | Group unit, state and estimated start in one phone row. Disclose operator, cycle and history. Keep sortable desktop columns. | Essential facts stay together at enlarged text sizes. |
| “Day 104 of ~35” for North Anna 2. | “Day 104 · Typically 35 days · Return unknown.” Show 0% power separately from inferred cause. | A historical duration cannot establish a reopening date. |
| “Windows opening” counts use the estimated start or due-now flag. | Label counts by estimated starts and explain the range. | Browns Ferry 2 spans Nov 20 to Jun 26. A band can already be open with the central estimate months away. |
| The description promises nearby jobs. Counts link to a state. | Use “Browse all Virginia jobs”. Reserve plant claims for postings with worksite evidence. | A state count cannot establish local hiring, trade or per diem. |
| A missing schedule can become an empty array alongside a live label. | Show report dates per source, stale data, unavailable schedule, verified zero and no filter matches as distinct states. | Missing data could otherwise imply no outages. A rejected request can also prevent the route rendering. |
| Sharing copies the general page. Sort feedback can still say “soonest window first”. | Restore search, filters and sort on return. Announce the actual sort and distinguish share page from share results. | Crews can exchange a specific view and keyboard users can verify the order. |

## Industry evidence and visual language

- [Day & Zimmermann projected schedule](https://www.dayzimopenshop.com/outage-schedule) groups plant, dates, division and location in date order with a change warning. The [job listings](https://www.dayzimopenshop.com/jobs) qualify per diem by eligibility. Borrow the direct sequence and separate hiring context. Avoid giving a cycle estimate the visual authority of a contractor start and end date.
- [Roadtechs Nuclear](https://www.roadtechs.com/nuke/) addresses traveling workers and separates outages from Job Notify. Keep lookup and returning to job discovery prominent. Its landing page supports a navigation observation only.
- In [the repository jobs sample](../../src/data/jobs.json), 47 titles matched the whole words outage or outages. Of these, 26 had a salary value and 13 descriptions mentioned travel or per diem. Only one explicitly mentioned per diem. Energy Northwest names Columbia Generating Station in its temporary electrician listing. The wider sample includes overseas and fossil work. Keyword matching alone would mislead. These are posting observations, not interviews or demand estimates.
- [Emil Kowalski’s design guidance](https://github.com/emilkowalski/skills) informs the critique format and immediate response for frequent actions. Retain the approved A3 and wordmark in the masthead, Anton for hierarchy and DM Sans with tabular figures for dates. Use amber for emphasis with explicit text. Keep decorative motion and safety signage out of status reporting. Earlier brand exploration remains closed.

## Three hypotheses for private browser prototypes

| Direction | Worker question and composition | Where it might fail |
| --- | --- | --- |
| A · Date order | A traveling electrician asks “Where could I go next?” Use a chronological call sheet with strong unit names, start ranges and a separate duration column. | Harder to spot overlaps and multi-unit sites. |
| B · Timeline | A planner asks “Which starts might overlap?” Align hatched uncertainty bands on a common month scale, with exact range text and a list equivalent. | A band might look like a paid assignment. Test the wide Browns Ferry case without silently clipping it. |
| C · Plant lookup | A local worker asks “Which reactor is down?” Lead with place search and group sibling units under one operator and location. Offer the map as a secondary view. | Extra work for someone browsing nationally by date. |

Use the same report in each full prototype. Ask participants to find Hatch 2 (Jan 21–Mar 4, 2027 possible start, about 29 days typical), compare LaSalle 2, distinguish North Anna 1 at 100% from Unit 2 at 0%, and explain what the Virginia link guarantees. Find both Byron units, change sort, visit a plant and return. Record first correct answer, misread dates, lost filters and keyboard barriers on phone and desktop. Include enlarged text and unavailable data. Prioritize correct interpretation over speed. The private sketches explore composition only.

## Preserve during implementation

- [Page](../../src/app/outages/page.tsx) and [sitemap](../../src/app/sitemap-static.xml/route.ts) — retain /outages, seasonal metadata intent, canonical, hourly revalidation, Dataset, BreadcrumbList, FAQPage, attribution and methodology. Align metadata claims with actual job scope. Compare rendered destinations on the same fixture (149 distinct main href values in the capture). Keep server-rendered links and content available without the map.
- Keep #in-outage, #upcoming, #schedule, #fleet, #all-reactors, #faq and #methodology, plant #outages links, state directories, map skip, alerts and sharing. Preserve [schedule controls](../../src/components/outages/ScheduleTable.tsx), including search, season, state, operator, sort, clear and expansion beyond 15 rows. Check [sharing](../../src/components/outages/ShareOutageButtons.tsx) independently.
- [Fleet readings](../../src/lib/outages/fleet.ts) and [schedule](../../src/lib/outages/schedule.ts) have different availability. Preserve provenance and existing calculations. Measure page weight and interaction cost against the same feed before release. Replay timing cannot establish live performance.
