---
name: Suyash Agrawal, Portfolio
description: A moonshot mission log for an AI/ML engineer; purple night, cream day, ink outlines, lime for actions.
colors:
  electric-purple: "#6a2cff"
  purple-deep: "#5420db"
  ink: "#17102b"
  cream: "#f5efe0"
  paper: "#fff8e8"
  launch-lime: "#d6ff3f"
  hot-pink: "#ff5fbf"
  lilac: "#b9a5ff"
  ink-70: "rgba(23, 16, 43, 0.74)"
  cream-75: "rgba(245, 239, 224, 0.92)"
  error-magenta: "#a30f5e"
typography:
  display:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(46px, 6.1vw, 92px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(40px, 5.2vw, 76px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 54px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.14em"
    fontWeight: 400
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.15
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
  micro-label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    letterSpacing: "0.06em"
rounded:
  pill: "999px"
  card-xl: "28px"
  card: "24px"
  card-sm: "22px"
  node: "18px"
  field: "16px"
  item: "14px"
spacing:
  gutter: "32px"
  gutter-mobile: "20px"
  container: "1320px"
  section: "120px"
  section-mobile: "100px"
  card-pad: "26px"
  stack: "24px"
components:
  button-primary:
    backgroundColor: "{colors.launch-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  button-primary-lg:
    backgroundColor: "{colors.launch-lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "17px 28px"
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  button-outline:
    backgroundColor: "{colors.electric-purple}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "17px 28px"
  button-outline-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-link:
    backgroundColor: "{colors.launch-lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  proof-link:
    backgroundColor: "{colors.hot-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  badge-solo:
    backgroundColor: "{colors.hot-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  badge-team:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px 16px"
  card-panel:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card-xl}"
    padding: "28px 32px"
  stat-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  channel:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card-sm}"
    padding: "16px 18px"
  nav-pill:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px"
---

# Design System: Suyash Agrawal, Portfolio

## Overview

**Creative North Star: "The Moonshot Mission Log"**

The portfolio is a mission told in sticker-book graphics: an electric purple starfield and ink night sections alternate with cream day sections, and an original illustrated astronaut (the stand-in for Suyash; no photograph is ever used) rides a cratered moon from launch to contact. Every solid shape is outlined in ink and casts a hard, unblurred offset shadow, so the page reads as cut-paper stickers pressed onto a printed sky. Type is loud and chunky (Dela Gothic One), softened by a single Instrument Serif italic word per heading.

Density is generous and scroll-paced. Three signature sequences pin to the viewport and advance with scroll (Why hire me, Selected work, The journey so far); everything else stacks as full-bleed colour bands inside a 1320px column. Motion is springy and playful (pop-ins, twinkling stars, marquees, an orbiting rocket, a poke-able astronaut), and all of it switches off under reduced motion.

The system refuses the dark developer portfolio with one neon accent and the clean corporate grid. Its playfulness is held in check by evidence: every claim on the page links to a live product, a certificate or a counted fact.

**Key Characteristics:**
- Alternating night (purple, ink) and day (cream) bands, never gradients.
- Ink outlines (2.5px to 3px) and hard offset ink shadows on every raised shape.
- Pills everywhere interactive; large rounded cards (22px to 28px) for content.
- Dela Gothic One display with one Instrument Serif italic accent word per heading.
- An original SVG astronaut whose prop changes with the story (wave, rocket, spark, shield, flag).
- Pinned scroll sequences on desktop that un-pin into plain stacks on small screens and reduced motion.

## Colors

Five saturated inks on two grounds: purple and ink for night, cream for day, with lime and pink doing the pointing.

### Primary
- **Electric Purple** (night ground): the body and hero background, the contact band and the starfield. On cream sections it becomes the colour of accent words, stat numbers, milestone dates, active carousel dots and the hard shadow behind the cream work panel.
- **Purple Deep**: the journey band only, so the horizontal journey reads as a deeper stretch of sky.

