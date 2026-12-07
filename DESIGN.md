---
name: Rorisang Keoratile Molefe Portfolio
description: A junior full stack developer's portfolio set as South African road and wayfinding signage, legible at speed.
colors:
  asphalt: "#1b1d1c"
  road-ink: "#a9ada7"
  sign-white: "#f3f3ee"
  black: "#121312"
  green: "#0a6b3c"
  green-deep: "#064d2a"
  green-ink: "#cfe5d7"
  yellow: "#f2c300"
  yellow-ink: "#3d3100"
  brown: "#6a3a1e"
  brown-ink: "#ecd6c6"
  blue: "#1d4f9e"
  blue-ink: "#d6e2f5"
typography:
  display:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "0"
  headline:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 3.9rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0"
  title:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.45rem, 2.3vw, 2.2rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "0"
  destination:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.5vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "\"tnum\", \"lnum\""
  body:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  sign-copy:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 600
    lineHeight: 1.45
  label:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 800
    lineHeight: 1.3
  km-figure:
    fontFamily: "Overpass, Segoe UI, system-ui, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "\"tnum\", \"lnum\""
rounded:
  marker: "6px"
  tab: "8px"
  plate: "9px"
  sign: "16px"
  gantry: "20px"
  main-board: "22px"
spacing:
  rim: "4px"
  rim-gap: "7px"
  sign-pad: "clamp(22px, 3vw, 44px)"
  lane-x: "clamp(18px, 3.2vw, 52px)"
  gutter: "clamp(44px, 8.5vw, 132px)"
  section: "clamp(96px, 13vw, 176px)"
  frame: "1360px"
components:
  board-direction:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  board-direction-main:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.main-board}"
    padding: "clamp(28px, 4vw, 60px)"
  board-temporary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.black}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  board-attraction:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  board-information:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  plate:
    backgroundColor: "{colors.sign-white}"
    textColor: "{colors.black}"
    rounded: "{rounded.plate}"
    padding: "10px 18px 8px"
  plate-attraction:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.plate}"
    padding: "10px 18px 8px"
  plate-temporary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.black}"
    rounded: "{rounded.plate}"
    padding: "10px 18px 8px"
  km-post:
    backgroundColor: "{colors.sign-white}"
    textColor: "{colors.black}"
    typography: "{typography.km-figure}"
    rounded: "{rounded.tab}"
    width: "58px"
  marker:
    backgroundColor: "{colors.sign-white}"
    textColor: "{colors.green-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.marker}"
    padding: "5px 10px 3px"
  shield:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.tab}"
    height: "40px"
  nav-contact:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.sign-white}"
    rounded: "{rounded.tab}"
    padding: "7px 14px 5px"
---

# Design System: Rorisang Keoratile Molefe Portfolio

## Overview

**Creative North Star: "Route Signage"**

The page is a road at night. An asphalt ground runs edge to edge and the only light on it comes from signs: rounded sign plates with an inset retroreflective rim, set in a highway-gothic face (Overpass) and read at speed. A white dashed lane line runs down the left of the page with kilometre posts at each section, and a fixed odometer reads out the visitor's position (KM 0 to 5) as they scroll. Content is placed on signs by meaning, the way a road authority would: green direction boards for primary routes, yellow temporary signs for work in progress, brown attraction signs for achievements, and blue information signs for contact and education.

Density is low and the scale is high. Hierarchy comes from sign size and type weight (900 for headings, 800 for destinations, 600 for sign copy), never from ornament. Signs stack in blocks with hard gaps on a 12-column route grid. Motion is mechanical and sparing: the main board unfolds once on load, one lead sign per section flips up once as it enters view, and arrows nudge forward on hover. Under reduced motion everything is already settled.

The world was chosen to refuse the dark hero, intro paragraph and card-grid developer template. Signs are not cards: they have a face colour that carries meaning, a rim, posts or plates, and drawn pictograms.

