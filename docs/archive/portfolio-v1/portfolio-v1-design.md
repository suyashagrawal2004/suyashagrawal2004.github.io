<!-- ARCHIVE: a historical record of portfolio v1 (live Apr 2026 to Dec 2026), kept as a keepsake. It is NOT the design system for this project and must not inform any new design. The active design system, once it exists, is DESIGN.md at the repository root. -->
---
name: Suyash Agrawal Portfolio (v1)
description: Night-mode developer portfolio in electric lime on near-black, with scroll-driven motion.
colors:
  electric-lime: "#f3ffca"
  page-black: "#121212"
  surface-black: "#0a0a0a"
  surface-raised: "#1a1a1a"
  surface-deep: "#080808"
  surface-deepest: "#050505"
  text-white: "#ffffff"
  text-ash: "#a3a3a3"
  lavender-violet: "#3b0764"
  lavender-page: "#c4b5fd"
  coffee-brown: "#8b5523"
  cream-page: "#fdfbf7"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
  title:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.3em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  card: "32px"
  portrait: "40px"
  pill: "9999px"
spacing:
  card: "32px"
  section: "128px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.electric-lime}"
    textColor: "{colors.page-black}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "16px 32px"
  chip-skill:
    backgroundColor: "rgba(255,255,255,0.1)"
    textColor: "{colors.text-ash}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card-project:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.card}"
    width: "640px"
    height: "360px"
  card-certificate:
    backgroundColor: "rgba(255,255,255,0.1)"
    rounded: "{rounded.lg}"
    padding: "32px"
    width: "320px"
---

# Design System: Suyash Agrawal Portfolio (v1)

> Archived keepsake. Screenshots of the live site are in `screenshots/`; the original Stitch concept that started it is in `origin/`. To run v1 again: `git checkout portfolio-v1`, then `npm ci && npm run dev`.

## Overview

**Creative North Star: "The Night-Mode Terminal"** *(named for this archive; v1 never had a stated north star)*

v1 was a developer's portfolio built like a dark IDE theme: near-black surfaces, one electric-lime accent, and a lot of machinery in motion. It began on 13 April 2026 as a Google Stitch concept (a single static HTML page with a "gaming crosshair" cursor) and was rebuilt in Next.js the next day. Over the following eight months it grew a React Three Fiber phase (later removed), three colour themes, a Gemini chat assistant, and eight projects.

Its personality came from interaction gadgets more than from composition: a custom crosshair cursor, a scroll progress bar with a spinning gear riding its tip, headings that typed themselves out, a timeline that lit up as you scrolled, a horizontal project gallery pinned to the viewport, and a draggable contact dock. Layout was a conventional single-column stack of sections, each opening with a giant uppercase heading.

**Key Characteristics:**
- One loud accent (electric lime) on layered blacks; everything else greyscale.
- Space Grotesk for display, Inter for everything else; labels in tiny, widely tracked uppercase.
- Motion everywhere: typing text, fade-up reveals, glowing timeline, scroll-driven horizontal gallery.
- Rounded, softly bordered cards with hairline white borders instead of shadows.
- A visitor-selectable theme: Default (night), Lavender, Catppuccin (coffee).

## Colors

A night palette with a single high-voltage accent, plus two light alternate themes the visitor could switch to.

