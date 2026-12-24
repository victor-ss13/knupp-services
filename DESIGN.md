---
name: Knupp Services
colors:
  bg: "#14110d"
  surface: "#1d1914"
  text: "#f1ece4"
  muted: "#b3aa9e"
  gold: "#c9a45c"
  gold-soft: "#d4b676"
  gold-hairline: "#8f7440"
  line: "rgba(241,236,228,0.14)"
  line-strong: "#6c6963"
typography:
  h1:
    fontFamily: "Newsreader"
    fontSize: "clamp(48px, 6.67vw, 96px)"
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Newsreader"
    fontSize: "clamp(36px, 4.45vw, 64px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Newsreader"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.22em"
  numeral:
    fontFamily: "Newsreader"
    fontSize: "40px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  "96": "96px"
  "128": "128px"
rounded:
  sm: "2px"
  md: "4px"
---

# Knupp Services — DESIGN.md (Direction A + C: Obsidian, photo-first)

## Overview

Status: source of truth for the visual system. Mockups: design/direcao-a-c-v2.pen. The DESIGN.md wins over the mockup if they disagree.

### Principles (testable)
1. Warm graphite, never pure black: page background is #14110d.
2. Gold is rare: only hairlines, numerals, icons, the primary button and small accents. Never gold body text, no metallic shine, no gradient except the dark veil over photos.
3. One italic serif word per heading, at most.
4. Photography is large and comes early; the gallery sits right after the hero.
5. Legibility first: body text 18px minimum, phone number always visible, no text over a photo lighter than #4a443b.
6. No shadows. Depth comes from color blocks and photos.

## Colors
| Token | Hex | Use |
|---|---|---|
| bg | #14110d | page background |
| surface | #1d1914 | cards, bands |
| text | #f1ece4 | all primary text, including text over photos |
| muted | #b3aa9e | secondary text, ONLY on solid bg/surface |
| gold | #c9a45c | numerals, hairlines, icons, primary button fill |
| gold-soft | #d4b676 | hover/focus accent of gold |
| gold-hairline | #8f7440 | decorative lines only, never text |
| line | rgba(241,236,228,0.14) | decorative dividers only, never the only border of a control |
| line-strong | #6c6963 | text at 40% on bg; borders of interactive controls (secondary button), 3.4:1 vs bg |

## Contrast (WCAG 2.x, ratio)
text/bg 16.0 · text/surface 14.9 · muted/bg 8.2 · muted/surface 7.6 · gold/bg 8.0 · gold/surface 7.4 · bg on gold (button label) 8.0 · bg on gold-soft 9.6 · gold-hairline/bg 4.2 (decor only) · line-strong/bg 3.4 · text on #3a352d 10.3 · text on #4a443b 8.2 · muted on #4a443b 4.2 (forbidden) · text border on #3a352d 10.34 · text border on #4a443b 8.19 · gold-soft/bg 9.64 · gold-soft on #3a352d 6.23 · gold-soft on #4a443b 4.93.

## Typography
- Headings: Newsreader 400, tight tracking (-0.02em), italic emphasis on one word.
- Body/UI: Inter 400/500/600.
| Role | Size / line-height | Notes |
|---|---|---|
| H1 | clamp(48px, 6.67vw, 96px) / 1.0 | hero only |
| H2 | clamp(36px, 4.45vw, 64px) / 1.05 | sections |
| H3 | 28px / 1.15 | service titles |
| Body | 18px / 1.6 | never below 18px; line length max 65 characters |
| Label | 13px / 1.4, 600, 0.22em, UPPERCASE | eyebrows, chips, buttons; never below 13px |
| Numerals | Newsreader 40px, gold | 01, 02… |

## Layout
- Base unit 4px. Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128. Only values from the scale are allowed for spacing; 10, 11, 14, 18, 28, 56, 88 and 120 are not (font sizes and line heights are not spacing).
- Gutters 24px mobile / 40px desktop; container content max 1360px.
- Section padding (vertical): 96px below 1024px, 128px from 1024px up (scale values only; no fluid clamp).
- Breakpoints: 390 (design), 768, 1024, 1440 (design).

