# Crew Call · Remaining website scope

**Owner decision after 3332b92** — Public pages only. Include public login, registration for both roles, password recovery and public prompts. Stop at authentication. Signed-in onboarding, posting, payment, account and dashboard screens belong to another project. The approved pricing page is integrated.

| Public sequence | Current status |
| --- | --- |
| Pricing and employer proposition | Approved Board integrated on the branch |
| Login, registration, forgotten and reset password | [Approved combined flow integrated](auth/README.md) |
| Salary and skills reports | [Salary reference integrated](salary/README.md). [Two Skills Report directions ready for review](skills/README.md). |
| Weekly picks, alerts and unsubscribe | Partial |
| About, Contact, legal pages and HTML sitemap | Outstanding |
| Public recovery states and share imagery | Partial |
| Public consistency and verification | After design |

## Earlier inventory at 3332b92

The following records the original whole-site audit. The public sequence above supersedes its priorities and suggested first-post scope.

## What is counted

At `cb71af9`, `git ls-files 'src/app/*page.tsx'` identifies 55 Next page files. The 25 outside auth and dashboard comprise 12 Crew Call templates, 12 earlier layouts and one redirect. The other 30 are 11 authentication and setup files (including one redirect), 11 customer dashboard pages and eight admin pages. A dynamic template counts once. API responses, dialogs, shared layouts and social images are tracked separately. This is an implementation inventory, not a measure of effort or traffic.

The [design guide](../../design.md) and [Crew Call stylesheet](../../src/app/crew.css) scope branding to a page wrapper. A shared icon, menu, form or button does not establish that the whole journey is restyled. Status below describes design coverage. P1 is the proposed next study, P2 the next public and account priorities, P3 smaller extensions or consistency work. The ordering is a professional judgement without conversion or Search Console data.

| Experience and routes | Status | Priority and reason |
| --- | --- | --- |
| Identity, navigation on Crew Call pages, `/`, `/jobs`, `/job/[slug]` | Completed | Preserve. Search, public stars, copy and apply entry are implemented. Homepage validation is closed. |
| `/jobs/[state]`, `/jobs/role/[category]`, `/jobs/[state]/[category]`, `/jobs/role/[category]/[discipline]` | Completed | Review existing builds. Preserve numbered results, return paths and crawlable local and occupational links. |
| `/companies`, `/companies/[slug]`, `/plants`, `/plants/[slug]`, `/outages` including timeline | Completed | Keep operator and plant relationships, unit history links and dated forecast language. Live verification is separate. |
| Hiring links → `/pricing` and `/signup/employer` | Partially completed | P1. Crew Call introduces the offer. Both landing screens retain the earlier identity at the point of commercial commitment. |
| `/onboarding/verify`, `/onboarding/company`, `/dashboard/jobs/new`, `/dashboard/jobs/[id]/posted` | Outstanding | P1. First post spans email, company, listing and optional checkout. Preserve progress, validation, free publication and recovery. |
| `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/onboarding` | Outstanding | P1 for shared form and return behaviour, P2 for remaining screens. Both audiences rely on safe redirects, role choice and recovery. |
| Save → `/signup/job-seeker`, `/onboarding/profile`, `/dashboard/saved` | Partially completed | P2. Public controls and return intent exist. The setup and saved list use earlier templates. Check interrupted signup, open, closed, empty and remove failure states. |
| Direct application, flagging, `/dashboard/applications` | Partially completed | P2. Crew Call frames existing forms. Review guest and stored CVs, errors, success and application records. External careers sites remain outside scope. |
| `/dashboard`, `/dashboard/profile`, `/dashboard/settings` | Outstanding | P2. Shared workspace for two roles. Keep compact navigation, setup, preferences, company editing and destructive confirmations. Evaluate targeted token and form changes first. |
| `/dashboard/jobs`, `/dashboard/jobs/[id]/edit`, `/dashboard/jobs/[id]/applications`, `/dashboard/applicants` | Outstanding | P2. Reuse posting fields. Cover expired and featured listings, application review, status changes and protected CV access. |
| `/alerts`, `/this-week`, unsubscribe response | Partially completed | P2. Embedded signup exists. Standalone pages use earlier templates. Weekly picks links to signup for alerts despite the account-free digest. Review the destination and distinguish curated picks from all new roles. |
| `/nuclear-salary`, `/nuclear-skills` | Outstanding | P2. Strongest independent search-led study. Preserve role and state links, salary sources, units, FAQ schema, skills taxonomy, dated denominator and coverage limits. Test long tables and section navigation on phones. |
| `/about`, `/contact` | Outstanding | P3. Extend one reading layout for purpose, credibility and contact paths. No separate creative study proposed. |
| `/privacy`, `/terms`, `/dmca`, `/accessibility`, `/sitemap` | Outstanding | P3. Apply shared typography and shell, preserve wording, anchors and link groups. Check whether the HTML sitemap inherits the root canonical and missing direct alerts link. |
| Expired listing, missing record, loading/error, consent, social images | Partially completed | P3 with affected journeys. Middleware's standalone 410 and site/job share images retain earlier colours. Include the weekly social image and shared email shell in a later brand consistency review. Review default 404, dashboard loading/error and cross-route focus. Preserve duplicate 301s and recovery links. |
| `/salary` → `/nuclear-salary`, `/onboarding/employer` → `/onboarding/company` | Completed routing | Keep redirects. No independent screens. Preserve /status, /home-v2 and /jobs-v2 aliases too. |
| `/dashboard/admin` plus email, jobs, both job editors, LinkedIn, review and scrape | Deferred | Internal operations. Regression-check shared controls. No public redesign case established. |
| Connected services, infrastructure, staging, release | Deferred | Complete design and consistency first. Retain the [handover](../../crew-call-handover.md) gates. |

