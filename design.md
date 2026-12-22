# Nuclear Hustle Design

## Crew Call · Homepage and shared patterns

The homepage, /jobs and its state, role, state-and-role and discipline directories, /job/[slug], /companies, /companies/[slug], /plants, /plants/[slug] and /outages use the following rules in preference to the earlier site guide below. Other routes retain their existing layouts. The small browser icon is shared across routes.

### Identity

Use the A3 smiling helmet from `public/crew/helmet.svg` once in the search area, facing the job list. Keep the speed lines and the N intact. Use the outlined lowercase lettering in `wordmark.svg` at its original proportions with at least one lowercase letter height of clearance. Keep the accessible home link named Nuclear Hustle. For browser tabs use the simplified face in `icon.svg`. A1 stays in the external design archive for possible film work. It has no placement on the website or social channels.

### Colour and type

The homepage tokens live in `src/app/crew.css`. Amber #EEB85E identifies the search area and email invitation. Plum #271339 is used for primary text, outlines and actions. Use warm white #FBF8F3 behind listings, #5A4B60 for details and #CFC6C5 for decorative dividers. Keep the orange helmet accent inside the illustration. Use Anton regular in uppercase for short headings and DM Sans for reading, controls and job titles. Both Latin fonts and their licences ship locally. Use Lucide line icons for actions and keep a visible verb on primary buttons.

### Layout and behaviour

Use 5% page gutters up to a 1340px content width. Keep the amber background full width. Above 1110px, centre the headline, search and helmet within 84% of the viewport up to 1180px. On smaller screens align them to the page gutters. Keep the community links beneath the form. The state, role and operator index sits alongside results and moves below them at 1023px. State bars compare openings with the leading state. At 700px the search fields stack and job details move under the title. Keep the first listings visible on a typical phone without scrolling past a separate introduction.

Use JobRow for each single-link listing. Keep featured order from the data source and omit unknown pay. The logo falls back to initials when no image is available. BoardFilters puts the selected field in the URL. Search submits to /jobs with that field, title or company and location.

Show every matching listing with an active featured window once in the highlighted section above the ten latest standard roles. When a placement expires the role returns to its normal position. Salary disclosure has no effect on placement. Link Feature a job to /pricing. Use the shared offer for the price and duration when the section is empty. Retain links in the initial HTML, visible keyboard focus, accessible form labels and the live result count. The helmet nods on hover and rises slightly when a search field receives focus. Community links pair the platform icons with text. Honour reduced motion preferences for the helmet, job marks and link transitions.

Keep each FAQ question visible in its own native disclosure. Generate answers and schema from the same source. Keep roles and states in separate menu groups and provide keyboard focus indicators. Reserve navigation chevrons for buttons that expand a menu. Use a highlight for direct destinations. Show the free listing duration and paid placement duration separately. Reuse the existing alert form and employer routes. Scope Crew Call styles to pages using the crew wrapper. The mobile menu uses a shared stylesheet across all routes with the site header. Test search results and job detail pages together, including saved jobs, long titles, application links and returning to filtered results.

### Job search results

Use JobSearch on both the homepage and /jobs. Submit keywords and location together. Preserve the current role, company and salary requirement when editing the query. Each filter change returns to the first page and writes a URL that can be shared. Keep the role counts scoped to the other selected filters. At 1000px and below, the Filters button reveals the same controls above the results. Keep applied filters visible when collapsed.

Use the same location parameter for typed searches and the State dropdown. Selecting a state replaces the city query. Count matches using the job state slug, keeping role, company, salary and keyword constraints. Keep the state directory links in server-rendered HTML. State and state-plus-role searches with listings point to the corresponding directory canonical. Other filtered searches use noindex, follow. Preserve the numbered URLs for unfiltered results and the existing state sitemap.

Use the compact amber search area, then show the result count and the first 20 matches. Numbered links start at a specific page. Load more appends the next group in place. Use a separate save control next to each listing and keep the job title linked to its detail page. Preserve state and role destinations below the results. For empty results, allow visitors to remove filters or sign up for the weekly digest.

### State job directories

On /jobs/[state], show the breadcrumb and state name above a search prefilled with the location. Editing the search leads to /jobs. Direct role links lead to the existing state and category pages. Keep role counts local to the state and exclude the catch-all category from that index. At 1000px and below, put the role links in a disclosure before the results and move other locations and hiring information after the list.

Use the search board’s linked job rows and separate save buttons. Keep paid listings distinct. State directories retain cumulative pagination, so page two includes the first 40 jobs when available. Load more links to the next numbered URL without scrolling to the top. Back to results restores that URL when session storage is available. Keep alerts linked to the existing alerts page.