### Primary
- **Electric Lime** (#f3ffca): name, section headings, buttons, active nav, timeline progress, stats, scrollbar and cursor. Often paired with a matching glow (`0 0 20px` of itself).

### Neutral
- **Page Black** (#121212): page background.
- **Surface Black** (#0a0a0a): experience section, timeline node fill.
- **Surface Raised** (#1a1a1a): modals, theme pill, hero badge.
- **Surface Deep** (#080808) / **Surface Deepest** (#050505): skills section and footer, chat panel.
- **Text White** (#ffffff) and **Text Ash** (#a3a3a3): primary and muted text.
- Borders: white at 10% opacity throughout (`rgba(255,255,255,0.1)`), doubling as the chip and card fill.

### Alternate themes
- **Lavender:** pastel lavender page (#c4b5fd) with deep violet accent (#3b0764) and near-black purple text (#1a0533).
- **Catppuccin (coffee):** cream page (#fdfbf7) with coffee-brown accent (#8b5523) and dark-roast text (#3e2723).

### Named Rules
**The One Voltage Rule.** Only the accent carries colour; every other surface is a step on the black (or theme) ramp.

## Typography

**Display Font:** Space Grotesk (with sans-serif)
**Body Font:** Inter (with sans-serif)
**Icons:** Material Symbols Outlined

**Character:** A geometric, slightly technical grotesk shouting in uppercase over a neutral, readable Inter.

### Hierarchy
- **Display** (700, 48px mobile / 72px tablet / 96px desktop, line-height 1, tight tracking): the name in the hero, typed out letter by letter.
- **Headline** (700, 36px mobile / 60–72px desktop, uppercase): section titles (TECHNICAL SKILLS, EXPERIENCE & EDUCATION, PROJECTS, INDUSTRY CERTIFICATIONS), also typed out with a blinking cursor. LET'S CONNECT in the footer went to 128px, weight 900.
- **Title** (700, 24px): timeline entry titles; project names on cards ran 30px mobile / 60px desktop in Space Grotesk.
- **Body** (400, 18–20px hero, 14px elsewhere, relaxed leading): descriptions in muted ash.
- **Label** (700, 9–13px, tracking 0.15–0.5em, uppercase): dates, issuers, categories, "CLICK TO VIEW", the rotating role line in the hero.

### Named Rules
**The Whisper-and-Shout Rule.** Type lived at the two extremes: huge uppercase headings and tiny tracked uppercase labels, with little in between.

## Layout

A centred 1280px container with 32px side padding, sections stacked vertically with 128px vertical padding and alternating black surfaces.

- **Hero:** full viewport, two columns on desktop (text left, 3:4 portrait right), stacked on mobile with the portrait first.
- **Skills:** three-column card grid (two on tablet, one on mobile) of skill groups, with a full-width leadership card beneath.
- **Experience & Education:** a centred vertical timeline at least 1200px tall. Entries alternate sides on desktop and hang off a left rail on mobile. A glowing progress line fills as you scroll and the active node grows.
- **Projects:** a pinned 100vh stage inside a tall scroll container (100vh plus 75vh per project). Vertical scrolling translated a horizontal track of 640x360 cards (85vw wide on mobile).
- **Certifications:** a horizontally scrolling strip of 320px cards with arrow buttons on hover and a "SWIPE" hint.
- **Footer:** "Ready for impact?", a giant LET'S CONNECT, and a 2x2 grid of contact tiles.
- Fixed chrome: a glass header with centred nav, a right-edge floating contact dock (desktop), a chat button bottom-right, and a 2px scroll progress bar at the very top.

## Elevation & Depth

Mostly flat tonal layering: depth came from stepping between near-black surfaces and from hairline white borders, not from shadows. Light, not shadow, was the depth cue: the accent glowed (`box-shadow: 0 0 20px var(--primary)`) on the primary button, timeline progress, active nodes and the hero portrait's drop-shadow pulse.

### Shadow Vocabulary
- **Accent glow** (`0 0 20px` to `0 0 30px` of electric lime): primary button hover, progress bar, active timeline node.
- **Ambient lift** (`0 0 15px rgba(0,0,0,0.5)`): hero badge, certificate arrow buttons.
- **Modal veil** (95% black backdrop with a 40px blur): project case-study popups.

## Shapes

Soft, generous rounding that grew with element size: 8px buttons, 12px chips, 16px certificate cards, 20px skill cards, 28px leadership card, 32px project cards, 40px portrait frame, and full pills for the hero badge and theme switcher. Accent cards (internship certificate, leadership) carried a 4px lime bar down their left edge.

## Components

### Buttons
- **Shape:** gently rounded (8px).
- **Primary:** electric lime with black text, tracked uppercase label (16px 32px); glow on hover. Used once, for View Resume.
- **Secondary:** translucent white (10–20%) with white text, used for Details inside project cards.

### Chips
- **Style:** 10% white fill and border, ash text, 12px radius; every skill rendered as one.

### Cards / Containers
- **Skill cards:** 2% white fill, hairline border, 20px radius, 32px padding.
- **Project cards:** a typographic cover on a dotted grid with a lime radial glow, an oversized faded Material icon bleeding off the corner, numbered category label, giant name and three stats. On hover the stats swapped for a summary plus Visit Site / Case Study / Details buttons.
- **Certificate cards:** 320px wide, issuer label in lime, title, detail line, "CLICK TO VIEW" arrow; each opened its PDF.
- **Evidence chips** in the timeline: a lime figure (8.52 / 10.0, 92.8%, 94.4%), a divider and a label, linking to the marksheet PDF.

### Navigation
- Glass header (surface at 80% with a 16px blur), "SUYASH." wordmark, three tracked uppercase links in muted grey; the active section's link turns lime and scales up.
- Theme pill: three colour dots (lime, lavender, brown) on a dark pill.

### Signature motion and gadgets
- **Crosshair cursor:** a rotated cursor image masked in the accent colour; over clickable things it straightened and showed a dot with a ring, and over draggable areas it became a hand.
- **Scroll progress bar** with a half-visible gear at its tip, rotating 2.5 degrees per pixel scrolled.
- **Typing text:** headings typed at 80ms per character; the hero role line cycled through AI/ML Engineer, AI Product Manager, Generative AI Specialist, Full-Stack AI Builder.
- **Reveal:** content faded up 30px over 0.8s as it entered the viewport.
- **Timeline glow:** progress line height tied to scroll; nodes popped to 1.8x with a bouncy ease (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`).
- **Floating hero portrait:** greyscale on desktop until hovered, bobbing 20px on a 6s loop.
- **Draggable contact dock** and the **"Ask about Suyash" Gemini chat widget**.

## Do's and Don'ts

These describe how v1 worked, for the record. They are not guidance for any later design.

### Do:
- **Do** keep electric lime (#f3ffca) as the only accent on the night theme.
- **Do** set section titles in uppercase Space Grotesk, typed out on entry.
- **Do** link every credential to its PDF with a "CLICK TO VIEW" affordance.

### Don't:
- **Don't** introduce a second accent colour within a theme.
- **Don't** use drop shadows for depth on the night theme; step the surface ramp and use hairline borders instead.
