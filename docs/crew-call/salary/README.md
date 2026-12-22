# Nuclear salary guide · Design review

**Approved and integrated after 5111ca2** · [Revised reference design](reference.html) and [retrieval audit](retrieval.md). The three original directions below are archived. The [public page](../../../src/app/nuclear-salary/page.tsx) uses the verified [May figures](../../../src/app/nuclear-salary/wages.ts), dynamic posting aggregates and server-rendered tables. Earlier studies are historical.
[Three interactive studies](index.html) for the public guide. Use the offline package or serve the file with /crew mapped to public/crew. Recommend A, Compare. It answers the cross-role question immediately. Consider bringing C’s interactive figure into A’s history section alongside the accessible data table. This recommendation was adopted in the revised design.

## Page audit at 2641ce7

The [report](../../../src/app/nuclear-salary/page.tsx) answers what US nuclear power jobs pay. Workers may compare occupations, check a local figure against a national median, or assess an offer. Employers can check what competing listings disclose. The current introduction repeats the three medians before the percentile chart. Each row repeats its axis. The guide links to active categories and states, jobs, FAQs, methodology and alerts. The [listing calculation](../../../src/lib/salaryGuide.ts) already handles missing salaries, annualization, sample sizes and concentration. Preserve those safeguards. Separate occupational earnings from wider job categories. An engineering posting may cover a different occupation.

The current H1 is “What nuclear power jobs actually pay”. Retain salary report year, nuclear engineer salary, nuclear power reactor operator pay, technician pay, geography and historical intent. Preserve /salary redirect, /nuclear-salary canonical, title and description intent, social image, breadcrumb, section IDs, role and state URLs, active counts, alert form and job discovery. Keep all verified figures and links in server-rendered HTML with native disclosures. Reconcile the visible FAQ with FAQPage JSON-LD. The study condenses the FAQ, replaces the state table with a selector, and simplifies navigation. Restore a readable table with state links in integration. Check reactor counts against NRC before reusing them. Keep a non-script path to each statistic. Preserve useful questions about growth and benefits while removing unsupported claims about entry levels, premiums and pensions.

## Evidence and corrections proposed

Compared the [BLS OEWS tables](https://www.bls.gov/oes/tables.htm) for May 2021–2025 using national XLSX archives oesm21nat.zip through oesm25nat.zip, and the [May 2025 state workbook](https://www.bls.gov/oes/special-requests/oesm25st.zip). Match OCC_CODE 17-2161, 51-8011 and 19-4051. Read A_PCT10, A_PCT25, A_MEDIAN, A_PCT75, A_PCT90 and TOT_EMP. The [2025 national workbook](https://www.bls.gov/oes/special-requests/oesm25nat.zip) confirms all 15 wage points. Annual medians are $133,970, $122,890 and $110,240 respectively. Employment estimates are 15,280, 5,150 and 6,470. All three differ from the existing headcounts.

| Annual US medians | 2021 | 2022 | 2023 | 2024 | 2025 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Engineer | 120,380 | 122,480 | 125,460 | 127,520 | 133,970 |
| Reactor operator | 104,260 | 115,870 | 120,350 | 122,610 | 122,890 |
| Technician | 99,340 | 100,420 | 101,740 | 104,240 | 110,240 |

Ten of twelve earlier medians differ. The historical ranking changes. Operators show the largest proportional increase across these nominal estimates. Avoid interpreting these as individual raises. The [survey FAQ](https://www.bls.gov/oes/oes_ques.htm) explains overlapping samples and limitations on changes over time.

| Engineer state | Existing rounded USD | May 2025 USD |
| --- | ---: | ---: |
| Illinois | 144k | 134,510 |
| Virginia | 143k | 128,890 |
| Georgia | 138k | 132,440 |
| Pennsylvania | 133k | 133,250 |
| South Carolina | 132k | 126,570 |
| North Carolina | 131k | 131,850 |
| Tennessee | 124k | Unavailable |
| Alabama | 126k | 132,570 |

Use the source’s unavailable marker for Tennessee and Ohio. Do not estimate values from other occupations. The study lists the 20 states present in the engineer extract. The [BLS handbook](https://www.bls.gov/ooh/architecture-and-engineering/nuclear-engineers.htm) separates pay and geographic data. [O*NET](https://www.onetonline.org/link/summary/17-2161.00) places local wages and job openings within an occupation. Use those patterns for a clear route from a benchmark to relevant vacancies.

The dated private job index on November 25, 2026 contains 3,196 listings. Of 1,220 disclosing pay, Westinghouse Electric accounts for 553. Exclude 88 unclassified listings from category results. This fixture illustrates the layout only. Recompute from the site source during implementation and verify job destinations against active routes. No application, schema or data changes in this milestone.

## Section 23 critique

| Perspective | A · Compare | B · My role | C · Report |
| --- | --- | --- | --- |
| Art direction | Amber headline and helmet read as a Crew Call field guide. | Plum gives the selected wage strong contrast. | Editorial lead and annual series give context, with less immediate brand recognition. |
| Brand | Closest to discovery pages. Keep aligned axes quiet. | Repeated helmet links the role card to registration. | Anton and amber carry the identity without the mascot. |
| Product | Three comparable medians and inline job paths. Mobile needs more scrolling. | Most direct for a known role. Switching increases comparison effort. | Strong explanation of the spread, slower path to an individual wage. |
| Engineering | Native details, exact text and a common scale. | Preserve selection focus and announce changes. | Keep labels readable and the history table available without JS. |
| Search | Clear salary H1. Keep full occupation names in page text. | Add nuclear salary keywords to the production H1. | Strong report intent. Keep all three occupations visible to crawlers. |
| Worker walkthrough | Compare medians, expand one row and follow relevant jobs. | Select occupation and check the middle half before browsing. | Investigate annual estimates first. More effort for a quick offer check. |

This is a professional walkthrough. No interviews or measured preference. Inspected desktop and mobile captures. Reduced the introductory space, clarified median labels and the range key, aligned axis labels and corrected heading order and review landmarks. Chromium exercised all directions at 320, 390, 768, 1024, 1280 and 1440px. Checked expansion, role controls, Illinois and suppressed Tennessee figures, and document width. Axe reported no violations in initial states at 390 and 1440px. Live job navigation, assistive technology and production rendering remain for integration.