### Role and engineering discipline directories

Keep the directory title, description where supplied and breadcrumb in the amber masthead. A title or company search stays within the current directory. On national role and discipline pages the state selector counts matches within that scope. The state-and-role page already specifies a location, so it only needs a keyword field. Show disciplines first on Engineering, peer disciplines on a specialty page and related local roles on a state-and-role page. Use a disclosure above the results at 1000px and below.

Share the state directory results and cumulative pagination. Keep the job count, sort control and alerts together. Below 381px use a labelled bell button-style link. Recent and Featured retain the existing featured-first ordering. A–Z orders each group by title. Keep the keyword, state and sort in the URL through Load more and Back to results. Clear filters returns to the same directory. Keep the original canonical on unfiltered numbered pages and mark filtered views noindex, follow.

### Individual jobs

On /job/[slug] give the employer mark and title priority. Keep pay, location, employment type and posting date readable above the description when available. Keep the plant and city separate. Preserve the source text, job schema, company links and related jobs.

Keep Apply and Save together in the desktop sidebar. At 880px and below, place the actions above the device safe area and hide them while the application form is visible. Label external applications explicitly and announce that they open in another tab. Use the existing on-site form for employers accepting direct applications. Remember the last search in session storage for a matching detail page. If storage is unavailable, link to /jobs. Keep search parameters out of shared job links.

### Shortlisting and copying a link

Use an outlined star for Save and a filled star for Saved, with the pressed state available to assistive technology. Use the account’s Saved jobs list at /dashboard/saved. Preserve the intended job through signup or login and let Keep browsing dismiss the prompt in place. Show a failure message if the change could not be saved.

Keep Copy link below the desktop actions and after the mobile facts. Copy the canonical job URL and offer manual selection when clipboard access fails. Leave social promotion to the community links elsewhere on the site.

### Homepage details

Above 700px, use the compact rows only on the homepage. Give the 20px title its own line, align disclosed pay beside the employer and leave location and field together below. Allow long names to wrap. Keep the 44px mark and 9px vertical padding. On phones retain the larger gaps between listings.

At 700px and below, group the two 16px search inputs within one outline. Keep each label independently focusable through its input with a visible inset ring. Preserve the separate full-width submit button and the community links. Above 900px add the verbs Join and Follow. Keep the masthead illustration clear of the title and controls.

Featured placement comes from the listing status, independent of salary disclosure. Within the labelled homepage section use the shared amber edge and section heading, plus a visually hidden status for each link. Outside that group keep the visible Featured label. Keep the promotion link and current price when the section has no listings and explain the duration. Changing a field must preserve the filtered search destination.

The FAQ plus rotates into a minus over 160ms. Keep native details and summary behaviour, visible keyboard focus and instant changes under reduced motion. No content waits for an animation.

### Company directory and profiles

Use the amber masthead and the same gutters as the job board. Keep the company name readable in full beside its mark or initials. Show open jobs in the trailing count. Omit zero plant counts. Order by most openings by default and offer A–Z ordering. Filter company names without case sensitivity, announce the result count and provide Clear search on no matches.

Use 25 vacancies per company page, a distinct canonical URL for each page and links back to the openings heading. Keep the company filter link, the empty state and links to plant locations. Resolve the legacy plant IDs nine-mile, vc-summer and ano to nine-mile-point, summer and arkansas-nuclear-one. Show city and state only when available.

### Nuclear outage schedule

Use the full schedule title and Eastern calendar season, the worker introduction, A3, report date and fleet totals. Keep the unit lookup visible. At 1000px and below put state, operator and season behind Filters and show how many are active. Keep date order as the default. Display current outages beside the schedule on desktop and in a disclosure above it on phones.

Group by the estimated refueling start month. Label the range as possible starts and show typical length separately. A striped band in the four-month timeline represents uncertainty about the start. Repeat the dates in text, label clipped ranges and offer the nearest matching period when a search falls outside the visible months. Use the selected reactor first in the plant dialog. Retain a direct history link, and describe statewide job destinations accurately.

Serve all available units and history links in HTML. Keep the canonical /outages route and carry the visitor's filters, view, sort order and expansion limit in the URL. Preserve the fleet report, map alternative, FAQ, methodology, community, alerts and sharing. Date the two reports independently and distinguish unavailable data from zero results.

### Mobile menu