### Secondary
- **Launch Lime**: the action colour. Primary buttons ("Hire me", "Send message", "Live site"), proof chips that link out, the resume channel, the copy button, nav-link hover fills, the focus ring on night grounds, the text-selection highlight and the scrollbar thumb. On night grounds it also carries the brief-pinned marks: the italic accent word, the hero skills ticker, the rotating "open to relocation" sticker and the availability status dot.

### Tertiary
- **Hot Pink**: the highlight colour. The "Solo build" badge, proof-document pills on journey cards, the pink ticker band, one stat-card tone, and the astronaut's blinking antenna.
- **Lilac**: a quiet card tone in the certificate grid (every fourth card from the third).

### Neutral
- **Ink**: all outlines, all hard shadows, the work, about and footer bands, and body text on cream.
- **Cream**: the day ground (why, short version, credentials), text on night grounds, card and panel fills.
- **Paper**: a warmer near-white for chips, badges, inputs, flow nodes and the neutral stat and certificate cards, so they lift off cream without a shadow.
- **Ink 70 / Cream 75**: secondary text on cream and on purple respectively; both hold 4.5:1 against their grounds.
- **Error Magenta**: form error text; invalid fields switch to a `#c0136f` border on a `#ffe8f4` fill.

### Named Rules
**The Lime Means Go Rule.** Lime fills belong to things you can press or follow: buttons, link chips, the resume channel, the copy button. A static card, label or panel is never filled lime. The only non-action lime is the brief-pinned set on night grounds (accent word, skills ticker, sticker, status dot).

**The Pink Points Rule.** Pink is the highlight: it marks what deserves a second look (solo authorship, proof documents, a headline stat). It never fills a primary action and never fills a whole band except the pink ticker.

**The Night and Day Rule.** Sections alternate between a night ground (purple, purple deep or ink, cream text) and the cream day ground (ink text). Accent words follow the ground: lime on night, purple on day.

## Typography

**Display Font:** Dela Gothic One (with Arial Black, sans-serif)
**Accent Font:** Instrument Serif italic (with Georgia, serif)
**Body Font:** Bricolage Grotesque (with system-ui, sans-serif)

**Character:** A heavy, rounded poster face does the shouting; one serif italic word per heading turns the shout into a voice; a warm grotesque keeps the reading friendly and fast.

### Hierarchy
- **Display** (400, clamp(46px, 6.1vw, 92px), 0.98): the hero headline only, set line by line. 44px on mobile.
- **Headline** (400, clamp(40px, 5.2vw, 76px), 0.95): every section title; contact stretches to clamp(46px, 7vw, 108px). Balanced wrapping.
- **Title** (400, clamp(32px, 3.6vw, 54px)): reason titles in Why hire me (max 13ch) and project panel titles (clamp(34px, 3.4vw, 54px)).
- **Accent** (Instrument Serif italic 400, 1.14em of its parent): exactly one word or short phrase inside a heading, plus the about figure caption.
- **Card title** (Bricolage 800, 22px, 1.15): journey milestone titles; certificate titles use the display face at 19px.
- **Body** (400, 18px, 1.55; 17px under 860px): paragraphs, capped near 34em to 36em; project summaries cap at 60ch.
- **Lede** (400, 20px, 1.55): hero and contact introductions, in Cream 75 with the name in bold cream.
- **Label** (700, 14px to 16px): buttons, chips, tabs, nav links.
- **Micro label** (800, 12px to 13px, 0.06em, uppercase): field-style labels inside cards only (channel names, about facts, the Solo/Team tag in the work list).

### Named Rules
**The One Italic Word Rule.** A heading gets at most one Instrument Serif italic accent, and it carries the emotional turn ("alone.", "so far", "receipts included."). Never set a whole line in the accent face.

**The No Kicker Rule.** Nothing sits above a heading: no eyebrow, kicker or category label. Uppercase micro labels exist only as field names inside cards.

**The Counted Numbers Rule.** A big display number holds a real count (2, 4,556, 1,141, 8.52) and nothing else; words and unmeasured percentages never occupy a stat slot. Project stats render only when the value is numeric.

## Layout

