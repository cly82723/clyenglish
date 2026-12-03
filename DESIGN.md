---
name: CLY English
description: English practice for Hong Kong secondary students, from S.1 vocab to HKDSE Paper 2, set as pages in the student's own exercise book on a sunny picnic day.
colors:
  cover: "#d6ecf7"
  cover-ink: "#1d2a3a"
  leaf: "#1f7a45"
  leaf-deep: "#17603a"
  fox: "#f2711c"
  ink: "#1d2a3a"
  ink-soft: "#4a5a6a"
  sky: "#1a64c4"
  paper: "#ffffff"
  chest: "#e8f5ec"
  rule: "#e2ebe5"
  rule-strong: "#cfdcd4"
  rule-dash: "#d6e2da"
  edge: "#bfcfc5"
  ring: "#7d8f86"
  margin-rule: "#f39a5e"
  highlight: "#ffc98f"
  do: "#1e7b3c"
  avoid: "#c0362c"
  crei-claim-tint: "#dce8f7"
  crei-reason-tint: "#dcefe2"
  crei-evidence: "#b4500f"
  crei-evidence-tint: "#ffe4c8"
  crei-impact: "#6b4596"
  crei-impact-tint: "#ece4f4"
  quote-paper: "#fff1e3"
  rewrite-paper: "#f6faff"
typography:
  brand:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  display-home:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 3vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  section-display:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.5rem + 2.6vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 1.8vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  ui:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  hairline: "4px"
  sm: "6px"
  square: "8px"
  tab: "10px 10px 0 0"
  md: "12px"
  lg: "14px"
  pill: "999px"
spacing:
  column-top: "40px"
  section: "64px"
  touch: "44px"
  sheet-max: "1160px"
  hub-max: "1040px"
  index-column: "230px"
  measure: "68ch"
  gutter: "clamp(16px, 4vw, 56px)"
components:
  tab:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.tab}"
    padding: "16px 22px 15px"
  tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tab}"
    padding: "20px 22px 15px"
  form-strip-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 16px"
  form-strip-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  index-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
  index-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
  contents-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "6px 14px"
  label-panel:
    backgroundColor: "{colors.chest}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "9px 18px"
    width: "560px"
  level-mark:
    textColor: "{colors.sky}"
    rounded: "{rounded.pill}"
    height: "2.4em"
  level-mark-selected:
    backgroundColor: "{colors.fox}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  form-mark:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    height: "2.4em"
  ladder:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
  ladder-head:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "14px 20px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "{spacing.touch}"
    padding: "7px 14px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-quiet-hover:
    backgroundColor: "{colors.chest}"
  versions-box:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px 20px 18px"
  task-box:
    backgroundColor: "{colors.chest}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
  sample-quote:
    backgroundColor: "{colors.quote-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
  script:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "22px 24px"
  script-rewrite:
    backgroundColor: "{colors.rewrite-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "22px 24px"
  tip-bubble:
    backgroundColor: "{colors.chest}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "16px 20px 18px"
---

# Design System: CLY English

## Overview

**Creative North Star: "The Student's Own Exercise Book"**

Every page is a sheet in a Hong Kong exercise book. The cover is a bright picture of a sunny day out, under a soft white veil, with leaf-green tabs hanging from it: one tab per form (S.1 · S.2 · S.3 for the junior track, S.4 · S.5 & S.6 for the senior track). White writing paper sits on that cover. A thin margin line separates the contents from the page. A label panel (Subject / Words / Aim) titles each guide like the label on a real exercise book. Nothing looks like a tutoring site: there is no hero band, no call-to-action strip and no card grid. Structure comes from the book itself: cover, tabs, margin line, label panel, ruled lines and a teacher's marks.

Reading comes first. Body type is set for students who read English as a second language: Atkinson Hyperlegible at 17px with a 1.65 line height, a 68ch measure, a 14px floor for anything meant to be read, and WCAG AA contrast everywhere, including navy on the picture cover. Bricolage Grotesque carries the voice: headings, labels, tabs and level marks. Colour comes from a picnic day: sky blue, leaf green and mint, with the logo's fox orange as the one warm accent, on deep navy ink. State is never shown by colour alone; it is shown with a mark (tick, cross, circle, strike-through, a letter, or the highlighter).

The level is the one axis that matters. Comparisons climb Level 3 → Level 5 → Level 5**; the circled level mark, the level ladder and the three-level "versions" box carry that climb through every page. Real candidates' scripts and CLY's own rewrites are always told apart at a glance.

