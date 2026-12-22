# Public authentication · Design decision

**Approved and integrated after c0bc3b4.** Use Split for account choice and registration from 900px, Compact for login and password recovery, and one column below 900px. The studies below document the earlier review.

[PublicAuth](../../../src/components/auth/PublicAuth.tsx) scopes layout and messaging to the six public routes. Google’s light button artwork supplies the local G. The existing actions, consent check, progress indicator and direct links between roles remain. The job duration follows the same source as pricing. Authenticated onboarding keeps its existing layout. See the [handover](../../../crew-call-handover.md) for verification.

## Audit and evidence

The existing [public routes](../../../src/app/%28auth%29) already share [fields and forms](../../../src/components/auth) and [server actions](../../../src/lib/auth/actions.ts). They use the earlier centered account shell. Pricing now promises a free listing before opening employer registration. Keep that promise visible. A worker entering from Save should retain the safe return to the intended job. An existing account holder needs login without choosing a role. Preserve the direct links between signup types, role-specific Google flow, safe redirects, server errors and the employer setup progress indicator in integration. The study simplifies navigation and progress to isolate layout.

- Login accepts Google or email and password. Retain the show control, forgot link, failure feedback and registration redirect.
- /signup separates intent before collecting information. Keep both free options. Job seekers enter their name, email and password. Employers add company and work email. Acceptance of Terms and Privacy gates both account creation paths.
- /forgot-password keeps the same conditional confirmation regardless of whether the address exists. /reset-password needs a recovery session. Preserve the eight-character minimum, confirmation, mismatch and expired-link recovery. The preview simulates both destinations. Stop before authenticated onboarding, employer verification and dashboard.
- [web.dev on sign-in](https://web.dev/articles/sign-in-form-best-practices) supports visible labels, appropriate keyboards and password reveal. [Its signup guidance](https://web.dev/articles/sign-up-form-best-practices) supports clear account creation, minimal fields, autofill and federated access. Keep current password manager attributes and paste support. Do not introduce new account requirements.
- Public forms have a utility purpose. Check titles, descriptions, inherited canonical and robots behavior, return query privacy and links to help, legal pages and public browsing before integration. Keep private states out of indexable content.

## Section 23 critique

| Perspective | Compact | Split |
| --- | --- | --- |
| Art direction | Small A3 punctuates the heading. One reading column. | A larger helmet and amber panel carry the page at desktop size. |
| Brand | Familiar header keeps frequently used tasks quiet. | Stronger transition from pricing but considerable empty space during recovery. |
| Product | Help and identity stay together. Keep the signup prompt on one line where possible. | Employer context stays beside longer forms. Eye travel increases for login. |
| Engineering | Best fit for existing primitives and current source order. | Test reflow at the transition, keyboard focus, errors and browser zoom. |
| Search | Direct, descriptive page headings. | Same content order. Avoid splitting headings or adding promotional copy to fill the panel. |
| Visitor walkthrough | Quickest visual path to a returning login by inspection. | Clear entry proposition for hiring. No visitor preference or speed claim. |

## Private review

Copy index.html to public/study/auth.html in the isolated preview only. Select layout and screen or use ?layout=compact#login and ?layout=split#employer. No real inputs for credentials, storage, account actions or email. The first example login shows a retry message. The password control reveals only example text. The desktop layouts and common mobile flow are visual studies, not functional auth tests.

Chromium checked eight states per layout at 320, 390 and 1440px without document overflow. Inspected desktop and phone captures. Exercised consent gating, demo sign-up, reveal, login error, recovery confirmation, expired link and retry. The fixed examples cannot validate autofill, mobile keyboards, real error focus, redirects or delivery. No worker interviews.

## Suggested flow after a50aa56

Select Suggested flow or open /study/auth.html?layout=flow#signup. Use Split on desktop for account choice and both registration paths, Compact for login and recovery, and a single column below 900px. The left panel points to the community, the outage tool or pricing, according to intent. Verify community destinations before release. No endorsement, reach or testimonial is implied.

The existing AuthShared button has a multicolour G. The study previously omitted it. The study now embeds the G rendered from the light Android + Web SVG in [Google’s button assets](https://developers.google.com/identity/branding-guidelines). Use Sign in with Google on login and Sign up with Google on registration. Terms still gate both signup methods.

Checked all eight states at 320, 390 and 1440px, logo loading, consent gating, simulated failure and recovery in Chromium. No horizontal document overflow observed. Fixed examples only. The owner subsequently selected this flow.