Content lives in a centred column of `min(1320px, 100% - 64px)`; full-bleed bands pad sideways with `max(32px, (100% - 1320px) / 2)`, dropping to 20px gutters under 860px. Bands breathe with 120px to 150px of vertical padding (100px to 110px on mobile). The hero fills the first viewport (100svh) as a 1.15fr / 1fr split of copy and astronaut scene, with the skills ticker on its bottom edge.

Three sequences are scroll-pinned: Why hire me (a sticky 100svh two-column stage whose reason swaps per scroll quarter), Selected work (a 300px project list beside a full-height panel with Overview and Architecture tabs) and The journey so far (milestone cards translated horizontally along a dashed lime path, alternating high and low with a slight tilt). Static grids use four columns for stat and certificate cards and three for stack groups.

Breakpoints: at 1100px the nav links hide, the work list narrows to 220px, the architecture flow drops to two columns and four-column grids become two. At 860px every grid goes single-column, the hero stacks with a 300px astronaut scene, and the pinned sequences are replaced by plain stacked lists (their titles supplied by the stacked version). Under `prefers-reduced-motion` the same un-pinning happens at every width, laid out as auto-fit grids, and all animation and transition durations collapse.

**The Un-Pin Rule.** Every pinned scroll sequence has a stacked twin that shows all of its content in order; at 860px and below, and under reduced motion, the twin replaces the pin.

**The Clear Chat Rule.** The fixed chat button never covers content: the footer keeps 104px of bottom clearance on mobile, and on desktop the hero ticker stops 104px short of the right edge in a pill cap so the button sits on clear purple.

## Elevation & Depth

Depth is printed, not lit. Raised shapes cast hard ink shadows with zero blur, offset down and to the right, and press flat on click. Soft blur appears in only two places: the drop shadow under the astronaut illustrations, and an extra soft halo under the nav pills once the page has scrolled. Layering otherwise comes from the night and day bands and from paper-on-cream tonal lifts.

### Shadow Vocabulary
- **Sticker** (`box-shadow: 4px 4px 0 #17102b`): buttons, pills, flow nodes, certificate cards, channels, screenshots, the focused input.
- **Sticker lifted** (`box-shadow: 6px 6px 0 #17102b`): hover state, paired with a (-2px, -2px) translate.
- **Sticker pressed** (`box-shadow: 1px 1px 0 #17102b`): active state, paired with a (3px, 3px) translate.
- **Slab** (`box-shadow: 7px 7px 0 #17102b`): stat cards, journey milestones, the contact form card.
- **Chip** (`box-shadow: 3px 3px 0 #17102b`): link chips and badges.
- **Purple cast** (`box-shadow: 8px 8px 0 #6a2cff`): the cream work panel on the ink band; the active work-list item uses 4px.

### Named Rules
**The Hard Shadow Rule.** Shadows have zero blur and always fall bottom-right in ink (purple only on the ink band). Hover lifts toward the light; press sinks into the shadow.

## Shapes

Interactive things are pills (999px): buttons, chips, tabs, badges, nav groups, the ticker's desktop cap. Content containers are generously rounded: 28px for the work panel and form card, 24px to 26px for milestones and stat cards, 22px for certificates and channels, 18px for flow nodes, 16px for inputs and screenshots, 14px for work-list rows. Outlines are ink at 2.5px (the shared line) or 3px on large cards, 2px on small stack chips. Badges sit rotated -4deg; journey cards tilt plus or minus 1.2deg; the speech bubble has one tight 4px corner pointing at the astronaut. Illustration is original SVG: the astronaut, a cratered moon, four-point stars, the wordmark planet and an orbiting rocket.

## Components

### Buttons
Chunky, tactile and pressable.
- **Shape:** full pill (999px), ink outline, sticker shadow.
- **Primary:** lime fill, ink text, Bricolage 700 16px, 13px 22px padding; large variant 18px with 17px 28px.
- **Secondary:** cream fill ("Resume" in the nav).
- **Outline:** transparent with cream outline and text on night grounds (purple-filled in the hero); fills cream with ink text on hover. An ink-outline variant serves cream grounds ("Write another").
- **Hover / Active:** spring translate (-2px, -2px) with the lifted shadow; press to (3px, 3px) with the pressed shadow. Springs use `cubic-bezier(0.34, 1.56, 0.64, 1)`.

