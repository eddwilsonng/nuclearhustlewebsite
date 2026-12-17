# Nuclear Hustle · Crew Call project record

**Resume here on `design/crew-call-search`.** The creative review and resulting homepage refinements are complete. The owner confirmed validation is complete. Following the [31-section review](brief-review.md), the state directory is ready for design review. Start with /jobs/illinois. Release approval remains separate.

[Original 31-section brief](original-brief.md) · [Design system](../../design.md) · [Verification and release notes](../../crew-call-handover.md) · [Homepage source](../../src/app/page.tsx)

The original brief is preserved verbatim. Its Stage 1 instruction describes the starting point. The owner subsequently selected Crew Call, approved A3 and authorised implementation. Use this record for later decisions. Last evidence update before this record was `7b1ca24`.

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

Search and location filters (eebb785, fdc7483), job detail, account stars and Copy link (153bc0a, fff2ca6), companies (7fe4b6b, 818e3e5) and plant directory and profiles (4108538, 91a3768) are implemented on this branch. The plant illustration has no vapour lines. Existing outage information remains on plant pages. The proposed standalone outage redesign is paused.

## State directory milestone

The [state template](../../src/app/jobs/%5Bstate%5D/page.tsx) reuses Crew Call search, A3, local role counts, featured placement and save controls. The location is prefilled. More jobs and Back to results retain the numbered directory URL. State-and-role, national role, discipline and outage templates are unchanged.

- Compared Illinois before and after with the same preview feed. All 76 distinct root-relative anchor destinations, title, description, canonical and three JSON-LD blocks matched. Single-position metadata now uses singular wording.
- Inspected Chromium captures of Illinois and North Carolina at 320, 390, 768, 1024 and 1440 pixels with no horizontal document overflow. Included the 320px District of Columbia case with one job. Illinois axe checks at 390 and 1440 reported no violations for the selected WCAG A/AA tags.
- Both [state directory checks](../../e2e/state-directory.spec.ts) and the homepage keyboard obstruction regression passed. Changed TypeScript files passed ESLint and the project passed type checking. These were targeted development-preview checks with the branch feed and a sample featured placement. Signed-in persistence and release verification remain separate.

## Where to continue

**Sections 24–25 after fd156ef.** The fixed analytics notice obscured keyboard focus on short screens. The homepage now puts the notice after the footer while keyboard focus moves through content. Seven targeted Chromium checks passed, including new coverage for focus obstruction and simulated alert errors and retry. See the [keyboard and zoom evidence](../../crew-call-handover.md#keyboard-and-zoom-after-fd156ef). The original brief and approved design are unchanged.

1. Review Illinois alongside North Carolina and the existing Illinois engineering destination. Decide whether to extend the pattern to state-and-role and national role pages. The standalone outage redesign remains paused.
2. Keep the completed validation round closed. The handover preserves the earlier protocol and limits on what can be claimed.
3. Use the handover for staging-only flows, existing lint failures, weekly picks, release-feed checks and post-launch measurement. Preview fixtures cannot validate payments, email or account persistence. Infrastructure review, merge and deployment remain deferred.

Update this record as work is verified. Keep the original brief unchanged. No merge or production deployment without explicit approval.