**Key Characteristics:**
- Asphalt ground end to end with a faint fractal-noise grain; nothing else is light except signs.
- Four sign faces with fixed meanings: green, yellow, brown, blue.
- Inset rim on every sign: face-colour gap, then a white rim (black on yellow).
- Overpass at 600 to 900, tight display leading, letter-spacing 0 on headings.
- Tabular lining figures for every km, year and date.
- Drawn SVG arrows and pictograms; separators are short lane dashes, not glyphs.
- One lane line, km posts, and an odometer as the page's spine.

## Colors

A night-road palette: near-black asphalt and four saturated sign faces, each with its own pale "ink" for secondary text on that face.

### Primary
- **Direction Green** (`green`): the main direction board, project route signs, the skills gantry and the RKM shield. It is the default sign face and the colour of primary routes.
- **Deep Route Green** (`green-deep`): text colour on white markers and gantry labels sitting on green boards.
- **Pale Route Ink** (`green-ink`): secondary text on green faces (role sub-line, destination sub-labels, project kind and role lines, "used in" notes).

### Secondary
- **Information Blue** (`blue`): contact board, the Email me call to action, the Contact nav tab, the education board and the earlier-role board.
- **Pale Information Ink** (`blue-ink`): secondary text on blue faces (CTA status, organisation lines, course lists, contact values).

### Tertiary
- **Temporary Yellow** (`yellow`): work in progress only (the current ICEP internship board, In progress plates) and the chevron strip. Also the focus ring and text-selection colour.
- **Roadworks Ink** (`yellow-ink`): secondary text on yellow faces.
- **Attraction Brown** (`brown`): achievements and certifications (2nd Place sign and plate, certifications board).
- **Pale Attraction Ink** (`brown-ink`): secondary text on brown faces.

### Neutral
- **Asphalt** (`asphalt`): the page ground, `theme-color`, and scrollbar track.
- **Road Ink** (`road-ink`): body text that sits directly on asphalt (section intros, footer).
- **Sign White** (`sign-white`): rims, plates, km posts, markers, the odometer, the lane line and all primary text on dark faces.
- **Legend Black** (`black`): text on white and yellow faces and the rim of yellow signs.

### Named Rules
**The Signs Are the Only Light Rule.** The ground is always asphalt. Any light or saturated surface must be a sign, plate, post or marker; there are no tinted section backgrounds or light panels.

**The Sign Code Rule.** Face colour carries meaning and is never chosen for variety: green = direction and primary routes, yellow = temporary or work in progress, brown = attractions and achievements, blue = information and contact. A new surface picks its face by what the content is.

**The Matching Ink Rule.** Secondary text on a face uses that face's own ink (`green-ink`, `yellow-ink`, `brown-ink`, `blue-ink`), never a grey and never reduced opacity.

## Typography

**Display Font:** Overpass (with Segoe UI, system-ui, sans-serif)
**Body Font:** Overpass (same family)

**Character:** One self-hosted highway-gothic family at 400, 600, 800 and 900. Weight does the work that a second typeface would do elsewhere: 900 for anything you read from a distance, 600 for anything you read up close.

### Hierarchy
- **Display** (900, clamp 2.5rem to 5.25rem, line-height 0.95): the name on the main direction board, max 12ch, balanced wrap.
- **Headline** (900, clamp 2.2rem to 3.9rem, line-height 1): section names beside their km post.
- **Title** (900, clamp 1.45rem to 2.2rem, line-height 1.02 to 1.08): project, role and qualification names on signs; gantry lane heads at 1.28rem.
- **Destination** (800, clamp 1.35rem to 2.25rem, line-height 1.1): arrowed destination rows on the main board and contact rows (900 there), with distances in a right-aligned tabular column.
- **Sign copy** (600, about 1.08rem, line-height 1.45): sentences on sign faces, max 52 to 75ch.
- **Body** (400, 1.0625rem, line-height 1.55): base text; section intros on asphalt at 1.1rem in Road Ink, max 62ch.
- **Label** (800, 0.84 to 0.92rem): tech markers, role lines, year tabs. Uppercase with 0.06 to 0.1em tracking only on sign furniture: the KM word on posts, the odometer place name, and the gantry row label.