### Chips and Badges
- **Fact chip:** paper fill, ink outline, 14px 700; states a counted fact or a model name.
- **Link chip:** lime fill with chip shadow and an arrow; opens live evidence.
- **Proof pill:** pink, with a document icon; opens a certificate or letter from a journey card.
- **Authorship badge:** tilted sticker on every project panel. "Solo build" is pink; team products (Vola, Saha, Smart Physio) are always paper-filled and read "Team · Appiness".

### Cards / Containers
- **Work panel:** cream, 3px ink outline, 28px corners, purple cast shadow, 28px 32px padding; head with title and badge, Overview/Architecture tabs, scrolling body, footer of numeric stats and stack chips.
- **Stat card:** 230px minimum, 26px padding, slab shadow, a tone of pink, purple or paper with a counting display number and a 17px 700 label. The shipped first card is lime; that is a known exception to The Lime Means Go Rule, not a tone to reuse.
- **Milestone:** 320px cream card, slab shadow, purple display date, 22px 800 title, pin-icon place line, proof pills. The final "Jan 2026–now" card ships lime-filled; that is a known inconsistency (lime on a non-action), not a pattern for the current milestone.
- **Certificate:** a link card, 190px minimum, paper with lime and lilac rotating tones, "View PDF" foot.

### Inputs / Fields
- **Style:** paper fill, ink outline, 16px corners, 13px 16px padding, 17px text; labels 15px 800 above.
- **Focus:** no outline; the field lifts (-1px, -1px) and gains the sticker shadow.
- **Error:** magenta border on a pink-tinted fill with a 14px 700 message below. Reason chips act as a single-select pill group that fills ink when chosen.

### Navigation
Three floating cream pills on a fixed bar: the wordmark (tilts on hover), centred section links (lime hover fill, hidden at 1100px and below), and the action pair (cream Resume, lime Hire me). After scroll each pill gains a soft halo under its hard shadow.

### Ticker
A full-bleed marquee band with ink borders top and bottom, Dela 20px items separated by small stars, in lime (hero), pink or ink; the stack section stacks two counter-scrolling bands rotated -1.5deg.

### Architecture Flow
Numbered paper nodes with purple step discs and ink arrows (the shipped build fills every third node lime, a known exception to The Lime Means Go Rule), snaking across three columns, two at 1100px, one at 860px.

### Astronaut
The original SVG mascot (320 by 400 viewBox) with curly hair, glasses and a blinking pink-and-lime antenna. Poses are wave (hero), rocket, spark, shield and flag (one per hire reason); the arm swings to the new prop on a spring. It floats, blinks and can be poked for speech bubbles; it never stands in for a real photograph.

## Do's and Don'ts

### Do:
- **Do** outline every raised shape in ink (2.5px, 3px on large cards) and give it a zero-blur bottom-right ink shadow.
- **Do** reserve lime fills for things that can be pressed or followed.
- **Do** use pink to highlight solo authorship, proof documents and a headline stat.
- **Do** alternate night and day bands, with lime accent words on night and purple accent words on day.
- **Do** label Vola, Saha and Smart Physio "Team · Appiness" wherever they appear.
- **Do** back every claim with a live link, a document or a counted number.
- **Do** give every pinned scroll sequence a stacked twin for 860px and below and for reduced motion.
- **Do** keep the fixed chat button clear of content (mobile footer clearance, desktop ticker pill cap).

### Don't:
- **Don't** put kickers, eyebrows or category labels above headings.
- **Don't** put words or unmeasured percentages in a big-number stat slot.
- **Don't** present team products as solo work.
- **Don't** invent claims, clients or metrics.
- **Don't** fill a static card or label with lime.
- **Don't** use blurred shadows on cards or buttons; blur is only for the astronaut and the scrolled nav halo.
- **Don't** set more than one Instrument Serif italic accent in a heading.
- **Don't** use a photograph of Suyash; the astronaut is the stand-in.
