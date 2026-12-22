# Salary guide · Retrieval and citation review

[Revised preview](reference.html) after 744bd58. Compare is the working base for this review. No approval or release is assumed. The owner wants fewer job prompts, a readable state comparison and reliable retrieval across the entire guide.

## Decisions

- Keep the helmet and common scale. State the three medians, country, data month and agency immediately. Separate the 2026 edition from May 2025 estimates. Use exact USD figures in the tables, with thousands explicitly labelled for rounded posting values.
- Show the role chart, employment and SOC identifiers by default. Add a native percentile matrix. The earlier study required JS to construct the page and interaction to expose exact figures. The application already renders salary content on the server. Preserve that strength.
- Replace the state selector with all 21 areas from the occupation extract. Default to alphabetical order. Sort by area or median if scripts run. Keep unavailable areas last for pay sorting. Show exact signed differences even where the desktop chart disappears on phones. States outside the extract are missing observations. Do not assign zeros or infer wages from hiring volume.
- Put BLS comparisons together. Give the history plot an adjacent five-release table. Put dated job advertisements afterwards, with sample concentration and exclusions before the reader draws conclusions. The source is the dated private index, not a verified live feed.
- No listing CTAs inside wage rows. One group of relevant links follows the report. The design prioritizes salary intent. This deliberately removes several direct category and location links from the study. Before integration check incoming and outgoing links and the role and state directories. Retain a compact route to both directories, accessible job alerts and existing contextual paths in a secondary area without repeating a promotion after each statistic.
- Every table has a caption, period, units, scoped headers, fragment, attribution and CSV. Copy citation uses the primary source where available. The private posting sample has no public source URL. At integration use stable absolute canonical table URLs in citations and short source notes on exports. Provide versioned snapshots for historic posting figures before claiming reproducibility.

## Retrieval checks

| Reader question | Stable target | Expected evidence |
| --- | --- | --- |
| What is typical US nuclear engineer pay? | #by-role and #percentiles | $133,970 annual median. Middle half $108,690 to $163,630. |
| What is the Illinois comparison? | #state-illinois | $134,510, or $540 above the US median. |
| What about Tennessee? | #state-tennessee | Unavailable. No invented estimate. |
| How did operator wages change? | #growth and #annual | $104,260 in May 2021 and $122,890 in May 2025. Overlapping samples and nominal dollars. |
| What does an engineering ad offer? | #posted-pay and #listing-ranges | 544 disclosures, median midpoint $116k. Different population from BLS. |
| How were hourly ads treated? | #posting-method | Annualized at 2,080 hours. |

Run `node docs/crew-call/salary/verify.mjs` from the repository with Playwright Chromium or set CHROMIUM_PATH. The check disables page scripts, blocks auxiliary requests and verifies native tables, export parity, local fragments and all seven FAQ answers against JSON-LD. The fixture values are fixed. Keep these tests separate from a future production test of dynamic counts.

## Release safeguards

Keep the study private and excluded from indexing. The public route should remain /nuclear-salary with /salary redirect, canonical, title, description, social metadata, breadcrumb, existing section fragments, HTML sitemap link, sitemap-static.xml entry and robots access. Check status, rendered source, crawlable links and snippet eligibility on the real host. Restore the full site shell. Keep occupation definitions, state context and historical limits. Recheck reactor counts with NRC before restoring that context. Verify shared assets, URL Inspection and Search Console coverage after an authorized release.

Use one reviewed source for visible claims, tables, charts, exports and structured fields. Cite annual BLS workbooks and record vintage and changes. For any publication date or byline, use real editorial information. Match FAQ markup to the visible text. Avoid unsupported rich-result claims and avoid marking this report as a job listing. Google’s [AI features guidance](https://developers.google.com/search/docs/appearance/ai-features) describes standard search eligibility and no special schema requirement. Follow the [W3C table guidance](https://www.w3.org/WAI/tutorials/tables/). Eligibility and extractability cannot guarantee rankings, AI citations or traffic.

## Implementation after 5111ca2

The owner approved the revised design. The notes above record the study. The application keeps all five original section ids, methodology heading, redirect, canonical, original title, social metadata, footer alerts and the links to active roles and report areas. Role and location links are grouped after the report. The salary share image uses the same three medians. The FAQ schema is generated from the seven visible answers. No unverified reactor counts or inferred starting wages were carried forward. The report focuses on wage comparisons. Existing plant and outage pages remain available via site navigation.

Use e2e/salary-guide.spec.ts for the application. The earlier verify.mjs is for the study only. The live aggregates recalculate from the published job index, including category exclusions and employer concentration. CSV files retain the source period. Keep a copy if citing the changing listings sample. No public version archive has been added.