**Key Characteristics:**
- A bright picture cover framing a white paper sheet; the sheet lifts off the cover with one soft shadow.
- Form tabs hang from the cover; the open tab carries a fox-orange top edge.
- A thin margin line (1px rule) between the contents and the page.
- Circled level marks, the level ladder and the versions box carry Level 3 → 5 → 5** everywhere.
- Marks show state: tick = do, cross = avoid, strike-through = the weaker version, a letter for each CREI move.
- One highlighter swipe in view per section, on the line that moves your level.
- Real exam scripts and CLY's rewrites never look alike.

## Colors

Picnic day: sky blue, leaf green and mint on white paper, deep navy ink, the logo's fox orange as the one warm accent, green and red reserved for marking, and four soft tints reserved for the CREI moves. Every colour that carries text or a mark passes WCAG AA where it is used.

### Primary
- **Leaf Green** (leaf): The form tabs hanging from the cover, with white labels (5.3:1); the scrollbar and the browser theme colour. Hover deepens to **Deep Leaf** (leaf-deep).
- **Sky Ink** (sky): Links on paper, field labels, table header text, step names in the contents, the "Claim" mark, corrections on proofreading lines, and level marks at rest. It reaches 5.1:1 even on mint.
- **Fox Orange** (fox): The selected level mark (navy number, 4.95:1), the ladder's climb line, and the 4px top edge of the open cover tab.

### Secondary
- **Exercise-Book Margin Line** (margin-rule): No longer drawn: the margin is a 1px rule in the ruling colour at desktop and under the contents on phones.
- **Orange Highlighter** (highlight): Highlighter swipes, text selection, the "From a real script" tag and the "CLY's rewrite" tag.
- **Pale Sky** (cover): The cover behind its picture, shown while the picture loads.

### Neutral
- **Deep Navy** (ink): All text on paper; the 1px rules above lists, tables and question sets; the outline of real exam scripts; the current contents item; the ladder head bar; the "Real exam script" tag; the main button.
- **Slate** (ink-soft): Secondary text, struck-through weaker versions, the small grey page title on tabbed pages, unreached ladder levels.
- **Writing Paper** (paper): The sheet itself, value cells of the label panel, tab labels.
- **Mint** (chest): The S.5/S.6 strip, label-panel field column, task boxes, table headers, tip bubble, para notes, analysis "next step" boxes, hover fill.
- **Cover Navy** (cover-ink): All text on the cover, over the picture.

The cool greys are a ladder from faintest to firmest; each has one job:
- **Faint Ruling** (rule): Row dividers and the ladder axis line.
- **Panel Ruling** (rule-strong): Row lines inside the label panel, and the outlines of contents chips, directory links and strip links.
- **Dashed Ruling** (rule-dash): Under phrase-bank and word-list items, and above CLY's note in a versions box.
- **Pencil Edge** (edge): The 1px outline of boxes (label panel, ladders, task boxes, tables, versions box, cards), answer choices, matrix cells and picker chips.
- **Resting Ring** (ring): The ring of an unreached level mark (about 3.4:1 on paper).

### Marking colours
- **Tick Green** (do): Tick marks, completed checkboxes, correct drill labels, and the "Reason" mark.
- **Correction Red** (avoid): Cross marks, strike-throughs on weaker versions, and the wavy underline under errors in real scripts.

### CREI colours
A marking set for the four moves of a body paragraph, used nowhere else. Each move is a soft tint behind the sentence plus a solid letter badge with a white letter:
- **Claim:** Pale Sky Tint (crei-claim-tint) with a Sky Ink badge.
- **Reason:** Pale Leaf Tint (crei-reason-tint) with a Tick Green badge.
- **Evidence / Example:** Apricot Tint (crei-evidence-tint) with a Burnt Orange badge (crei-evidence).
- **Impact:** Lilac Tint (crei-impact-tint) with a Plum badge (crei-impact).

### Source papers
- **Quote Paper** (quote-paper): The warm background of a line quoted from a sample answer.
- **Rewrite Paper** (rewrite-paper): The faint blue background of CLY's rewrites, inside a dashed sky outline.

### Named Rules
**The One Warm Accent Rule.** Fox orange is the only warm accent on the page besides the highlighter, the margin line and the CREI Evidence mark. It marks the level the student has chosen and the open tab; it is never a fill for panels, buttons or tabs.

**The CREI Only Rule.** The four CREI colours mean Claim, Reason, Evidence and Impact and nothing else. A CREI tint never appears without its letter badge.

**The Named Greys Rule.** Every cool line on paper uses one of the five grey tokens. A new hard-coded grey is either one of them or a new token with its own job.