### Named Rules
**The Scale Is Reading Order Rule.** Size follows the order a driver would read: name, destinations, section, sign title, sign copy. Nothing smaller outranks anything larger.

**The Zero Tracking Rule.** Display, headline and title text sit at letter-spacing 0. Tracking is only added to small uppercase sign furniture.

**The One Column of Figures Rule.** Every km, distance, year and date uses tabular lining numerals (`font-variant-numeric: tabular-nums lining-nums`) and is kept whole with `white-space: nowrap`.

## Layout

A single frame up to 1360px wide, centred, with an asymmetric inline padding: a wide left gutter (`gutter`) that holds the lane line and km posts, and clamp(20px, 4vw, 56px) on the right. The lane line sits at `lane-x` inside the frame; km posts centre on it at desktop widths, and the fixed odometer rides the same line at the bottom of the viewport.

The hero is a two-column grid: the main direction board (flexible) and a stack of three side signs (260 to 340px). Projects use a 12-column route grid with spans of 7/5, 6/6 and 3/3/3/3; each route sign stacks a board above a status plate. Experience is a date rail (120 to 176px) beside its board. Skills is one full-width gantry board split into six dashed lanes. Sections are separated by large vertical gaps (`section`), so each reads as the next sign down the road.

Responsive behaviour:
- **1180px:** route spans collapse to full width (quarters go to halves); gantry drops to three lanes.
- **920px:** hero becomes one column with side signs in a two-up grid; posts under the main board are hidden; education stacks.
- **720px:** gutter shrinks to 38px and sign radius and rim thin (13px / 3px / 6px gap). Km posts leave the lane and sit inline beside the section heading. The hero reorders so Email me comes directly after the main board. The nav wraps to two rows. Gantry goes two-up.
- **460px:** gantry lanes stack with dashed top rules; contact values drop under their labels.

## Elevation & Depth

Depth is lighting, not layering. Signs sit on asphalt with one shared ambient shadow (`--shadow`), and the rim is drawn as stacked inset box-shadows so it reads as reflective edging on the face rather than a border. There is no tonal surface stack. The only motion through depth is the rotateX flip of a sign swinging down onto its post.

### Shadow Vocabulary
- **Sign cast** (`box-shadow: 0 24px 48px -26px rgba(0,0,0,.75), 0 4px 10px -6px rgba(0,0,0,.5)`): under every board, plate and the odometer. Km posts and markers carry no cast.
- **Retroreflective rim** (`box-shadow: inset 0 0 0 var(--rim-gap) var(--face), inset 0 0 0 calc(var(--rim-gap) + var(--rim)) var(--rim-c)`): every board; plates, posts, the shield and the nav tab use a thinner 2-3px gap and 2px rim.

### Named Rules
**The Inset Rim Rule.** Every sign face carries its rim inside its own edge: a gap of face colour, then a white rim (black on yellow). Rims are never outer borders and never omitted.

## Shapes

Signs are rounded rectangles with generous, consistent corners: 16px for standard boards, 20px for the gantry, 22px for the main board, 9px for plates, 8px for km posts, tabs and the shield, 6px for markers and year tabs. Round forms are kept for road furniture only: the end-of-route disc in the footer, stop dots on the process flow and level dots. Lines are road lines: a 6px white dashed lane, 3px dashed lane dividers on the gantry and flow, 4px solid white rules under destination headers and date rails. Posts under the main board and gantry are 14px grey gradient columns. Arrows are a single drawn SVG arrow rotated to 0, -45, -90 or 90 degrees; never a type glyph.

## Components

### Signs (boards)
Large, flat, saturated and rimmed; the primary container for all content.
- **Corner Style:** 16px (22px main board, 20px gantry; 13px at 720px and below).
- **Background:** one of the four sign faces by meaning (see The Sign Code Rule).
- **Shadow Strategy:** sign cast plus inset rim.
- **Internal Padding:** `sign-pad` (clamp 22px to 44px).
- **Linked signs:** lift 3px on hover with a slow diagonal sheen that sweeps across the face (0.8s), and the arrow nudges forward 6-7px.

