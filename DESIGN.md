---
name: VisaStack Harbor
description: A calm, flat, blue-and-navy interface for visa paperwork, where every colour says what a thing is and every word says what happens next.
colors:
  harbor-blue: "#1d4c98"
  harbor-blue-hover: "#143b7a"
  harbor-blue-wash: "#e8f0fc"
  ink: "#13243d"
  ink-secondary: "#3b4b63"
  ink-tertiary: "#4e6079"
  page: "#f7f9fe"
  surface: "#ffffff"
  surface-subtle: "#edf1f5"
  sidebar: "#e3e9f3"
  hairline: "#cad4e2"
  hairline-soft: "#e4e9f1"
  edge-card: "#d3dce9"
  edge-control: "#7f8faa"
  chapter-navy: "#0b1a30"
  chapter-text: "#c2cedd"
  success: "#0f5a41"
  success-wash: "#e8f4ee"
  warning: "#7a3f1f"
  warning-wash: "#fbeee7"
  danger: "#8f1f2b"
  danger-strong: "#a32935"
  danger-wash: "#fbeaec"
  tone-violet: "#4a3a96"
  tone-violet-wash: "#efebfb"
  tone-teal: "#0b5b63"
  tone-teal-wash: "#e1f2f3"
typography:
  page-title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans Bengali, Helvetica, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 670
    lineHeight: 1.18
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans Bengali, Helvetica, Arial, sans-serif"
    fontSize: "1.5rem"
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans Bengali, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
    fontFeature: "\"tnum\" 1, \"cv11\" 1"
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans Bengali, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 640
    lineHeight: 1.25
  caption:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans Bengali, Helvetica, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: 1.2
rounded:
  sm: "10px"
  default: "16px"
  lg: "22px"
  control: "12px"
  pill: "980px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
components:
  button-primary:
    backgroundColor: "{colors.harbor-blue}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 19px"
  button-primary-hover:
    backgroundColor: "{colors.harbor-blue-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 19px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.default}"
    padding: "1.35rem 1.4rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 0.8rem"
---

# Design System: VisaStack Harbor

Written 15 Dec 2026 from `main` at `384da36`. It records what the code does today. It does not approve, clean up or change any of it. Where the code and an older document disagree, both are listed under "Known conflicts and risks" and the code is what a visitor sees.

## Overview

**Creative North Star: "The Quiet Harbor"**

A person arrives with a stressful, document-heavy errand. The interface answers with calm: solid surfaces, one blue, navy ink, hairline edges, plenty of white. Colour is a signal, never decoration. Blue is the brand and the action. Green, amber and red say how a thing stands. Violet and teal tell kinds of thing apart. If the colour is removed and the screen still reads, the colour was decoration and should go (`docs/uiux/DESIGN-LANGUAGE.md`).

The look is flat by rule. There are no shadows, gradients, blur or see-through fills outside two named stylesheets, and `scripts/check-flat-design.mjs` fails the build on a breach. The product is light only, with no automatic dark mode. Navy appears as deliberate full-width "chapter" sections, not as a theme. The brand mark is the Sliced V, and the same slice idea shows as the short stacked bars before a heading.

What it refuses (confirmed in `docs/uiux/DESIGN-LANGUAGE.md` and `docs/design/harbor-v2/02_specification/DESIGN_CONSTITUTION_HARBOR_V2.md`): a pale tinted card repeated everywhere, a coloured line along a card edge, a pill above every title, three identical icon cards, stock travel imagery (globes, airline windows, passports with props), invented numbers, and copy like "Seamless" or "Unlock".

**Key Characteristics:**
- One blue (`#1d4c98`) used for action, links, focus and selection. Navy ink for text.
- Flat surfaces separated by 1px edges, never by shadow.
- Pill buttons, 44px minimum, one filled button per page.
- Status always has a word beside its colour and its icon.
- One type scale for the signed-in workspace, set once on the app frame.
- Bangla and English share one rhythm, with extra line height for Bangla.

## Colors

A cool paper page, white cards, navy ink and a single confident blue. Values are read from `:root` in `apps/web/src/app/globals.css` and `docs/design/harbor-v2/01_tokens/HARBOR_TOKENS.json`.

