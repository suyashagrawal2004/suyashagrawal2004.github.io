---
version: 2
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface: home page (the whole portfolio)

Mode: Persuade. Audience: recruiters and hiring managers for AI/ML roles. Job: decide in a skim whether to interview Suyash. Action: email him, open the resume, or send the contact form. Proof: two live solo products (EduJobs, ZapFee) with test and commit counts, team products at Appiness, education, certificates, all one click from their evidence. Constraints: static export on GitHub Pages; no photograph of Suyash; one long scrolling page with animation throughout; a contact section.

Memorable moment: "Every layer, one engineer": a pinned isometric product stack (data, backend, AI, interface) that starts exploded with labelled layers, snaps together as you scroll (and comes apart again scrolling back), then a paper plane takes off from the top and the live products appear. Revised 2026-12-06 after the user asked for "scrolling animations show something being assembled/disassembled like in https://www.tovmach.com/".

## Direction contract

THESIS: The case for hiring Suyash told as a calm, well-made field report: who he is, why hire him, the proof (selected work with live links and architecture), then how to reach him. It refuses the dark developer portfolio with one neon accent, the clean corporate grid, and the cartoon space theme of v2 (no moon, stars, rockets, planets or anything "moonshot").

OWN-WORLD: Forest green (#0E3B2E) and deep forest (#0A241C) sections alternate with cream (#F2EEE3) day sections and one terracotta (#C4572E) band; citrus (#F2C94C) is reserved for actions; terracotta on light grounds and clay (#F0A07E) on dark grounds mark the one highlighted word or number; sage (#A8C3A0) is a quiet card tone. Bricolage Grotesque display (700, tight), Instrument Sans body, JetBrains Mono only for dates, tech names and data. Thin ink lines (1.5px), 18–22px radii, pill buttons, soft offset-and-blur shadows, no tilted cards, no hard block shadows, no marquees. Recurring motifs: the arch (a tall rounded doorway framing each illustration) and the paper plane.

STORY: The visitor learns in one screen that Suyash is an AI/ML engineer who ships whole AI products alone, believes it through four proof-backed reasons and the selected work (live links, architecture, numbers), and acts by emailing him, opening the resume or sending the contact form.

FIRST VIEWPORT: Forest green. Left: Bricolage headline "I ship whole AI products, alone." with "alone." in clay, a one-line pitch naming AI/ML Engineer at Appiness Interactive, a citrus "Hire me" pill (primary, jumps to contact) and an outlined "See the work" pill, then the availability line. Right: a lighter-green arch in which a paper plane launches from a parcel and flies a dashed trail upward, with two small proof cards (EduJobs live, ZapFee live) and a test-count chip resting on the arch's edges.

FORM: Revised by the user on 2026-12-06 from the v2 moonshot build: "it looks like ive copied the moonshot design entirely, can you make it a little less similar by using maybe different colors, removing "moon" from everywhere - it should not be related to 'moonshot'. can you make it a wee little less cartoonish - a hint of professionalism needs to be there." The user chose the forest and citrus palette, then rejected the illustrated figure as too cartoonish: "you dont have to use me specifically ... you can use any character like robot, animal, a human, non-living objects like plane or anything", and "you can use multiple characters too". The cast is objects, no people: a paper plane (the travelling motif for "I ship"), a parcel, an AI chip, a shield, a laptop, a desk still life. The journey runs newest first ("newest holds the most importance"). The flow, detail and professionalism of iromn.github.io still lead the structure. Signature interactions: a ~1.3s opening in which the page is seen through the letters of SUYASH and the view dives into the A ("the starting page to load in as a zoom in inside of a text ... relatively fast"); a liquid-glass menu that tints itself to the band behind it, with a glass lens that slides between links; the pinned assembly of the product stack; the pinned "Why hire me" sequence where a drawn object swaps per reason; selected work as a book whose pages turn as you scroll ("use a book flip design for my projects"), with a Contents index beside it that riffles to any project ("a way to see all projects near the flipbook ... teleport to any project, with a quick animation"); and the short version as a hanging SA block whose string wipes one fact into the next ("a hanging block dangles and keeps changing the content on the screen"). Motion grammar: calm exponential ease-outs and gentle springs, a gliding idle on the plane, object swaps, scroll-driven pinned sequences; all off or stacked under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- The chat assistant is kept and restyled to the new palette; the theme switcher is dropped.
- Contact form posts nothing to a server (static hosting): it composes an email in the visitor's mail app.
