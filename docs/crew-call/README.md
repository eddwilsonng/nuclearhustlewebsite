# Nuclear Hustle · Crew Call project record

**Resume here on `design/crew-call-search`.** The creative review and resulting homepage refinements are complete. The next task is to close the remaining homepage verification gaps in sections 24–25. Start with the manual keyboard and enlarged-text checks below.

[Original 31-section brief](original-brief.md) · [Design system](../../design.md) · [Verification and release notes](../../crew-call-handover.md) · [Homepage source](../../src/app/page.tsx)

The original brief is preserved verbatim. Its Stage 1 instruction describes the starting point. The owner subsequently selected Crew Call, approved A3 and authorised implementation. Use this record for later decisions. Last evidence update before this record was `7b1ca24`.

## Work already done

| Brief | Outcome | Evidence |
| --- | --- | --- |
| Sections 1–13, 28 and 31 | Reviewed the existing live site and visual references, explored three interactive directions, compared desktop and mobile presentations and selected Crew Call. | Private A/B/C prototypes, screenshots, mascot studies and baseline remain in the separate creative archive. The selected [illustration and type files](../../public/crew) are on this branch. |
| Sections 14–22 | Implemented the responsive homepage, search, community links, featured section, job rows, navigation, FAQ disclosures and design system. | [Homepage styles](../../src/app/crew.css), [components](../../src/components/home), commits 702f6f3 through f4a12be. |
| Section 23 | Completed critique and iteration. Compared the existing site, Crew Call and a compact variant. Retained the hero and phone layout, tightened tablet and desktop rows. | 432bc90 and df116f2. The matched desktop sample went from two to four complete listings at 1440 × 900. |
| Sections 24–25 | Compared metadata, schema and internal links. Ran responsive, automated accessibility, browser and local performance checks. The AI review measured layout. Independent visitor outcomes remain unknown. | [Recorded results and limitations](../../crew-call-handover.md), e731e2a and 7b1ca24. |
| Sections 26–30 | Documented design decisions, risks and measurement recommendations. Implementation stays on the design branch. Production sign-off is open. | [Design guide](../../design.md) and [handover](../../crew-call-handover.md). |

## Decisions to retain

- Use the smiling A3 helmet, lowercase wordmark, amber and plum, Anton headings and DM Sans body text. A1 is archived for possible creative work.
- Keep “Find your next nuclear job.” and “Post a job”. Search leads, with Facebook and LinkedIn below. Only expandable menu controls get chevrons.
- Separate paid featured placements from ordinary jobs. Keep the promotion link, show salary when supplied and keep each FAQ question visible.
- Preserve existing URLs and location pages. The reference for the original site is www.nuclearhustle.com. Keep experimental prototypes private.

## Later work outside the homepage brief

Search and location filters (eebb785, fdc7483), job detail, account stars and Copy link (153bc0a, fff2ca6), companies (7fe4b6b, 818e3e5) and plant directory and profiles (4108538, 91a3768) are implemented on this branch. The plant illustration has no vapour lines. Existing outage information remains on plant pages. The proposed standalone outage redesign is paused.

## Where to continue

1. Check the current homepage using keyboard alone and at 200% zoom. Follow the skip link, menus, search, field filter, featured and ordinary job links, FAQ and alerts. Check focus visibility and order, clipping, reflow and return navigation. Record the browser, viewport and findings. Fix confirmed homepage issues and retest.
2. Track remaining real-device, screen reader and independent visitor checks separately. The comparison exercise has been prepared. No participant results have been recorded. Do not substitute AI preferences for observed results.
3. Use the handover for staging-only flows, existing lint failures, weekly picks, release-feed checks and post-launch measurement. Preview fixtures cannot validate payments, email or account persistence. Infrastructure review, merge and deployment remain deferred.

Update this record as work is verified. Keep the original brief unchanged. No merge or production deployment without explicit approval.