### Primary
- **Harbor Blue** (`#1d4c98`, `--accent`, `--brand`, `--accent-strong`): primary buttons, links, focus ring, selected state, the info tone. White text on it passes contrast (8.27:1 per the Harbor package QA).
- **Harbor Blue Hover** (`#143b7a`, `--accent-hover`): hover and pressed response of the primary button.
- **Harbor Blue Wash** (`#e8f0fc`, `--brand-bg`): selection and info backgrounds. Five derived tints (`--brand-tint-1` to `-5`) exist for fills.

### Neutral
- **Ink** (`#13243d`, `--text`): headings and main text.
- **Ink Secondary** (`#3b4b63`) and **Ink Tertiary** (`#4e6079`): supporting and quiet text, stepped so the three tiers read apart.
- **Page** (`#f7f9fe`, `--bg`, `--workspace-bg`), **Surface** (`#ffffff`, `--bg-elevated`), **Surface Subtle** (`#edf1f5`), **Sidebar** (`#e3e9f3`).
- **Hairline** (`#cad4e2`), **Hairline Soft** (`#e4e9f1`), **Edge Card** (`#d3dce9`, 1.31 on the page), **Edge Control** (`#7f8faa`, at least 3:1, used on buttons and controls).
- **Chapter Navy** (`#0b1a30`, `--chapter-bg`) with **Chapter Text** (`#c2cedd`): the full-width dark section.

### State and kind tones
Six tones, each a solid colour with its own pale ground (`WP-PLAIN-TONE`, set by `data-tone`). Text pairs are held to 4.5:1 by `apps/web/src/lib/tone-contrast.test.ts`.
- **Green** `#0f5a41` on `#e8f4ee`: fine, done. A zero count is green because nothing is asked.
- **Amber** `#7a3f1f` on `#fbeee7`: look at it.
- **Red** `#8f1f2b` on `#fbeaec`: act now. Filled danger buttons use `#a32935`.
- **Blue** `#1d4c98` on `#e8f0fc`, **Violet** `#4a3a96` on `#efebfb`, **Teal** `#0b5b63` on `#e1f2f3`: kinds of thing (identity, papers, money), never states.

### Named Rules
**The One Blue Rule.** Blue is the brand and the action. Do not recolour a page blue, and do not add a second brand colour, green or teal button, or a purple feature panel (Harbor constitution, section 2.5).

**The Tone Means Something Rule.** Green, amber and red are only for how a thing stands. Blue, violet and teal are only for what kind of thing it is. A tone never decorates.

## Typography

**Body and interface:** Inter (self-hosted, variable, `apps/web/src/app/fonts/`), with the system sans stack and Noto Sans Bengali as fallbacks so mixed English and Bangla keep one rhythm. Tabular numbers on (`"tnum"`, `"cv11"`).

**Home page only:** Instrument Serif for editorial display and Space Grotesk for labels, loaded by `@font-face` in `apps/web/src/app/home-landing.css` and scoped under `.lp`. Licences sit beside the files.

### Hierarchy
Signed-in workspace scale, set once on `.app-frame` (`WP-PLAIN-TYPE`):
- **Page title** (`1.75rem`, `2rem` from 1024px wide, weight 670, line-height 1.18): the one title of a page, also large numbers. Outside `.app-frame` the base rule is `clamp(28px, 2.375vw, 38px)`.
- **Title** (`1.5rem`): the next step. Section card titles are `1.125rem`, a plain card title stays 16px bold.
- **Body** (`1rem`, line-height 1.55): reading text and list rows.
- **Label** (`0.875rem`, weight 640): buttons, navigation, secondary lines, notes.
- **Caption** (`0.75rem`, weight 650): badges, kickers, small print.

The root token set is slightly different (`--text-small: 0.85rem`, `--text-display: 1.9rem`) and applies outside `.app-frame`, mainly on public pages. Bangla text uses line height 1.75. `apps/web/e2e/type-scale.spec.ts` fails a screen whose visible text is off the workspace scale.

