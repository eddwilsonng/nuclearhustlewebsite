# Outage schedule · Section 23 critique

**Keep date order, the full headline, the introduction and A3. Refine the controls and the way uncertainty reads before integration.** This is a professional review of the selected direction and its timeline and plant views, using [the brief](original-brief.md) and [the audit](outage-audit.md). No workers participated. Whether a worker can interpret a forecast correctly in five seconds remains open.

## What fits before scrolling

Chromium replay of the captured original alongside the private prototype at 2f50dab with corrected fixture dates. Same Dec 18, 2026 report, fresh viewports, fonts loaded, no scrolling. The first three numbers are the top of the first upcoming forecast in CSS pixels. Complete rows exclude headings, partial rows and current outages.

| Viewport | Original | Date view | Compact study | Complete rows, original / date / study |
| --- | ---: | ---: | ---: | ---: |
| 320 × 844 | 2022 | 739 | 608 | 0 / 0 / 1 |
| 390 × 844 | 1862 | 730 | 600 | 0 / 1 / 2 |
| 768 × 900 | 1654 | 687 | 542 | 0 / 2 / 4 |
| 1024 × 900 | 1501 | 618 | 612 | 0 / 2 / 3 |
| 1440 × 900 | 1501 | 613 | 607 | 0 / 2 / 3 |

The original gives fleet conditions priority, with a jump index and an analytics notice. Its first current row starts at 1164px on the 390px phone. The prototype puts the count on the first screen and requires a tap to see those units on mobile. The prototype has no consent notice. Recheck with the real shell.

The private CSS study keeps the approved copy. On smaller screens it folds the two selects into an illustrative Filters control, removes the repeated count and sharing line, and tightens spacing. It shortens the hint and trims desktop rows. These are screenshot measurements, not a functional replacement. Restore sharing, clear and active filter feedback in any interactive version. At 390px, 72px of the 130px saving comes from the hero. The remaining 58px comes from below it.

## Six perspectives

| Perspective | Keep | Weakest point and next test |
| --- | --- | --- |
| Art direction | The amber search area and plum outage rail make a recognisable scheduling board. | The strongest visual signal is a range that looks like a contract. Put “Possible start” adjacent to dates and reserve a lighter line for typical duration. |
| Brand | A3, outlined wordmark, Anton headings and DM Sans operator names tie the tool to the job board. | Heavy dates compete with the plant name. Test the study’s smaller date size on desktop and keep the unit together with its site. |
| Product | Date order supports browsing. The timeline uses a common scale and shows both ends of a clipped range in text. | The first phone timeline row ends at 889px on an 844px screen. Reduce repeated labels and keep the full range next to its unit. Never imply that striped bands represent jobs or days worked. |
| Engineering | Native disclosures, keyboard return from the dialog and static HTML all help. | Replacing the results on Show More closes expanded units. Reveal existing rows in place. Preserve expanded IDs, focus the first new row and announce the visible count. Avoid rebuilding every row per keystroke. No field performance claim. |
| Search and discovery | Full schedule title, US scope, report date and all 96 records in HTML. | The original has 149 distinct main link destinations versus 30 in the prototype. Both have 28 state job destinations. The original includes 112 plant href variants including fragments, the prototype has zero plant anchors. Keep the comparison dialog and add permanent profile links at integration. |
| Worker walkthrough | Hatch 2 resolves to one forecast. The operator and state are visible. The Georgia job link and Back restored the search and expanded row. | Statewide work is the only verified scope. Explain that before the click. Do not infer site hiring or travel benefits from a forecast. Test whether a worker understands that distinction. |

## Refinement order

1. **Make the dates unambiguous.** “Possible start Jan 21 – Mar 4, 2027” and “Typical outage 29 days” for Hatch 2. Explain the midpoint month briefly. Show a wider range as uncertainty, including Browns Ferry 2 from Nov 20, 2026 through Jun 26, 2027. Keep report readings separate from inferred refueling and unknown return dates.
2. **Keep the worker oriented.** Byron returns zero in Jan–Apr 2027, yet two units have future forecasts. The existing jump correctly finds May–Aug 2027. Say “2 forecasts outside these months” and name the destination. Show More should preserve Hatch 2. In the plant dialog lead with the selected unit, currently Hatch 1 precedes the selected Hatch 2. Keep both North Anna units easy to compare when the current outage is collapsed.
3. **Build and retest the compact controls.** Retain the visible search, active filter count, clear and share functions. Aim for two readable rows at 390px and one at 320px without sacrificing keyboard access, enlarged text or timeline legibility. Recheck mobile disclosures after a filter change.
4. **Before switching routes**, use the [preservation checklist](outage-audit.md). Restore plant history, fleet summary, map with list alternative, FAQ, methodology, alerts, season and sort controls, anchors and server-rendered metadata including Dataset, BreadcrumbList and FAQPage. Retain the preview’s noindex setting only in private review. Check stale, missing and zero reports independently. The sample extends into 2028, so explain the horizon where results cross the headline season.

## Evidence correction

The earlier sample importer converted local midnight to UTC. During British summer time this moved 105 endpoints across 78 ranges back a day. Corrected only the private sample and generated HTML. Run `node build.cjs` then `node verify-snapshot.cjs /path/to/captured-outages.html` in outage-prototype with the matching archived report. The check compares names and range text directly to avoid repeating the conversion. All 96 names and 93 forecast windows matched. The source capture and comparison screenshots stay in the private review workspace. No production data or route changed.