## Elevation & Depth
No shadows. Depth comes from color blocks and photos.

## Shapes
Radius: 2px images/cards, 4px buttons. No pills.

## Components
- Eyebrow: "01 ── THE WORK" (number gold, 40px hairline gold-hairline, label muted).
- Primary button: gold fill, bg-colored label, 4px radius, min height 48px. Hover: gold-soft.
- Secondary button: 1px line-strong border, text label; hover: border gold. Over a photo, the secondary button border uses text (#f1ece4) instead of line-strong, because line-strong drops below 3:1 over a darkened photo (2.2 on #3a352d).
- Header: fixed at the top at every width, bg at 95% with a 1px line bottom border; 88px tall below 1024px, 112px from 1024px. Vertical company logo on the left (vector, transparent background, recolored to the palette: "K" and name in text, laurels and thin rules in gold; 72px tall, 96px from 1024px), with no separate brand text; language selector and phone action on the right. From 768px the action is the phone number as a text link; below 768px it is the gold "Call" button (min height 48px). No bottom bar. A dark scrim also covers the top of the hero so the header stays legible. Section links (home only, not on the 404): Work, Services, Reviews, Contact, in page order, in a `nav` between the brand and the actions. Shown only from 1024px and only while they fit in one line (a container query in em, so a larger browser font hides them); below that the header is unchanged, with no menu button. Label size at weight 500 in text color, gold-soft on hover, 48px click height, 16px between links (24px when the header is wider). Plain anchors: no client JavaScript and no active-section highlight.
- Compact header (narrow screens; in em, so a larger browser font triggers it too): below 420px the gaps tighten and the "Call" button drops its icon. The logo keeps its size at every width.
- Language selector: a native `details` element, no JavaScript. The button shows the current code (EN, PT, ES), at least 48x48px, 1px line-strong border (gold on hover and while open). The list opens below the header, right-aligned with the header actions: surface background, 1px line-strong border, 4px radius, one 48px row per language written in its own name, gold check on the current one. The 404 page has no selector.
- Services list: 1 column, 2 from 768px, 3 from 1024px. The last item, alone on its row, is centered and keeps the width of one column.
- Gallery tile: sharp 2px corners, bottom-left chip with job type only (e.g. SHOWER).
- Chip: background bg at 85% or #2a251e.
- Hero: full-bleed photo; veil from rgba(20,17,13,0.70) at top to bg at the bottom; text lower-left.
- Keyboard focus: every interactive element uses :focus-visible with a 2px outline in gold-soft (#d4b676) and 3px offset, including over photos.

## Imagery
Only real Knupp photos from images/work (processed copies produced by the image script (sharp); design/assets holds unprocessed mockup-only copies with EXIF and must never be committed). No photo of unfinished work in prominent places. AI-made images are labeled in CREDITS.md.

## Motion
| What | Effect | Duration | Curve |
|---|---|---|---|
| Section entrance | fade + 12px rise | 500ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Gallery tile entrance | fade per tile as it enters, 80ms between tiles of the same row | 500ms | ease-out |
| Button hover | color change | 200ms | ease-out |
| Gallery tile hover | image scale 1.02 | 400ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Lightbox open/close | fade | 200ms | ease-out |
Rules: all motion respects prefers-reduced-motion (no movement, instant); never hide or delay the hero photo or the phone number (the LCP image never starts at opacity 0); content with animated entrance must show without JavaScript.

## Honesty
No "Licensed & Insured", prices, specific cities, invented reviews, badges or awards. Reviews are the 3 real Google reviews, original text, attributed. Site stays noindex until the owner approves.

## Do's and Don'ts

### Don't:
- Forbidden pairs: muted over photos; gold-hairline as text; gold text on surface under 16px.
- Don't use the navy from the original logo; the site uses the recolored version.
- Don't use pure black, gold body text, metallic shine, or any gradient except the dark veil over photos.
- Don't use shadows or pills.
- Don't use line as the only border of a control.
- Don't use spacing values outside the scale (10, 11, 14, 18, 28, 56, 88 and 120 are not allowed).
- Don't add anything listed under Honesty.