### Named Rules
**The Row Is Never Larger Than Its Title Rule.** A list row is larger than the note under it and not larger than the title above it.

## Layout

A centred container (`--container: 1152px`, `--container-wide: 1440px`) on an 8px rhythm with a 4px half-step (`--space-1` to `--space-8`: 4, 8, 12, 16, 24, 32, 48, 64). The public header is a white sticky bar 72px tall with the brand on the left, the pages in the middle and the actions on the right. The `.nav` rule is declared in two places and restyled by later blocks (`WP-NAV2` and after), so read the final result in a browser before relying on a number. The signed-in workspace has a 16rem sidebar, and a pinned bottom navigation on a phone (below 1024px).

Breakpoints are not tokenised. The most used in `globals.css` are 760px (37 uses), 1023/1024px (the phone and desktop switch), 700px, 640px, 1100px, 1180px and 480px. The case list panel takes a 24rem side column on wide screens and becomes a full screen at 1180px and below. A row is at least 56px high on every width. Public pages hold the home page order on a phone in one column.

## Elevation & Depth

Flat with tonal layering. Surfaces step from page (`#f7f9fe`) to white card to subtle grey, and are separated by a 1px edge. There is one `box-shadow` declaration in `globals.css` and its value is `none`.

Two stylesheets may break the flat rule, and only these (`scripts/check-flat-design.mjs`, `EFFECTS_EXCEPTIONS`):
- `apps/web/src/components/pictures/pictures-depth.css`: soft shadow and glow for illustrations and hero cards, and gentle transform and opacity motion, at most one animated hero per screen (ADR 0027, owner decision 17 Nov 2026).
- `apps/web/src/components/public-site/public-scenes.css`: the public scroll scenes (ADR 0029).

The home page stylesheet is flat and uses a stronger edge where the source design had a shadow (`docs/upgrades/programme/pub/LAND1-records.md`).

### Named Rules
**The Flat Rule.** No shadow, gradient, blur or translucent fill outside the two named stylesheets. The guard fails the build, so do not route around it.

## Shapes

Radius scale: 10px small, 16px default (cards), 22px large, 12px for form controls, and a 980px pill for buttons and chips. Borders are 1px. Selected and focus states use a solid 2 to 3px outline in Harbor Blue. Badges are the exception at 6px. The Harbor reference keeps some purpose-specific radii on the public home design (a 13px notice, a 25px panel) on purpose, so do not collapse them into one value.

## Components

### Buttons
Pill shaped, 44px minimum height, 14px label at weight 640, padding `0 19px`, background and border colour change over 120ms. **Primary** is Harbor Blue with white text, and a page has one filled button, the next step. **Secondary** is white with ink text and an Edge Control border. **Danger** uses `#a32935`. A row action is a secondary button, 14px, 44px high. Focus is a 3px Harbor Blue outline with a 2px offset.

### Cards and panels
White surface, 1px Edge Card border, 16px radius, about 22px padding. A card names its kind with a tone only through the slice rule (two short stacked bars) and the line above the heading, never by painting the whole card.

### Inputs
One family of single-line fields: white, 12px radius, 1px hairline border, 48px high (`--control-height`), dropdowns draw their own chevron from a same-site file. Placeholders have one shared readable colour.

### Chips and badges
Status chips take their word from `apps/web/src/lib/status-words.ts` and their symbol and tone from `apps/web/src/lib/item-icons.ts`: one symbol means one thing across traveller and agency screens. Icon always sits beside its plain word and is hidden from screen readers.

### Navigation
Public: one flat white header bar with a How It Works menu, Country Guides and For Agencies. Signed in: sidebar on wide screens, pinned four-tab bar on a phone (Home, Record, Cases, Sharing). Navigation labels are 14px and sidebar icons are 18px.

### Lists
Every list screen uses `apps/web/src/components/list-pattern/`: a row with a leading mark in a 32px tone tile, a name cut with an ellipsis, one chip and at most one action, grouped in Title Case folders with a count.

### Icons and pictures
Flat line icons in the style of `apps/web/src/components/icons.tsx`: 24px, round caps, one blue accent slice. Countries are always flags. Meaning, never decoration.