Keep Post a job visible for signed-out visitors down to 320px. At 370px and below reduce button padding and retain a 44px target. Below 1024px the header opens a full-height dialog with the helmet, wordmark and close button. Keep Companies and Log in as direct links. Find work, Jobs, For employers and the signed-in Account group use single-open disclosures. Group job destinations by role and state. Keep community destinations in the scrollable area and reserve the bottom bar for Browse jobs and Post a job. Place controls outside the device safe areas. Respect reduced motion and restore focus to the trigger on dismissal.

## Product character

Nuclear Hustle is a specialist operating surface for nuclear careers, not a
generic SaaS job board.

The visual signature is **nuclear operations manual meets modern editorial
marketplace**:

- warm cream canvas
- graphite typography
- safety yellow reserved for decisive action
- sharp geometry and precise rules
- real plant, shift, location, credential, and reactor context
- confident editorial scale with compact operational metadata

Linear, Vercel, Attio, Mercury, Raycast, Ramp, Resend, and Stripe set the
quality bar for hierarchy, interaction, and finish. They are not visual
templates. Nuclear Hustle must remain recognisable with the logo removed.

## Experience principles

1. **Answer the user's decision first.** A job page first answers: is this role
   relevant, am I qualified, and how do I apply?
2. **One dominant action.** Yellow marks the primary candidate action. Secondary
   actions never compete with Apply or Browse jobs.
3. **Information creates personality.** Plant identifiers, shift patterns,
   credentials, map coordinates, and status language are stronger brand
   material than decorative effects.
4. **Two reading speeds.** Headlines, facts, and CTAs support a fast scan. Clear
   sections and readable prose support careful review.
5. **Still by default.** Motion only confirms an action, explains state, or
   preserves spatial continuity.
6. **Accessibility is visual quality.** WCAG 2.2 AA is the floor, not a cleanup
   pass.

## Visual system

### Colour

All UI colour must use semantic tokens from `src/app/globals.css`.

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `--canvas` | `#EDE8DF` |
| Secondary surface | `--surface` | `#E5DFD5` |
| Raised surface | `--surface-raised` | `#F7F4EE` |
| Primary text | `--ink` | `#1C1917` |
| Secondary text | `--ink-secondary` | `#57534E` |
| Muted decoration | `--ink-muted` | `#78716C` |
| Decorative rule | `--rule` | `#CFC8BC` |
| Interactive border | `--control-border` | `#78716C` |
| Primary action | `--signal` | `#FACC15` |
| Primary action hover | `--signal-hover` | `#FDE047` |
| Primary action edge | `--signal-border` | `#D9AE0B` |
| Focus | `--focus` | `#1C1917` |
| Inverse surface | `--inverse` | `#1C1917` |
| Inverse text | `--inverse-ink` | `#F5F2EB` |

Rules:

- Normal text must meet 4.5:1 contrast.
- UI boundaries and focus indicators must meet 3:1 contrast.
- Pale rules are decorative only and never define an input by themselves.
- Yellow is a fill or supporting mark, not body/link text on cream.
- Never communicate status by colour alone.

### Typography

Geist Sans carries reading and hierarchy. Geist Mono carries operational
texture.

| Role | Face | Minimum treatment |
| --- | --- | --- |
| Display | Sans | responsive `40–64px`, tight leading |
| Page title | Sans | responsive `32–48px`, tight leading |
| Section title | Sans | `24–32px` |
| Card/job title | Sans | `16px`, semibold |
| Body/description | Sans | `16px`, `1.65` line-height |
| Compact UI | Sans | `14px`, `1.45` line-height |
| Metadata/identifier | Mono | `12px`, normal case by default |
| Eyebrow/status label | Mono | `12px`, uppercase only when short |

Do not use 9px or 10px text. Do not set long prose, job titles, or navigation
in Mono. Keep reading lines near 60–68 characters.

### Layout

- Shared content width: `72rem`.
- Desktop grid: 12 columns. Tablet: 6. Mobile: 4.
- Mobile source order is the reading order.
- Use spacing and alignment before borders or cards.
- A surface must represent interaction, selection, warning, or a real grouping.
- Keep sharp corners. Circles are allowed only for genuinely circular controls
  or indicators. The homepage companies link may stack operator marks in
  overlapping discs. The marks are decorative and the link label stays visible.
- One subtle elevation is allowed for sticky conversion surfaces and overlays.

### Motion

- CSS transitions first; no baseline animation library.
- Interactive transitions: 100–180ms.
- Drawers and dialogs: up to 240ms.
- Animate explicit properties, never `transition: all`.
- No scroll reveals, marquees, parallax, pulsing decoration, typing effects, or
  animated keyboard actions.
