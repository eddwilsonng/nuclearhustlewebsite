# Crew Call homepage review

Earlier review target [432bc90](https://github.com/eddwilsonng/nuclearhustlewebsite/tree/432bc90252d407d1d7a112931f10f13d1761a6e9). The implementation is ready for user review. Production sign-off remains open. The companion [design guide](design.md) describes the current route boundaries.

## What changed

The homepage pairs the A3 helmet with a search-first masthead, community links and a field filter. Paid listings sit in their own section with a promotion link. Published pay is a separate attribute. The FAQ uses native disclosures. At narrow widths, the search fields share an outline and Post a job stays in the signed-out header. Search, job details and company screens share these design rules. Private studies stay outside the public repository.

## Homepage verification after compact listings

The original brief centres on the brand system and homepage. The compact homepage at [df116f2](https://github.com/eddwilsonng/nuclearhustlewebsite/commit/df116f2) was checked again in the private preview after the plant work. The preview uses a saved job feed and sample employer listings.

- At 1440 × 900, four complete listings fit before scrolling. At 390 × 844, two fit. Titles and job mix affect these counts. These measurements do not demonstrate faster job discovery.
- Chromium showed a single H1 and no horizontal document overflow at widths of 320, 390, 768, 1024 and 1440 pixels. Automated axe checks reported no violations at 390 and 1440. Enter opened the first FAQ at 320. Manual accessibility testing remains open.
- All 44 distinct root-relative destinations outside individual job pages from the saved live HTML remained present. The title, description, canonical and parsed Organization, WebSite and FAQPage data matched.
- Next, compare the existing and compact homepages with new visitors using the same vacancies. Record what they understand after five seconds and whether they can find a recent Illinois engineering role, identify pay and reach the employer. Record errors and time separately. AI critique and browser checks cannot establish visitor preference or recognition.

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
3. Check Safari, Android, screen readers, keyboard order, enlarged text and reduced motion. Ask new visitors what the site does after five seconds. With matched job data and alternating versions, time finding an Illinois engineering job, identifying salary and date, saving the listing and finding employer pricing. Record completion and confusion. Run a separate unlabelled preference and recognition comparison. No independent user outcomes are claimed.

## After release

Compare equal four-week windows by device, traffic source and available jobs. Check search-to-detail visits, apply clicks, confirmed subscriptions, posting completions and repeat visits. Review indexed pages, organic clicks and field performance by template. Verify event coverage first. Investigate drops alongside job volume and seasonal changes. Extend the existing directory and detail patterns only after reviewing these findings. Treat new features such as a map as a separate scope decision.