## Why the first post comes first

[Navigation](../../src/components/site-nav.ts) sends Post a job straight to employer signup with a return to the job form. Feature a job leads to [pricing](../../src/app/pricing/page.tsx). The two paths answer different questions. A hiring manager should be able to tell what goes live for free, when a charge happens and how applicants will reach them. This decision affects listing supply and paid visibility. It also gives both audiences reusable form patterns. Salary and skills have a stronger informational search case but fewer dependencies on other journeys. Revisit this ordering if landing or funnel evidence warrants it.

| Before | After to test | Why |
| --- | --- | --- |
| Pricing repeats the offer across an introduction and separate option panels. | Show one standard listing and the incremental benefit of featuring it, with both durations adjacent to the price. | A free 60-day listing and an optional $99 upgrade for 30 days can be mistaken for competing listing lengths. |
| Direct signup and pricing lead into the earlier four-step setup. | Preserve both entrances and the intended return. Show where the draft, publication and optional upgrade occur. | Returning employers should reach the form directly. Job seekers need a clear wrong-account recovery path. |
| The posted screen handles checkout results after the job exists. | Test the already-live job link alongside pending confirmation, cancellation, failure and missing terms. | A cancelled upgrade should never suggest the job was lost or encourage duplicate posting. |

Before design, capture both paths on phone and desktop and review hiring references. Baseline the pricing H1 “Post for free. Get more visibility with Featured.”, US targeting, title, description, canonical, Open Graph, BreadcrumbList and both USD Offers. Compare server HTML, meaningful links, keyboard order, touch and error recovery. Keep amounts and durations sourced from featuredOffer and expiry. Test both external and email application routes in the prototype. Apply the six Section 23 perspectives and refine before approval. Use the existing [marketplace tests](../../e2e/flows/marketplace.spec.ts) later on controlled staging.

## Boundaries

Preserve the original [brief review](brief-review.md) as historical evidence. Its directory and outage recommendations were subsequently completed. Sections 4, 7–9 and 12 have limits on archived evidence. Emil Kowalski's design engineering review guidance was consulted for this audit. This does not reconstruct prior research. Sections 24–25 and 30 still require care with claims about rankings, AI citations, accessibility, production performance and outcomes. No visitor research or transaction test was conducted here. Retain the weekly selection edge cases and known lint issues for the agreed later checks.
