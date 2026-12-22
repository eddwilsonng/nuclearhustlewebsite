# Nuclear Skills Report · Design review

[Compare two directions](index.html). Recommend A, Rankings, with B’s two-role comparison before the category breakdown. Await owner review. This is a static design study outside the application.

## Audit and evidence

The [existing page](../../../src/app/nuclear-skills/page.tsx) calculates frequencies from the published job index. Each listing contributes at most once to a normalized term through [groupSkills](../../../src/lib/skills/taxonomy.ts). The denominator is the subset with extracted tags. It differs across categories. Job descriptions may mention optional qualifications, equipment or work context. Avoid claims that a tag establishes a legal requirement, training value or a current vacancy.

The November 25, 2026 index contains 3,196 listings with 2,253 tagged (70.5%). The study recalculated the categories from that snapshot. NRC Regulations appears 524 times, ASME Codes 299 and I&C Systems 285. Senior reactor operator license tags appear in 259 listings and unescorted access in 277. All are mentions. Percentages may overlap. A positive count with a share below 0.1% is labelled accordingly. The existing report rounds small shares to 0%. The comparison highlights the larger share for each row using the two actual denominators. The combined rows are the union of each role’s three leading skills. No category with fewer than 20 tagged listings is ranked. Security has 13 tagged listings. The six ranked categories cover 2,053 tagged listings. The remaining 187 outside these categories and security still count in the overall figures.

The existing H1 asks what skills and certifications nuclear employers request. Preserve the public /nuclear-skills canonical, 2026 skills and certification search intent, data-led description, unchanged role URLs and link to /nuclear-salary. Preserve original qualifications, thin samples, repeated-skill count, category coverage, all category pathways and dates in integration. Keep text tables and role summaries in the first response. Use the salary guide's attribution, CSV and section links. The study simplifies navigation and omits live job counts, export controls and the original sidebar. Recalculate from the shared taxonomy at integration. No additional extraction or changes to profile tags.

## Research

- [O*NET reactor operator profile](https://www.onetonline.org/link/summary/51-8011.00) separates software, knowledge, essential and transferable skills. Keep distinct headings for skills, licenses and access.
- [10 CFR Part 55](https://www.law.cornell.edu/cfr/text/10/part-55) covers operator licensing. [10 CFR 73.56](https://www.law.cornell.edu/cfr/text/10/73.56) covers plant access authorization. Link definitions separately. The frequency tables describe tags in listings and cannot determine licensing eligibility.
- Check the untagged share, employer mix, ambiguous aliases, deduplication and variation in extraction quality before using rankings to make claims about the broader industry.

## Section 23 critique

| Perspective | A · Rankings | B · Compare roles |
| --- | --- | --- |
| Art direction | The amber heading, helmet and compact lead match the salary reference. The table carries the argument. | A plum opening and warm panel frame a specific decision. The comparison takes space on narrow screens. |
| Brand | Strong continuity with the guide. | Amber cells show higher shares. Keep numbers readable without color. |
| Product | Quick route to skills, credentials and access. Readers must scan farther for their role. | Makes category mix visible. Engineering and maintenance give a useful first comparison. The default pair may be irrelevant to some visitors. |
| Engineering | Native headings and scoped tables. Simplify bars on small screens. | A single interactive module. Disallow self-comparison and retain denominators as roles change. |
| Search | Immediate answer with period and source. Keep detailed role content in HTML. | Use a descriptive production H1 and supplement the static report. Avoid generating separate URLs for arbitrary pairs. |
| Visitor walkthrough | A candidate can check the leading certification and distinguish it from site access. | A worker switching careers can see which terms recur in both categories. The comparison cannot establish qualification. |

Professional critique only. No preference or outcome measured with users. After inspection, added per-cell counts, adjusted phone selectors and retained only the skill keys needed for the comparison. The report remains a preview pending selection.