- Under `prefers-reduced-motion: reduce`, remove transforms and nonessential
  transitions.

### Nuclear motif kit

Use selectively:

- plant/site identifiers and coordinates
- operational status language
- shift, travel, clearance, and licence data
- restrained technical linework
- simplified plant silhouettes or diagrams
- tabular facts and section indexing where they improve navigation

Avoid hazard stripes, radiation-symbol wallpaper, atom icons, fake control
panels, terminal cosplay, and decorative gauges.

## Component contracts

### Primary button

- Yellow fill, graphite text, strong weight.
- Minimum 44px height.
- Visible 2px focus outline with canvas offset.
- Labels state the outcome: `Apply on Duke Energy`, not `Continue`.

### Secondary button

- Strong interactive border, primary or secondary text.
- Used for Save, Copy link, Post a job, and alternative navigation.
- Never visually equal to the primary action in the same region.

### Field

- Persistent visible label.
- 16px input text on mobile.
- Strong boundary plus visible focus outline.
- Help and error text are associated with the control.
- Errors and submission results use live-region semantics.

### Badge and fact

- Badges communicate a meaningful state such as Featured, Direct employer, or
  Verified active.
- Ordinary job facts are aligned text, not pills.
- Icons supplement labels and never replace them without an accessible name.

### Job card

- Semantic article with a title link and a sibling Save control.
- Never nest interactive controls.
- Prioritise title, company, location/site, salary, work mode, and freshness.
- Mobile retains Save and all decision-critical facts.

### Job detail

First viewport order:

1. company and listing status
2. job title
3. salary, location/site, work mode, schedule, and freshness
4. key requirement or credential
5. Apply, then Save and Copy link

Main content order:

1. good-fit facts
2. required credentials and qualifications
3. role summary
4. responsibilities
5. preferred qualifications
6. location, schedule, travel, and benefits
7. company context and related roles

Missing facts are omitted, never guessed.

### Section index

- Numbered in-page navigation (`01 Pay by role`) for long data pages such as
  the salary guide. Component: `SectionIndex`.
- Sticks under the site header and marks the section being read with
  `aria-current="location"` and an ink underline, never yellow.
- Narrow screens scroll the strip sideways behind an edge fade. The page itself
  never scrolls horizontally.
- `[data-section-index]` adds `scroll-padding-top` so anchor jumps and focus
  clear both sticky bars.

### Data tracks

- Small inline bars for operational data on `/outages`
  (`components/outages/OutageTracks.tsx`, `FleetSnapshot.tsx`).
- Always decorative (`aria-hidden`): the same fact is printed as text beside
  the bar. Never the only carrier of a number or status.
- Outage progress: ink fill on a `surface` track that ends at the usual
  length; a run past it continues in `danger` beyond an ink tick.
- Forecast window: `ink/20` band for the window, ink tick for the likely
  start, faint `rule` guides at 30 and 60 days. Yellow band only for a unit
  already coasting down.
- Fleet strip: one cell per unit, grouped by status, same colours as the
  reactor map markers, with a text legend carrying every count.

### Data row with a stretched link

- For list rows whose whole surface opens one destination (plant rows on
  `/outages`): the title link gets `after:absolute after:inset-0`, and any
  second link in the row is a sibling raised with `relative z-10`.
- Never nest one link inside another. A second action uses the secondary
  treatment, not yellow, so a long list does not become a column of yellow.

### Navigation and overlays

- Use Base UI for Dialog, Drawer, Popover, Menu, and Combobox behaviour.
- Focus moves into overlays, remains trapped when modal, and returns to the
  trigger on close.
- Every navigation landmark has a unique accessible name.
- Active state uses `aria-current`; toggles expose their state.

## Workspace (signed-in) surfaces

The dashboard, onboarding and account pages are a working tool, not a
marketing page. They use the same tokens, type and sharp geometry at a denser
setting. BoardUI was evaluated as a kit and kept as a structural reference
only: its patterns are rebuilt here on Base UI and these tokens.

- Page title: Sans `24px` semibold, one `h1` in `DashboardPageHeader`. Sections
  are `h2` at `16px`. Body and controls stay `14px` / `16px` inputs.
- Content sits in the `72rem` column beside a `14rem` sidebar. Forms keep a
  `48rem` measure inside it.
- The dashboard renders its own `main` beside the sidebar, so account
  navigation sits outside the main landmark.
- One yellow action per page header (Post a job, Browse jobs). The sidebar's
  shortcut uses the secondary treatment.
- Below `md`, lists are stacked rows, never wide tables that scroll sideways.
- Destructive actions confirm in a `Modal` that names what is lost.