### Plates
Small supplementary plates hung under a sign, as on a real route sign.
- **Style:** white, yellow or brown face, 9px corner, 3px face gap and 2px rim (black on white/yellow, white on brown), weight 700 at 0.95rem, optional small pictogram.
- **Use:** status under every project (In progress, 2nd Place, team or context), the hero summary, languages and references.

### Km posts and odometer
- **Km post:** a 58px white post with a black inset rim, a small tracked "KM" over a 900-weight tabular figure. Sits on the lane at desktop, inline beside the heading at 720px and below.
- **Odometer:** fixed to the lane at the bottom of the viewport, white with black rim and the sign cast; reads KM to one decimal and the current section name.

### Markers (chips)
- **Style:** white tabs with Deep Route Green text, 6px corner, weight 800 at 0.84rem. Used for tech stacks and the gantry row label. No hover state; they are not interactive.

### Buttons and calls to action
There are no generic buttons; actions are signs.
- **Primary:** the blue Email me information sign, 2rem 900 legend with a forward arrow, status line in Pale Information Ink.
- **Nav tab:** the Contact link in the header is a small blue tab with a white inset rim; hover brightens the blue face.
- **Focus:** a 3px Temporary Yellow outline offset 4px with 6px corners (Sign White on yellow faces).

### Navigation
- **Style:** RKM shield (green, white inset rim, 900, 0.1em tracking) on the left; section links at 800 weight to the right with a 3px underline bar that appears on hover; Contact as the blue tab.
- **Mobile:** links shrink to 0.86rem and wrap to two rows under the shield; nothing is hidden behind a menu.

### Route signs (signature)
A project is a board with a title and boxed year tab, a kind line, a why sentence, a list of stops (short white dash bullets), optional process flow (dashed rail with ringed stops), tech markers, and a status plate below. Destination rows on the main board pair a rotated arrow, a destination with a small sub-label, and a right-aligned tabular km distance.

### Roadworks chevrons
A 20px black and yellow 135-degree striped strip with a black edge, used only on the work-in-progress board.

## Do's and Don'ts

### Do:
- **Do** place every piece of content on a sign, plate, post or marker over the asphalt ground.
- **Do** choose the sign face by meaning: green direction, yellow work in progress, brown achievement, blue information or contact.
- **Do** give every sign its inset rim and the shared sign cast.
- **Do** set km, years, dates and distances in tabular lining figures and keep them unbroken.
- **Do** draw arrows, pictograms and separators as SVG or CSS shapes, and rotate the one arrow for direction.
- **Do** keep motion to one flip-up per section's lead sign, the main-board unfold and arrow nudges, all settled under reduced motion.
- **Do** keep the Email me sign directly after the main board on narrow screens.

### Don't:
- **Don't** introduce light page backgrounds, tinted section bands or translucent glass panels.
- **Don't** use a sign colour decoratively or for a meaning outside its code (for example, yellow for an achievement).
- **Don't** draw rims as outer borders or drop them on any sign face.
- **Don't** add a second typeface or set headings with positive tracking.
- **Don't** use font glyphs (middots, arrows, emoji) where the system draws a shape.
- **Don't** animate more than one sign per section or repeat the flip on re-entry.


## Extension: tech logos and portrait (2026-12-07)

- **Logos are pictograms.** Tech logos come from Simple Icons (CC0), are inlined as `<symbol id="i-*">`, and always render in `currentColor`: white on sign faces, green-deep on white marker tabs. Never use brand colours, because that breaks the sign colour code. Logo size is 1.1em in skill lanes, 1.05em in markers and .82em in the Languages row. A tool with no official logo stays text-only, with an empty 1.1em gap so lane text stays aligned. Never borrow a related brand's mark.
- **Portrait panel.** A 4:5 frame (`.portrait`) on the main direction board, to the right of the name from 461px up and above the name below that. It has the board's own inset rim (5px face, 3px sign-white) and a green-deep ground carrying the RKM monogram until `assets/profile.jpg` exists. The `<img>` removes itself on error, so no broken-image icon ever shows.