### Motion
Three speeds and one curve: 120ms (press), 200ms (state), 320ms (arrive), `ease`, plus a 600ms slow speed for pictures only. Nothing bounces. Reduced motion turns every animation, transition and smooth scroll off.

## Do's and Don'ts

### Do:
- **Do** take a colour, size, radius or space from a token in `:root` before writing a value.
- **Do** put a word beside every colour and icon that carries status.
- **Do** keep every touch target at least 44px and keep the 3px focus ring.
- **Do** write buttons, links and item names in Title Case and say "case", never "mission".
- **Do** render a changed screen at 390px and 1440px wide before calling it done.
- **Do** add new styles in your own marked block at the end of `globals.css` that starts with a `/* WP-<ID> ... */` line.

### Don't:
- **Don't** add a shadow, gradient, blur or translucent fill outside the two named stylesheets.
- **Don't** add a second brand colour or an automatic dark theme.
- **Don't** repeat a tinted card, a top or side colour line, an icon tile or three identical cards as decoration.
- **Don't** use stock travel imagery, invented numbers or decorative copy.
- **Don't** reorder, merge, deduplicate or "tidy" rules in `globals.css`. The cascade is load-bearing.
- **Don't** treat a green, amber or red as a kind, or a blue, violet or teal as a state.

## Known conflicts and risks

These are recorded so they are not rediscovered. None is fixed here, and no CSS, component or token was changed by this file.

1. **The cascade is load-bearing.** `apps/web/src/app/globals.css` is about 24,364 lines and 576 KB, with 188 `/* WP-... */` blocks appended over time. By a rough count about 141 of its 3,274 top-level selectors are declared more than once, and a later block can override an earlier one. Example: `.input` declares `min-height: 49px`, and the later `WP-UI1` block sets the 48px control height. Moving or merging rules can change the look with no error. Guard tests end a block at the next marker. Merges take main's file and append the branch's own blocks (`CLAUDE.md`, section 7).
2. **Tokens used but never declared.** A search of `apps/web/src` found these `var()` names with no definition: `--radius-md` (falls back to 12px in 8 places, and is not the same as `--radius`, which is 16px), `--text-muted`, `--edge-strong`, `--border` (all with fallbacks), and `--ok` in `apps/web/src/components/public-pub3-story.css` with no fallback. Do not "fix" them by defining the name without checking every use. The frontmatter above deliberately names the 16px radius `default`, not `md`, to avoid this clash.
3. **Older design documents describe a different palette.** `docs/uiux/TOKENS-AND-COMPONENTS.md` and `docs/uiux/DESIGN-CONTRACT.md` (11 Oct 2026) describe cream, teal and navy with rust serif headlines (page `#F9F8F5`, action `#087A68`). The shipped CSS is the Harbor Blue set above, and the Harbor v2 package (`docs/design/harbor-v2/`) is the reference for it. A teal comment still sits on line 10 of `globals.css` ("warm paper, navy ink and teal actions") and the `--seg-*` ring colours still include teal (`--seg-0: #087a68`). Treat the older palette tables as history until the owner records a decision.
4. **Two sets of state colours.** Product tokens use success `#0f5a41` and warning `#7a3f1f`. The home page stylesheet and the Harbor v2 reference use `#176e52` and `#92512f`. Both are in use.
5. **Typeface differs from the Harbor v2 constitution.** The constitution says never replace the platform system font with Inter. The product ships Inter and the home page adds two more families. No owner decision resolving this was found while writing this file.
6. **Stale path.** `docs/design-system/` was reported missing (404) on `main`. No tracked file searched here links to it, and this file does not rely on it. The live design sources are `globals.css`, `home-landing.css`, `pictures-depth.css`, `docs/uiux/` and `docs/design/harbor-v2/`.
7. **Reference vs implementation.** The Harbor package states what is verified (colour parity on the frozen landing) and what is not (every signed-in screen). `docs/uiux/REFERENCE-FIDELITY-CHECKPOINT.md` holds the unverified acceptance. Nothing here is a certification of accessibility or visual fidelity.