**The AA on Cover Rule.** Navy on the picture cover must pass 4.5:1 on every pixel. Each cover picture is lifted so its darkest point keeps that, measured after compression.

## Typography

**Display Font:** Bricolage Grotesque (with Segoe UI, system-ui)
**Body Font:** Atkinson Hyperlegible (with Segoe UI, system-ui)

**Character:** Bricolage gives the book a confident, slightly hand-made voice in headings and marks. Atkinson Hyperlegible was chosen for ESL legibility because its letterforms are hard to confuse; its slashed zero is intentional.

### Hierarchy
- **Brand** (800, 1.9rem, 1): "CLY English" on the cover (1.35rem below 760px).
- **Display, home** (700, clamp 2.2rem to 3.6rem, 1.1, -0.04em): "CLY English" at the top of the home page, with its line of explanation under it as a separate paragraph.
- **Section display** (700, clamp 2.2rem to 3.6rem, 1.1, -0.035em): The heading of the open section on a tabbed page ("Tenses", "CREI paragraphs"). On tabbed pages this, not the page title, is the biggest thing on the sheet.
- **Page title** (700, 1.6rem, slate): The page's h1 on tabbed pages ("S.4 Grammar", "Part B: the long task"), set small and grey above the section heading.
- **Headline** (700, clamp 1.9rem to 2.6rem, 1.1): "Pick your form" on the home page and other non-tabbed headings.
- **Title** (700, 1.25rem): Sub-headings in the column; 1.6rem for a topic's parts and the closing heading on home.
- **Lead** (400, 1.25rem, 1.55): A section's opening line, ladder example lines, the climbing sentence on home.
- **Body** (400, 1.0625rem, 1.65): All reading text, max 68ch. Paragraphs and list items use `text-wrap: pretty`; headings use `balance`.
- **UI** (600, 1rem, 1.3): Tabs, contents links, strip links, chips, buttons, pager.
- **Label** (700, 0.875rem): Field names. Always sentence case, with no extra tracking, including the label panel, table headers and summary keys; labels are sentence case everywhere (contents step names, matrix headings).

### Named Rules
**The Two Voices Rule.** Bricolage speaks (headings, labels, marks, navigation). Atkinson reads (paragraphs, list items, table cells, scripts).

**The 14px Floor Rule.** Nothing meant to be read is set below 0.875rem (14px). Sizes come from a short scale: 14, 16, 17, 20, 26, then the display sizes.

**The Tabular Levels Rule.** Level marks and tables use tabular numerals so "3", "5" and "5**" line up.

**The Spoken Level Rule.** "5**" is written "Level 5**" wherever a level is named, and read aloud as "Level 5 double star".

## Layout

The page is a sheet (max 1160px) centred on the picture cover. Guide and practice pages are a two-column grid: a 230px contents column behind the 1px margin rule, and the reading column (40px top padding, 68ch sections). Pages with sections show one section at a time, with a Previous / Next pager at its end. A page with no contents column (vocab, whose forms are the cover tabs) uses a single-column sheet narrowed to 1040px, and its cover narrows with it. The home page is a 1040px "hub" sheet: the fox and its tip, a "Continue where you left off" card, the directory, the climbing sentence, and a closing invitation.

The S.5 & S.6 pages add a mint strip across the top of the sheet: "S.5 Part A · Part B · Toolkit" and "S.6 Final reminders".

Responsive behaviour:
- **≤1100px:** The contents column narrows to 210px.
- **≤900px:** Multi-column blocks (marking areas, directory tracks) stack.
- **≤760px:** The sheet becomes one column without a shadow. Form tabs share the width, 48px tall. The S.5/S.6 strip becomes one row of four buttons with the form marks hidden. Contents become wrapping chips; long contents (Part B) collapse to a single "Step · Section" button that opens the list. On those pages the label panel shows on the first section only, and elsewhere it becomes one line ("Paper 2 · Part B · About 400 · …"). The home hub drops its shadow and puts the fox beside the name, with the tip bubble below.

Gutter: clamp(16px, 4vw, 56px). Touch targets are at least 44px.

## Elevation & Depth

Mostly flat paper. Depth exists only where the book is physically layered: the sheet lifts off the cover, and the logo disc and the fox sit on the cover like stickers. Everything on the paper is flat and separated by ink outlines, ruled lines, tint or mint.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 18px 40px rgb(16 38 59 / 0.18)`): The paper sheet and the home hub, above 760px only.
- **Sticker** (`box-shadow: 0 6px 18px rgb(16 38 59 / 0.25)`): The logo disc on the cover; the home fox uses a slightly larger version (0 8px 22px, 0.22).
- **Open tab edge** (`box-shadow: inset 0 4px 0 #f2711c`): The open cover tab's fox-orange top edge.

