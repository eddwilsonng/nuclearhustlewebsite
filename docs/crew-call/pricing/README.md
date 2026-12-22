# Employer pricing · Private study

**Decision requested** — Choose Board, Rates or Calendar before integration. Recommend Board. Public pricing should answer what posting costs, where a vacancy appears, how long each benefit runs and whether clicking starts a payment. The employer account and all steps after login belong to a separate project.

## Audit at 3332b92

The [current page](../../../src/app/pricing/page.tsx) gives employers a clear free offer and itemized benefits. Two equal panels and repeated prices make the upgrade look like a second listing plan. The primary in-content posting link follows both panels and all the benefits. In the private Chromium baseline its top was at 1,029 CSS pixels on desktop and 1,468 on a phone. Header access remains available. These are layout measurements using the preview shell and fallback Geist, not evidence of lost sales.

The [navigation](../../../src/components/site-nav.ts) takes direct posters to employer registration with a return target of /dashboard/jobs/new. Keep this shortcut. Someone coming from Feature a job has a different question. Show the benefit before asking for an account. Explain external applications versus emailed CVs, the management dashboard and multiple roles or invoice contact. No audience numbers or placement outcomes are assumed.

The [offer](../../../src/lib/jobs/featuredOffer.ts), [listing duration](../../../src/lib/jobs/expiry.ts), [terms §8](../../../src/app/terms/page.tsx) and [digest model](../../../src/lib/email/digestModel.ts) support a free 60-day US listing and a one-time $99 Featured upgrade with 30 days of priority, homepage visibility and inclusion in each Monday digest during promotion. A full refund applies if it never goes live as Featured. The checkout webhook sets featured_until without changing the listing expiry. Confirm late-upgrade handling separately before promising service beyond the original listing. Calendar only demonstrates intervals that fit.

## Reference findings

Reviewed public page content and link paths. These are observations about positioning and navigation, without claims about conversion or visual testing of competitor products.

- [Roadtechs](https://www.roadtechs.com/) gives industrial employers a direct Post A Job path alongside Pricing Plans. Preserve that separation. Its pricing request returned the home shell, so no plan details were inferred.
- [Dribbble Hiring](https://dribbble.com/hiring) explicitly names listing, highlight and pin benefits with a pin duration. Show the concrete placement and duration. Its subscription model would misrepresent this offer.
- [Wellfound](https://wellfound.com/recruit/overview) shows role and employer examples in recruitment messaging. Use a labelled sample to explain placement, without implying an endorsement.
- [ProBlogger](https://problogger.com/jobs/post-a-job/) carries the starting price to employer registration. Test whether the free promise survives the public signup handoff in the next study.

## Section 23 critique

| Perspective | Board | Rates | Calendar |
| --- | --- | --- | --- |
| Art direction | Amber masthead and helmet overlapping the sample make the job board the illustration. | Ruled prices feel like a trade rate sheet. Less distinctive. | Plum field and time bars give clear contrast but compete with the vacancy message. |
| Brand | Familiar worker-facing typography gives the employer a view of their audience. | A3 and the short labels temper a transactional layout. | Strong type, less character without A3. |
| Product | Toggle the same role between positions. Illustrative order could be mistaken for a ranking guarantee, so the caption names the group. | Quick comparison. The upgrade can still look like a competing plan. | Slider distinguishes durations but risks implying scheduled activation. Keep it illustrative only. |
| Engineering | Keep a stable sample and pressed states. Preserve full terms outside the toggle. | Fewest moving parts. Mobile action originally followed both lists. | Native range supports keyboard input. A real scheduler would exceed scope. |
| Search | Strong free posting intent. Include Featured job pricing in title and descriptive headings. | Clearest pricing H1 and parallel benefit lists. | Numeric headline alone is weaker for US nuclear recruitment queries. |
| Employer walkthrough | Most direct explanation of paid visibility. | Best repeat visit for checking price. | Best for thinking about time, least helpful for seeing placement. |

No employers participated. Ask a first-time poster to identify the amount due today, the length of each benefit, where the job appears, and what happens if filled early. Check that they can find returning login and invoice help.

## Integration contract

Baseline H1 “Post for free. Get more visibility with Featured.” Keep the title “Featured Job Pricing | Nuclear Hustle”, US scope, description, canonical /pricing, Open Graph, BreadcrumbList and WebPage with ItemList of both USD Offers. Use existing shared offer values. Preserve registration with encoded redirect, /login, /terms and mailto:nuclearhustle@gmail.com. Restore the real header, footer and signed-in link conditions when approved. Verify server HTML, internal destinations, schema and script-free reading against the same source. The study has a shortened review header, hardcoded offer snapshot, noindex and a comparison picker. Only Board is the script-free default. Do not publish this harness.

## Reproduce

From this directory run `python build.py /path/to/private-copy/public/study/pricing.html` before starting the isolated Next server with the approved /crew assets. Open /study/pricing.html?v=1, 2 or 3. Add &solo to hide the picker. Run `CHROMIUM_PATH=/usr/bin/chromium node check.cjs http://localhost:3000` with the repository Playwright dependencies available. Picker adapted from [Emil Kowalski's prototype skill](https://github.com/emilkowalski/skills/tree/82d613b/skills/prototype) under the enclosed MIT license.

## Refinement and evidence

Replaced an unsupported arrow glyph with an inline vector, shortened the mobile eyebrow and moved Rates' action above both rows after it began at 908px on a 390px screen. Refined Board's price sentence to make the one-time fee explicit.

| Width | Existing action Y | Board | Rates | Calendar |
| --- | --- | --- | --- | --- |
| 390 | 1468 | 341 | 316 | 341 |
| 1440 | 1029 | 539 | 335 | 529 |

Chromium at 320, 390, 768, 1024 and 1440 CSS pixels showed no horizontal document overflow across the three studies. Inspected desktop and phone screenshots. Axe reported no violations in the three initial 320px states. Checked placement switching, keyboard activation, FAQ, variant URL and reload, range End and the actual signup destination including its redirect. No form submitted. These are isolated checks, without a conformance or conversion claim.

## Board revision after c71b0d6

The owner liked the free headline and the idea of comparing placements. Both states carried the same highlight, the price interrupted the introduction and the side-by-side comparison gave both offers equal prominence. This feedback applies to Board only.

Keep the first message about a free 60-day post. Give the optional $99 upgrade its own link and lead the comparison with a plum band covering the pinned group, homepage and Monday digest for 30 days. Standard follows with the features shared by every listing. The sample removes the highlight, badge and dark mark in Standard. Its captions distinguish ordinary discovery from the added placements. They illustrate distribution, without promising clicks or exclusive top rank.

Review the private study at /study/pricing.html?v=1&solo. The Rates and Calendar templates are unchanged. Await owner review before integration.

Chromium verified both states at 320, 390, 768, 1024 and 1440px without horizontal overflow. The Standard row computed transparent at all five widths. Axe reported no violations in either 390px state. Keyboard switching, FAQ, variant reloads and signup handoff passed. Compared the two untouched templates against the previous HTML.
