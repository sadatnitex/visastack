# Product

<!-- impeccable:product-schema 1 -->

Written 15 Dec 2026 against `main` at `384da36`. Every statement below points to a file in this repository. Where the repository does not settle a fact, it is listed as undecided instead of guessed. Some governing documents are older than `main` (`docs/public-beta/CURRENT-STATE.md` was verified 12 Oct 2026, the README status block on 26 Oct 2026), so a live setting always wins over this page.

## Platform

web

## Users

**Primary: travellers and families getting visa paperwork ready, with a Bangladesh focus.** The first screen of the home page is Bangladesh-focused and its checklist copy is written for an ordinary Bangladeshi passport (`docs/upgrades/programme/pub/LAND1-records.md`, `apps/web/src/i18n/home.ts`). The first two planned country packs are Bangladesh-resident applicants for UK Standard Visitor routes and a France-anchored Schengen short stay, stated in the spec as "recommended starting assumptions, not a claim that their rules are already verified" (`docs/product/commercial-v1-prd-2026-09-16.md`, RUL-01). A traveller may prepare for themselves or for a family, including a guarded minor.

**Secondary: agencies that prepare cases for clients.** An agency sees only what a traveller chooses to share, for a stated purpose and a limited time (`docs/public-beta/PRODUCT-CONTRACT.md`, roles). Agency screens are real and shipped as a workspace; how many agencies use it is not recorded here.

The job in both cases: collect the right papers once, keep them current, see what is still missing for a particular application, and hand over only what a recipient needs.

## Product Purpose

VisaStack keeps one reusable profile and a private document vault per traveller, and turns them into a checklist and a readiness view for each visa application (`README.md`, `docs/public-beta/PRODUCT-CONTRACT.md`). The traveller owns the record. Sharing is narrow, time-limited and can be taken back. Success means a traveller reaches an application with complete, current, correctly named papers and knows what is left, without retyping the same details for every application.

VisaStack is a paperwork organiser and readiness aid. It is not an embassy, a consulate or a government service, and it does not decide anything about a visa.

## Positioning

What a neighbouring tool could not truthfully copy from this repository:

- One profile reused across applications, where every saved value is a new version, so nothing is quietly overwritten (`docs/ux/plain-language.md`, "Before and after").
- AI only suggests. A person approves or rejects each suggestion, and a manual path with no AI exists alongside it (`README.md`, Principles).
- Readiness means the list of requirements is complete. It is never an approval probability (`README.md`, Missions and Packs row).
- Sharing is for a purpose, limited in time, revocable, and every access is recorded.

## Operating Context

- Status, from the governing files: public beta, free to use at your own risk, running as a controlled pilot with made-up records only; real applicant data stays switched off (`README.md` status block dated 26 Oct 2026, `docs/public-beta/CURRENT-STATE.md`). The version notice shown to visitors changes with the deployment mode and with whether registration is open (`apps/web/src/components/pilot-banner.tsx`), so the live site and its status page are the source for today's state, not this file.
- Users arrive with passports, bank statements, photos, invitation letters and similar papers, often photographed on a phone. The product is a mobile-friendly web app that can be installed to a phone's home screen (`apps/web/src/app/manifest.ts`).
- English and Bangla are both used. Bangla for the public pages shipped in `#665`; Bangla across the rest of the product is in progress by owner decision (12 Nov 2026), tracked in `docs/localization/`. Treat any page without reviewed Bangla as English with the page marked as such.
- The decision on a visa always stays with the embassy or the authority. VisaStack never states or implies an outcome.

## Capabilities and Constraints

Confirmed in the repository (details and current gaps are in `docs/public-beta/CURRENT-STATE.md`):

- Traveller workspace with four tabs (Home, Record, Cases, Sharing), My Profile, Documents, Dates and Expiry, History.
- Country guides and a destination planner on the home page that opens a short general first-steps plan. The planner saves and sends nothing.
- Cases with a requirement checklist and readiness, sharing with agencies, agency requests for evidence, an agency workspace.
- Visa photo sizes cut from one passport photo, shown with the source and the date the rule was checked, and no acceptance claim (`README.md`, Photos row).

Constraints any work must keep:

- No promise of approval, speed or outcome. No "guarantee". No ranking or percentage chance.
- No claim that VisaStack is, speaks for, or is endorsed by an embassy, a government body or a named provider. Nothing in the repository describes booking flights, hotels or tickets, so none may be implied.
- No invented users, counts, success rates, reviews, testimonials, prices, partnerships, offices or addresses. Sample data on public pages stays labelled as illustrative.
- Country rules are shown with a source and a checked date and a plain note that rules change. Overdue fee figures are removed, not left standing (`README.md`, Public Trust row).
- Real applicant data is not accepted while the pilot rules apply. Wording near any upload says to use made-up details.
- Words on the screen follow `docs/ux/plain-language.md`: no tool names, no codes, no engineering talk, no em dashes. A visible "case" is a case, never a "mission". Buttons, links and item names are in Title Case (`apps/web/src/lib/title-case.test.ts`).

Undecided or open, not to be filled in by guesswork: pricing and any paid plan, the date real data is switched on, which destinations beyond the two starting packs are maintained, and the final public release decision.

## Brand Commitments

- Name: VisaStack, written exactly that way in every language.
- Identity: the Harbor look, defined in `DESIGN.md` and `docs/design/harbor-v2/`. The mark is the Sliced V: one V cut into stacked slices, because a record is built in layers (`apps/web/src/components/brand-mark.tsx`, `docs/uiux/DESIGN-LANGUAGE.md`).
- Voice: calm, plain, specific. Words say what happens next. Decorative copy such as "Seamless", "Powerful" or "Unlock" is out (`docs/uiux/DESIGN-LANGUAGE.md`, item 8).
- Owner standard, 5 Nov 2026: design, icons and assets must never look as if a machine made them.

## Evidence on Hand

Real, in the repository: the product contract, the public-beta current state, the design language and contract, the plain-language rules, the Harbor v2 reference package, the landing picture `apps/web/public/landing/visa-record-folio.webp`, self-hosted fonts with licences, country guides with source and checked dates.

Absent, so not to be fabricated: customer testimonials, usage numbers, visa outcome data, press coverage, partner or embassy relationships, pricing, a street address or office. The home page deliberately shows none of these.

## Product Principles

1. The traveller owns the record. Every share is narrow, time-limited and can be withdrawn.
2. A person decides. AI proposes and a human approves, and there is always a path without AI.
3. Say only what is true today, in plain words, including what is not switched on yet.
4. Readiness describes paperwork, never the chance of approval.
5. Calm over clever. The screen should lower the worry of a stressful process, and every control must work.

## Accessibility & Inclusion

- Touch targets are at least 44px and the visible focus ring is 3px (`apps/web/src/app/globals.css`).
- Reduced motion switches animation and smooth scrolling off everywhere.
- Text pairs in the six status and kind tones are held to 4.5:1 by `apps/web/src/lib/tone-contrast.test.ts` (`docs/uiux/DESIGN-LANGUAGE.md`). No WCAG certification is claimed (`docs/uiux/DESIGN-CONTRACT.md`).
- A part of a page in another language is marked with its language (WCAG 3.1.2).
- Colour never carries meaning alone: every status has a word beside it.
- Bangla text needs more line height than Latin text, and the stylesheet already sets it.
- Many users are on phones and on uneven networks. Pages must stay readable and usable on a narrow screen and when data is slow.