### Cover print
Each page's cover carries a picture like an illustrated exercise-book cover (steps, meadow, great tree, hillside, garden). It keeps its colours under a soft white veil, and any part darker than a relative luminance of 0.42 is lifted, so navy cover text keeps AA after compression. The picture is fixed to the window, so the sheet slides over it like a page over a desk. Prints live in `assets/img/cover/` at 2400px and 1200px.

### Named Rules
**The Flat Paper Rule (flat at rest).** Nothing on the paper casts a shadow while it is at rest. Separate things with a 1px pencil-edge outline, a 1px ink or grey rule, a tint or mint. Lines stay hairline: 2px is kept for focus rings and the picked answer only. Since 2026-11-16 a control may lift, tilt and cast the **Held** shadow (`0 6px 14px rgb(16 38 59 / 0.2)`) only while a finger or mouse is holding it, and it lands flat again. Two things stay raised by agreement: the student's own row in a league table, and the new-sticker note in the corner.

**The Still Text Rule.** Text that is being read never moves, tilts or leans. Motion belongs to controls, the cover, the home book, page turns and marks.

**The Print Stays on the Cover Rule.** Pictures belong to the cover. The paper, where students read, is always plain white.

## Shapes

Soft stationery shapes. Outlined boxes (label panel, versions box, task box, level cards) use a 1px pencil-edge outline with 12px corners; tables and diagrams have no outline and sit between 1px rules; ladders use 14px; real exam scripts keep a 1px navy outline. Numbered step circles use a 1.5px ink ring. Tabs are rounded on top only (10px) so they hang from the cover. Contents links use 6px. Anything that is a level is a full circle or pill: level marks, numbered skeleton steps (36px circles), the logo disc, chips and buttons. A form (S.1–S.6) is a plain bold label with no outline, so it never reads as a button or a level. CREI badges and highlighted collocations use 3–4px corners. CLY's rewrites alone use a dashed outline. Lines are part of the language: the 1px margin line, 1px ruling between rows, dashed rules under word lists.

## Components

### Cover tabs
One tab per form in the current track. Inactive tabs are leaf green with white labels and deepen on hover; the open tab is paper with ink text, stands 4px taller and carries a 4px fox-orange top edge. While the page first loads, tabs skip their colour transition, so a tab the script opens never fades in. On phones the tabs share the width.

### S.5 / S.6 strip
A mint band across the top of the sheet on S.5 and S.6 pages: a square form mark, then pill links, the current one reversed to ink. On phones it is one row of four buttons.

### Contents (index)
A sky-ink heading over Bricolage links, grouped under sentence-case step names on long pages (Part B: Step 1 · Choose & plan … Step 5 · Put it together). Hover fills mint; the current item is reversed. Opening a section turns it in from the side the reader moved towards (0.24s, 16px); from the keyboard it changes at once; with reduced motion it fades. On phones, long contents collapse to one bordered button naming the step and section, with a chevron that turns when the list opens.

### Label panel (signature)
Each guide's title block: a two-column grid with a 1px pencil-edge outline and 12px corners, sky-ink field names on mint and bold values on paper. Max width 560px. On phones it becomes one quiet line.

