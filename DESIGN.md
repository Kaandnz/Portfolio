---
name: Kağan Deniz Portfolio
description: A bilingual single-page portfolio on a warm near-black ground. One typeface, no accent colour; each project sits on a dark mat tinted with the hue of its own interface.
colors:
  canvas: "#111110"
  surface: "#1a1a18"
  ink: "#efeee9"
  ink-secondary: "#b7b5ad"
  ink-muted: "#918f86"
  line: "rgb(239 238 233 / 0.14)"
  line-strong: "rgb(239 238 233 / 0.32)"
  dialog-scrim: "rgb(9 9 8 / 0.82)"
  mat-b2b: "oklch(0.28 0.035 268)"
  mat-route: "oklch(0.28 0.035 158)"
  mat-iskonto: "oklch(0.28 0.035 305)"
  mat-squadvoice: "oklch(0.28 0.035 328)"
  mat-rota: "oklch(0.28 0.035 45)"
typography:
  display:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(31px, 4.1vw, 54px)"
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 44px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  email:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(25px, 8.8vw, 118px)"
    fontWeight: 600
  title-work:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(23px, 2.3vw, 29px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
rounded:
  none: "0px"
  shot: "7px"
  phone: "18px"
  full: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter: "40px"
  container: "1280px"
components:
  pill-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  mat:
    backgroundColor: "{colors.mat-b2b}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  case-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "1040px"
---

# Design System: Kağan Deniz Portfolio

## Overview

**Creative North Star: "The work supplies the colour"**

The page is quiet: a warm near-black ground, warm off-white type, one typeface. The screenshots are the only saturated thing on it. Each one is mounted on a flat, dark mat carrying a trace of that product's own hue, the way a print is mounted on card, and the four products named in the opening sentence are underlined in the same hue.

The opening is one first-person sentence, not a headline with a badge over it. It is also the control for the deck under it: pointing at a product's name brings its card forward.

This replaced an earlier dark look built on Inter, a periwinkle accent, a hero glow and identical grey cards, which read as a template. The first version of the mats used each product's full colour; as large blocks they fought the black ground and each other. Do not bring either back.

## Colors

- **Ground and ink** are the tokens in `src/app/globals.css`. Canvas for the page, surface for the case-study sheet and the closing contact band.
- **Ink steps:** ink for what must be read, ink-secondary for prose, ink-muted for metadata. All three clear 4.5:1 on canvas and surface.
- **Project colours** come from one number: `hue` on each project in `src/data/portfolioData.ts`. `.tint` in `globals.css` turns it into the mat (`--mat`), the fill behind the active word in the opening sentence (`--mark`) and the line under the others (`--rule`). The five mats in the frontmatter are examples.

**The No Accent Rule.** There is no brand accent. Links, buttons, focus rings and the current section are drawn in ink. If something seems to need a colour, it needs a product behind it.

**The Same Darkness Rule.** Every project gets the same lightness and chroma; only the hue changes. No project may carry its own, stronger colour. To make the mats lighter or richer, change `.tint` for all of them at once.

## Typography

Familjen Grotesk everywhere, latin and latin-ext (Turkish needs ğ, ş, ı, İ). No second family and no monospace: dates and technology lists are plain text in ink-muted.

Sizes step clearly: sentence, section title, project title, prose, label. Nothing on the page is smaller than 14px, and labels are 15px or more except in the narrowest menu.

**The Plain Label Rule.** No uppercase tracking, no eyebrow labels over headings, no numbered sections. Sentence case in both languages.

Turkish compounds such as "e-ticaret" go through `components/ui/Text.tsx`, which keeps them from breaking at the hyphen.

## Layout

- `.page-shell` is 1280px wide with 20px gutters, 40px from 640px.
- `.section-split` (work, experience, skills) puts the section heading in a 4/12 column that stays in view while its content scrolls past in the other 8. It stacks below 1024px.
- Own products sit on a 12-column grid whose spans follow the shape of each picture (`tileLayout` in `ProjectCard.tsx`): 7+5, 12, 5+7, 4+8, 4+4+4. Every filter must still end in full rows; check this when adding a product.
- The deck lies horizontal from 900px and vertical below.

## Elevation & Depth

Flat. The one shadow on the page (`--shadow-shot`) is under a screenshot on its mat, because the picture really does sit on top of something. It includes a faint hairline so dark screenshots keep their edge on a dark mat. The case-study sheet has a larger one over its scrim. Nothing else floats, glows or blurs.

## Shapes

- Mats, deck cards and the sheet have square corners.
- Controls are full pills or plain underlined text.
- Screenshots have a 7px corner, phone screens 18px, only where the corner is visible.

## Components

- **Deck** (`components/hero/Deck.tsx`): four mats overlapping like divider cards. Cards never change size; switching only translates them.
- **Mat** (`ProjectCard.tsx`): landscape screenshots tuck into the bottom right corner and run off it; phone screens stand in the middle. An internal app without screenshots shows a sentence on its mat, never an icon or a placeholder.
- **Text link** (`.link`): underlined at rest; the line redraws on hover. External links carry a small arrow.
- **Primary pill:** ink on canvas, for email and contact only.
- **Section nav:** a line under the section being read, sliding between items. Below 960px it moves to a second row.
- **Case study** (`ProjectModal.tsx`): a native `<dialog>`. The screenshot travels out of its mat into the sheet, the mat stays empty while it is out, and it returns on close (`src/lib/morph.ts`).

### Motion

- Things that travel use `--ease-settle` over 520 to 640ms. Feedback is 180ms. Exits are shorter than entrances.
- Motion shows where something came from or went: the picture between mat and dialog, the deck, the nav line, tiles closing up after a filter. Sections do not fade in on scroll.
- Content is in place by default. Scroll and view-transition effects sit behind `@supports` or a feature check, so a browser without them shows the finished state.
- `prefers-reduced-motion` switches all of it off; the dialog opens and closes at once.

## Do's and Don'ts

### Do:

- Give a new product the hue of its own interface and nothing else.
- Show real screenshots at a size where the interface can be read.
- Animate transforms and opacity only.
- Check 320px, 390px, 768px, 1024px and 1440px in both languages; Turkish lines run longer.

### Don't:

- Don't add gradients, glows, glass, grain or decorative icons.
- Don't add status dots, pill badges, stat strips or tag clouds.
- Don't put an accent colour on interface elements.
- Don't wrap entries in bordered cards; the mat is the frame.
- Don't place text over a screenshot.