### Setup checklist

- `SetupChecklist`: numbered steps, status printed as `Done` / `To do`, a
  decorative `aria-hidden` track. Only the next unfinished step carries an
  action, and it uses the secondary treatment. Hidden once every step is done.
- `OnboardingSteps`: "Step 2 of 4 · Confirm email" above multi-step onboarding,
  with each step's name in the accessible list.

### Stat row

- `StatRow`: a `dl` of headline numbers between rules. Values are text; a tile
  with a destination is a stretched link on the number.

### Settings section and row

- `SettingsSection` (titled `h2` group) and `SettingsRow` (label and help on
  the left, control on the right, stacked below `sm`).

### Choice group

- `ChoiceGroup` (Base UI radio group). `cards` for options that need a
  description, `segmented` for two or three short words. Arrow keys move the
  selection; the group submits under its `name`. Circles are allowed here
  because radios are genuinely circular controls.

### File dropzone and code field

- `FileDropzone`: dashed drop target over a native file input, file name and
  size once chosen, Remove outside the label so controls never nest. Checks
  size in the browser before upload.
- `CodeField` (Base UI OTP field): one Mono box per digit, pasting fills all,
  `autocomplete="one-time-code"`.

### Toast

- `ToastProvider` / `useToast` (Base UI toast) inside the dashboard. Confirms
  an action that just happened ("Profile saved."). Bottom right, fades in
  `150ms`, ink left edge (`danger` for errors). A toast is never the only
  record of an error: the form keeps its inline message.

### Fields

- `TextField`, `SelectField`, `TextareaField` wire label, description and
  error to the control (`aria-describedby`, `aria-invalid`). Server actions
  return one error per field and echo submitted values, so a failed submit
  keeps what the user typed. The first invalid field takes focus.

## Accessibility baseline

- Exactly one `main` landmark and one descriptive `h1` per page.
- A skip link is the first focusable element.
- Ordered headings with no level jumps.
- Every interactive element is keyboard operable.
- Focus is always visible and not hidden by sticky UI.
- Pointer targets meet WCAG 2.2 AA; primary controls target 44px.
- Forms have labels, descriptions, errors, and status announcements.
- Layout reflows at 200% zoom without concealed content.
- The experience remains complete with reduced motion.
- Automated axe scans cover the homepage, listings, and job detail flows.

## Required workflow

Before implementing a new public component:

1. Name its user job and visual role.
2. Reuse an existing primitive or add a documented variant.
3. Include keyboard, focus, disabled, loading, error, empty, and narrow-screen
   states where applicable.
4. Test with real long Nuclear Hustle content.
5. Add or update its documented component state.

Do not introduce raw colour values, arbitrary type sizes, new radius/shadow
recipes, or a second headless component library.

## Crew Call · Public pricing

The approved Board revision supersedes the earlier guide for /pricing. Lead with the free listing and its duration, then link separately to the one-time upgrade. Give Featured the first comparison section in plum. Follow it with the standard benefits and native FAQ. Pull both durations and the paid price from the shared offer and expiry modules.

Keep the demonstration clearly labelled as a sample. In Standard the role looks like its neighbours. In Featured it joins the pinned group with an amber edge, badge, homepage and digest explanation. Native radios work without scripts. Preserve the real site header and footer, employer signup return target, signed-out login, invoice contact and both USD offers.

## Crew Call · Public accounts

Use the shared PublicAuth layout for account choice, signup, login and password recovery. From 900px, give registration a 44% amber panel with the helmet, purpose and one relevant group of links. Account choice points to the community, job seekers to outages and employers to listing options. Below 900px keep the title, helmet and benefit above a single form column. Login and recovery stay compact at every size.

Keep the form column at most 470px wide. Use visible labels, white fields, plum actions and the official multicolour G on white. Link Terms and Privacy in the agreement and require consent for both signup methods. Keep password reveal, field errors, recovery links and the employer setup indicator. The existing signed-in layout remains separate.

## Crew Call · Public reference reports

The approved salary guide uses an amber summary with the source period in the first paragraph, followed by direct links to the report sections. Show exact values in server-rendered tables with scoped headings and captions. Put source links, table anchors, citation controls and CSV downloads next to the numbers. Keep units, geography and sample boundaries explicit. The report edition and the dates of its evidence can differ.

Keep the shared wage scale for the three occupations and pair the state comparison with signed text differences. Missing state medians stay unavailable. Pair interactive history with a complete five-year table. Separate job-index observations from national survey evidence. Keep job discovery in a compact group after the report.