### Level mark and level ladder (signature)
A circled level number like a teacher's grade: 2px ring, Bricolage 800, tabular numerals, sky ink at rest; the selected one fills fox orange with a navy number. The ladder rewrites one line, or one whole script, at each level: an ink head bar, then an axis of circled marks on a faint line.
- Choosing a level by click or tap traces a fox-orange line up the axis (0.5s), lights each level it passes in turn, and brings the panel in (a 0.26s rise for lines; a 0.2s fade for whole scripts, which keep their own heights).
- Arrow keys, Home and End change the level at once. With reduced motion the line and rings appear instantly.
- A ladder of whole scripts ends each script with "Next: Level N"; its CLY 5** mark has a dashed ring.
- Links to a level (part-b.html#sample-story-5) open it directly.

### Versions box
Every section ends with one: a 1px pencil-edge box titled in sky ink, three lines (Level 3 struck through, Level 5, Level 5**) each led by a level mark, then one line of CLY's advice under a dashed rule.

### Pickers (chips)
A row of 44px pill chips choosing one panel at a time (task, topic, text type). The selected chip reverses to ink. A tap fades the new panel up (0.22s); a key press or a link changes it at once.

### CREI marks
A sentence in its CREI tint, led by a square letter badge (C, R, E, I). Used in the CREI key, colour-coded paragraphs, plans and the drill's rebuilt paragraph, which appears move by move, Claim to Impact, 0.12s apart.

### Scripts and rewrites
- **Real exam script:** a 1px ink outline on paper, opened by a dark "Real exam script · HKEAA exemplar" tag. Candidates' mistakes are kept; errors that block meaning take a red wavy underline.
- **CLY's rewrite:** a dashed sky outline on rewrite paper, opened by a highlighter "CLY's rewrite · not an exam script" tag.
- **Analysis:** a ruled list (Content / Organisation / Language) under a 2px ink rule, then a mint "To reach Level N" box.
- **Quoted lines:** quote paper with a level mark, and the source in small slate type.

### Motion that answers the student (since 2026-12-03)
- **Fox path:** grammar quizzes, tense clozes, conditional matching and sentence rewrites carry a slim path at the foot of the screen; the fox takes one step per answer towards a flag. Never on proofreading, never on the timed challenge.
- **Swipe flashcards:** once flipped, a card follows the finger; right is "Got it", left is "Again". The buttons stay.
- **Ring timer:** the cloze paper's 15 minutes show as a ring that empties, red in the last minute. The proofreading paper keeps its own clock.
- **Streak fox:** beside "This week's challenge", asleep until a streak is alive.
- With reduced motion, nothing glides or hops; positions simply update.

### Home: fox, continue, directory
- **Fox and tip:** the logo fox (tap to hop, 0.38s; it tilts slightly under a mouse) speaks a tip in a mint bubble: the tip, the wrong line with a cross and the right line with a tick (the changed words underlined in red and green), and "Practise this" plus an "Another tip" button.
- **Continue:** a 1px pencil-edge card naming the last page ("Part B › Story").
- **Directory (picture cards since 2026-12-03):** Junior then Senior, each heading followed by 108px notecards: 16px corners, pencil-ink border, mint ground, the name and one short line on the left, the fox on the right (`images/cards/`, decoration only). Paper 1 to 4 and Grammar show the fox in a familiar meme pose, redrawn (never an original frame or character); Vocab and the weekly challenges keep the share-card fox. A paper still to come (Paper 1) is the same card, dashed and flat, and not a link. One column on narrow screens, two where a card has 220px; an odd card out takes the whole row. The name is real text, never part of the picture.
- **Skill cards (Paper 2 and Paper 3):** every skill has its own card of the same kind (`.pic-card`, 116px) that opens its page directly, each with the fox doing that skill, grouped under plain headings. A finished lesson shows its Done tick on the card; each group reads its own `data-done-key`. Part A and Part B keep a small link to their hub pages under their cards.
- **Home order (since 2026-12-03):** title with the notebook, and straight under the name "Continue where you left off" (returning students) and "This week's challenge" (the forms this device has opened, or both, with the streak if one is alive), then today's word, the fox's tip, badges and the directory. The badge sheet starts short: badges earned, the next three to aim for, and "See all". No large weekly challenge block; from 1024px the sheets stretch to the page width and the directory runs three across. The writing drill and the sentence ladder live on Paper 2 (ladder above the cards, drill below).
- **Paper 4 card:** a two-frame yapping loop in the rough look of an old GIF, with a still picture under reduced motion.
- **Unit cards (S.3 Grammar):** one picture-free card for each unit with its topics listed inside (`.card-rows`, `.unit-card`), two columns from 761px.
- **Scroll clocks (Paper 4):** a timed list of cards with a dial (`.clock-run`, `p4-clock.js`). The advice for each part sits inside its card. The time follows the reader's scroll and the card at the middle of the screen is the current one, marked by an orange border and mint ground, never a size change. On iPad and PC the dial waits beside the cards at mid-height; on phones it stays at the top. Only the dial is pinned: words being read scroll normally. With reduced motion or no script it is a plain timed list.
- **Phone foot picture:** it fades into the paper above and below, with no hard edge.
- **Hub pages from 761px:** the sheet is one page of ruled paper with a margin line; skill cards are 176px, two across, and hub rows use larger titles. Lesson pages stay plain.
- **Climbing sentence:** one sentence stepped Level 2 → 5** by the student, the changed words drawn with the highlighter.

### Practice pages (Grammar, Vocab)
Built from the same parts. Choices are 1px pencil-edge options; the picked one gets a 2px ink outline. A new tick or cross draws itself like a pen stroke (clip-path, 0.3s); hint notes slide up 4px (0.22s). Proofreading lines are numbered like the exam paper. Matrices are tables of 10px-cornered cells that reverse to ink; on phones they become chip pickers.

### Buttons and press feedback
The main action is an ink pill; the rest are 1px outlined ink pills that fill mint on hover. Every pressable control scales to 0.97 on press (0.98 for wide rows; 160ms, cubic-bezier(0.23, 1, 0.32, 1)). Hover effects apply only under (hover: hover). With reduced motion, presses do not scale.

### Focus
A 3px ink outline with 3px offset and 4px corners; navy on the cover too.

### The book as an object (since 2026-11-16)
All of this lives in `assets/css/motion.css` and `assets/js/motion.js`, uses CSS 3D only (no library), and is switched off by the device's reduced-motion setting, which leaves the fades above.
- **Page turns:** moving between pages is a book page turning (0.34s, `--ease-turn: cubic-bezier(0.32, 0.72, 0, 1)`): the next page lies solid underneath and the old one swings away on its left edge to edge-on, darkening slightly; going back (Back, or an earlier page in the reading order) swings the earlier page back over the current one. The hinge is level with the middle of the screen. Never a cross-fade of two pages. Browsers without cross-page view transitions load the page at once. Opening a row turns its body in the same way (0.3s, 6°), from the right going on and from the left going back; closing is instant.
- **Held controls:** a pressed choice, chip, button, cell or directory link lifts 2px and tilts up to 7° towards the finger, with the Held shadow, then lands flat. Wide rows tilt 3°.
- **Cover tabs:** a tab that is not open swings 9° forward on its bottom hinge under a mouse, 14° when pressed.
- **Level ladder:** choosing a level by click or tap flips the new line down like a card (0.38s, hinged on its top edge). Whole scripts keep their fade, and keys still change the level at once.
- **Set marks:** a set finished for the first time is stamped: its square lands from 1.6× with a small turn (0.36s).
- **Home notebook:** see "Home: one exercise book" below. The home page has one press instead of Held controls: a pressed control goes in to 0.97, with no lift or tilt.

### Phones first (since 2026-11-16)
Every page is designed and checked at phone width (375px) first, then iPad (768px); the laptop layout follows. Nothing may run past the edge of a phone screen, cover the words a student is reading, or push content down to make room for decoration.

### Navigation (since 2026-11-20)
Every page carries the same three cover tabs: Home · Junior · Senior. Junior is S.3 grammar and vocab (plus its weekly challenge); Senior is Paper 2 writing (Part A, Part B, Toolkit, Text types, Past questions), Papers 1, 3 and 4 as plain "Coming soon" lines, S.4 grammar (with its weekly challenge), and Cut-offs and Final reminders. The strip of chips is gone: every page under a hub shows a breadcrumb (Senior › Part B › Step 1) that wraps on phones, 44px to tap. It is the only way up: lesson pages carry no back link and no label repeating the trail above the heading (since 2026-12-03). A heading longer than seven words is set smaller (`.title.long`). A three-line icon at the top left of every page pops up a list of every hub (it opens when a mouse points at it, on a tap otherwise, and closes on Escape or a tap elsewhere; hidden while a weekly challenge runs). Home is two doors, the weekly challenge with the badges, the fox's tip, the word of the day and the level-up sentence. While a weekly challenge is running, the breadcrumb steps aside. There are no filters anywhere on the site. One thing on one page: every skill, topic, text type and past-question year is its own page behind a hub of link rows (`a.row.step-link`), and each page ends on one Next row.

### Home: one exercise book (since 2026-12-03; replaces the scroll story of 2026-11-16)
One notebook, built from real 3D faces (`assets/css/story.css`, `assets/js/story.js`, no 3D library), stands beside the title and scrolls away with it. It moves only when it is tapped: the cover eases open on today's word (0.7s), and the next tap fades up another word. The button under the title does the same ("Open today's word", then "Next word"). Nothing follows the scroll or the pointer, and nothing drifts: the drifting stickers, the bag the notebook was packed into, the scroll hint and the separate word card are gone. From 761px the word is read on the notebook's page; on phones the notebook is too small, so its page is plain ruled paper and the word is written under the button. With reduced motion the notebook is simply shown open. From 1024px the fox sits beside its tip.

### The opening (since 2026-12-02)
On the home page only (`assets/js/intro.js`, clips in `images/intro/`): the fox runs across a field, leaps, curls into a ball, spins and unfolds as the logo, and the real logo file then flies down onto the notebook's cover. The fox itself does the transformation; no coin or second logo spins over it. It plays on a first visit only (about 4 seconds), with a Skip button; a tap or any key also skips. It never plays with reduced motion or data saving, on a link to part of the page, or on arriving from another page of the site, and if the video can't start the page simply appears. `?intro=full` or `?intro=short` replays it.

### Word of the day and the fox's tip (since 2026-11-16)
Two jobs that never overlap. The notebook holds vocabulary: one word or collocation a day, with a sentence that uses it and its topic, from a list of up to 31 for each month (`assets/js/data/words.js`); every student sees the same word on the same day. The fox gives a writing tip or a grammar tip, alternating by day, each with a weaker and a stronger line. The word appears once on the page, in the notebook (on phones, under its button), with a link to that topic's list.

### Guides as one list (since 2026-11-16; superseded on 2026-11-20 by one page per skill behind a hub, see Navigation)
Every guide and practice page (S.3 and S.4 grammar and the S.5 and S.6 guides; since 2026-11-17 for the first three) is a single column of rows that open in place (`details.row`, styles in `assets/css/guide.css`, behaviour in `site.js`): no side contents list. One row is open at a time; a first visit shows every row closed; the page remembers the row a student left open; a link to anything inside a row opens it. A closed row shows a ringed mark and its title, and on wider screens an example. Part B is five steps (Choose and plan, Content, Organisation, Language, Put it together); a lesson's parts are numbered blocks: 1 The example, 2 Try it, 3 Why this works, with the reasoning folded. Text types has six rows, each leading with a paragraph-by-paragraph plan and ending with final reminders. Past questions lists every Paper 2 question from 2026 back to 2013 (see below). The Toolkit is the language bank: skills, sentences by text type, and words by topic. Anything that used to be in Part B still opens from its old link.
- Part B's rows (since 2026-11-18): each row's heading is an h2 (kicker and title), with its weaker/stronger example beside it and hidden "Weaker:"/"Stronger:" cues for screen readers. Inside, every step is one three-part lesson (Step 1 holds two, each under its own heading, the second below a firm rule; no label sits above a heading). The lesson parts are small uppercase sky labels over a thin rule; the content heading under each is the larger line. Every "Why this works" fold is named for what it explains. Each row ends on a wide "Next: Step N" button. Once an open row's heading has scrolled away, a pill pinned to the top names the step and lesson part, and tapping it returns to the heading. Clearing a checklist can be undone ("Bring the ticks back"). The page ends on "Your one thing for next time", kept on the device and shown under the lead on the next visit.

### Past questions (since 2026-11-16)
`questions.html` has one row per year, newest first, with the year as the row mark. An open year lists Part A, then Part B: each question is a boxed number, its text type (a link where CLY has a guide for that type), its elective module up to 2023, and a summary in CLY's own words. The summaries are never the exam paper's wording, which belongs to the HKEAA; each year names and links the sources it was written from. The nine questions that have a CLY sample fold it under the question, and a link to such a question opens the fold. The old `samples.html` only forwards here, keeping the `#part` of old links. No filters and no second view by text type.

### Cut-offs (since 2026-11-16)
`cutoffs.html` lists estimated Paper 2 cut-offs, one row per year, newest first. A table of fourteen years by six levels is too wide for a phone, so it is turned on its side: the year is the row's mark and its heading carries the six level percentages, so the whole table reads without opening anything and nothing scrolls sideways. Opening a year shows the marks and that year's full mark. Percentages lead because the full mark changes each year. A fox-ringed note above the list says the figures are estimates, not official, and a folded note names and links every source. Approximate marks carry ≈; a year that follows a different source says so under its marks. The figures are entered by hand from a table the teacher has checked; never change one without asking.

### The weekly challenge (since 2026-11-16)
- **Turning the paper over:** while the league opens the challenge, the ruled back of the paper turns away, and the paper's face arrives in 0.26s. The league's clock starts on the league's side, so the turn fills the wait that was already there.
- **During the attempt:** held-control feedback only. Nothing else moves.
- **Handing in:** the paper is passed away (0.5s) while the league marks it; the result arrives like returned work, and the score is underlined twice with a pen stroke. A disqualified attempt gets the plain notice.
- **Stamp card:** replaces the streak line. One square per week that counted, eight to a row, each inked with a leaf-green tick. A missed week ends the streak but never removes a stamp. Under it, the streak badge the student holds now and how many more weeks in a row the next one needs.
- **Boards:** the top three places are a podium: each wears a gold, silver or bronze pill, and their rows rise as steps (third, second, first) when the table is scrolled to. The student's own row lifts into place and is marked in fox orange wherever it stands. Every other row is still text.
- **Gap (since 2026-11-17):** under each board, a fox-ringed note says how far the student is behind the place above ("2 marks behind 4th place"), never who is there. There is no class table (removed 2026-12-02).
- **Best so far (since 2026-12-02):** after handing in, one bold line compares this week's score with the student's best from earlier weeks. Only they see it.
- **Try the ones you missed (since 2026-12-02):** on a closed week's answers, one button reopens only the blanks or lines marked wrong, with no clock. It is marked in the browser with the league's own rules; nothing is saved or sent, and scores and points don't change.

### The league pages as they are scrolled (since 2026-11-16)
Light and quick, never a pinned journey: students come here every week to do one thing, and "Start the challenge" stays on the first phone screen. Each of these plays once, when it is scrolled to (`assets/js/motion.js` adds `.waits`, then `.arrives`); with reduced motion, or without the observers, everything is simply in place.
- **The rules** (welcome screen only): five numbered cards, dealt onto the page one after another. The wording is unchanged.
- **The stamp card** is the league's one 3D object: it lies tilted back like a card on a desk, lifts to face the reader, and its stamps press in in turn. Pressed, it tilts a little; so does a podium step. No motion-sensor tilt.
- **The countdown to closing** is a small flip clock (days, hours, minutes); a tile turns over when its number changes. A screen reader hears the plain words.
- **The result:** the marked sheet is turned face up (0.52s), then the mark counts up.
- **Still:** the timed paper, sign-in and a closed week's review.
- **A closed week's answers:** ticks and crosses are written in one after another (80ms apart, about 1.5s at most); a tap shows the rest at once.

### Badges (since 2026-11-16; this set on the new-badges branch)
Twenty-one round badges, listed in `assets/js/stickers.js`. CLY's own fox character, drawn by CLY, is the art: each drawing is a 512px PNG in `images/stickers/`, named for its badge, with clear space round the circle so the ears can break out of it. A badge whose drawing is not finished shows a simple code-drawn stand-in fox. They live on the home page under the directory; a badge still to earn is a dashed circle. Picking one up tilts it up to 16° and shows a highlight where the pointer is. A new badge is announced by a small note in the bottom corner, never while the league clock is running.
- **Streak badges (4):** held, not kept. One at a time: "Flawless streak" from the first week, then 5, 10 and 15 weeks in a row. It goes when a week is missed.
- **League badges (6):** first challenge, comeback, personal best, climber, full marks, top five. Worked out from the league's history, so they return on a new device.
- **Practice badges (5):** first set, ten sets, whole exercise, second try, checklist done.
- **Reading and visiting badges (6):** step by step, final lap, to the top, tip collector, five days, three in a row.
Practice, reading and visiting badges are kept on the device only.

## Do's and Don'ts

### Do:
- **Do** compare levels as Level 3 → Level 5 → Level 5**, with circled level marks.
- **Do** keep fox orange for the chosen level, the climb line and the open tab edge.
- **Do** end every section with a versions box and one line of CLY's advice.
- **Do** show state with a mark: tick, cross, strike-through, a CREI letter, or a level mark.
- **Do** label every script: "Real exam script · HKEAA exemplar" or "CLY's rewrite · not an exam script".
- **Do** keep reading text in Atkinson Hyperlegible at 68ch and at least 14px.
- **Do** make every tap target at least 44px.
- **Do** change state at once for keyboard input, and give taps a short motion (0.2–0.5s, cubic-bezier(0.16, 1, 0.3, 1)) with a reduced-motion fade.
- **Do** keep navy-on-cover at AA on every pixel of a cover picture.

### Don't:
- **Don't** build hero + CTA + card-grid sections; use the label panel, ruled rows and the ladder. The home page's large title and notebook are the one exception, and they still have no call-to-action strip.
- **Don't** add a tab, a strip link or a deeper layer of navigation without CLY's say-so. Getting around is three layers at most: form, page, section.
- **Don't** put shadows on anything at rest on the paper; only the sheet, the hub and the cover stickers lift, and a control lifts only while it is held.
- **Don't** move, tilt or lean text that is being read.
- **Don't** add motion to a timed challenge beyond held-control feedback, or anything that delays the paper.
- **Don't** use another artist's characters for badges; they are CLY's own fox character.
- **Don't** use a CREI colour for anything but its move, or without its letter.
- **Don't** let CLY's writing look like a real candidate's script.
- **Don't** show more than one highlighter swipe in view per section.
- **Don't** signal right or wrong by colour alone.
- **Don't** use a circled level mark for anything that is not a level, or a square form mark for a level.
- **Don't** put white or light text on the cover picture.
