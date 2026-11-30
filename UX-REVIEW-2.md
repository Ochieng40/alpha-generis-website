# Alpha Generis website: design director review, round 2

**Reviewed:** all 10 pages in /home/claude/v5.
- The live site at http://127.0.0.1:5500 was checked in the browser pane, with real photos and fonts, at 1024px, 375px, light and dark.
- Playwright full-page renders were taken at 1440px and 390px for layout, with no photos or fonts.
- site.css (803 lines) and site.js were read directly.
- Benchmarks were re-checked on the web on 30 Nov 2026.

**Since round 1:** most fixes from /home/claude/ux_review.md are in place: one gutter system, two-tone focus, 3:1 field borders, light inner heroes, footer credits, a mobile menu, srcset, and the "Who we work with" block. They are not repeated here.

---

## 1. Score: 6.8 / 10 (the owner's 7 is fair, slightly generous)

| Area | Score | One line |
|---|---|---|
| First impression | 7.5 | "Is it *working?*" in 156px Fraunces is a genuinely confident opener. The abstract mark beside it is the only visual, so the first screen has no people, no place and no proof. |
| Visual craft / typography | 6 | Good pairing, executed loosely: 13 distinct px font sizes, 4 Fraunces weights in headings, 9 border radii, ~30 hard-coded hex colours, and nine stacked CSS "versions" (v4 to v9) that override each other. |
| Imagery | 4 | Every photo is Unsplash stock. The flagship Huduma case opens on a stranger captioned "Illustrative photo. Not a study participant." The KSB hero shows a Microsoft-branded keyboard. All five people are initials. |
| Storytelling & content | 7 | Honest, specific copy and a real narrative idea (question, evidence, decision). The pacing is poor, though: 11 home sections, and the Huduma project is retold about 6 times on one page. |
| Interaction & motion | 6.5 | Lots of motion: a marquee ticker, a rotating question, the scrolly, hover lifts on every card, image zoom and an interactive mark. None of it is choreographed, and the two auto-moving elements have no pause control. |
| Information architecture | 7.5 | The nav is clear and the case-study template is solid. On home, "Who we work with" and the finder are two steps of one task, and the toolkit and scrolly say the same thing. |
| Credibility / proof | 5 | Three projects, no client quotes, no years or durations, no outputs shown, no faces, form not connected, LinkedIn not a link. |
| Mobile | 6.5 | The menu is good now. But home is 13,000px tall, the logo lockup wraps to 3 lines, team cards on about.html squeeze names to 3 lines, and the 5-person grid leaves an orphan. |
| Accessibility | 7.5 | Strong foundations. However, the rotating hero question and the ticker auto-move with only hover-pause, which falls short of WCAG 2.2.2. |
| Performance | 8.5 | About 190 KB on first load, text LCP, no framework. The remaining costs: 9 Google font files and key content injected by JS from data.js. |

---

## 2. Why not 10: the 12 biggest gaps, ranked by impact

### 1. The photography says "we have no work of our own" (Imagery, Credibility)
- **Benchmark.**
  - Apple's environment page pairs its stats with images that have descriptive alt text: the image *is* the evidence (https://www.apple.com/environment/).
  - Apple's typography guidance warns that inconsistency makes an interface feel "poorly designed" (https://developer.apple.com/design/human-interface-guidelines/typography). The same applies to image sourcing.
  - Every Apple homepage tile uses its own product photography (https://www.apple.com/).
- **Now.**
  - huduma-baseline.html opens full-bleed on a stock portrait with the line "Illustrative photo. Not a study participant." For an accessibility firm, the hero of its best case study disclaims itself.
  - ksb-history.html hero is a stock braille display with a legible "Microsoft" logo.
  - The kiosk case and three service/approach figures are green hatched placeholders when photos fail, and generic stock when they load.
  - The home bento's lead tile is a Nairobi skyline stock shot under "We go where services meet people."
- **Fix (code, now).**
  - Remove every stock photo where a reader could mistake it for the client's context: the Huduma hero, the KSB hero and the home bento photo tiles.
  - Replace them with *owned graphic evidence*:
    - Huduma: an SVG map of the 9 centres as numbered dots, if the client allows naming them. Otherwise, a typographic hero that sets the four domains as a large bar of tags, with "Digital inclusion" in chartreuse.
    - KSB: a "70" set at 40vw in Fraunces 300 italic, with a hairline timeline of decades beneath.
    - Kiosk: the three-stage Prototype, Pilot, Phased rollout diagram drawn large.
  - CSS: `.chero2--type{min-height:min(64svh,560px);background:var(--deep)}`, with the H1 in the lower-left and the graphic right-aligned. A typographic hero beats a borrowed face.
- **Fix (owner).** A one-day Nairobi shoot (brief in round 1, section 6): team headshots, methods close-ups, and with consent a Huduma Centre exterior and the KSB archive.

### 2. One project, told six times: the home page pads a thin portfolio (Storytelling, Credibility)
- **Benchmark.**
  - Itad shows proof as three firm-level counters ("895+ projects, 283+ clients, 144+ countries") and then four distinct featured projects (https://www.itad.com/).
  - Laterite shows three different "Highlights from our work" cards (https://www.laterite.com/).
- **Now (index.html).** Huduma appears in six places:
  - the rotating hero question links there
  - 4 of 7 bento tiles (photo, 225, "Digital inclusion", "Getting there")
  - the toolkit card metadata ("Method · Huduma baseline: 225 users", repeated on 4 cards)
  - the entire 3,192px scrolly
  - a case card

  A commissioner notices the repetition and concludes the firm has one project.
- **Fix.**
  - Huduma gets **one** deep moment on home: the scrolly.
  - The bento shrinks to 3 tiles, one per project, each with one finding: Huduma "Digital inclusion was the weakest area assessed", KSB "70 years, every milestone checked against minutes, records and photographs", Kiosk "Start small, then earn the rollout."
  - Delete the "Method · Huduma baseline: N" lines from the toolkit cards.
  - Remove the separate case-study grid on home. The three bento tiles *are* the case studies, so add "Read the case study" to each.

### 3. Eleven sections and no pacing (Storytelling, IA, Mobile)
- **Benchmark.**
  - about.google runs 7 modules, each ending in one short action ("Learn more", "Explore", "Dive in") (https://about.google/).
  - Apple's homepage is 9 tiles, each with a 1 to 5 word headline and a 4 to 14 word subhead (https://www.apple.com/).
- **Now.**
  - Order: hero, ticker, findings, who, finder, toolkit, story, case studies, people, CTA, footer.
  - Height: 9,838px at 1440 and 13,036px at 375.
  - Three consecutive "choose/browse" blocks (who, finder, toolkit) sit before any story.
- **Fix.** Seven sections (see section 4):
  - Delete the ticker. Its content duplicates the toolkit.
  - Move the toolkit to approach.html.
  - Merge `#who` into `#finder` as its step 0: three audience chips above Q1.
  - Cut `.step{min-height}` to `55svh` and drop step 1 ("A mixed-methods design"), which repeats step 2.
  - Target: about 6,000px desktop and about 8,500px mobile.

### 4. Motion is everywhere, so nothing feels special (Interaction & motion, Accessibility)
- **Benchmark.** Apple HIG: "Don't add motion for the sake of adding motion. Gratuitous or excessive animation can distract people", and "Aim for brevity and precision" (https://developer.apple.com/design/human-interface-guidelines/motion). WCAG 2.2.2 requires a pause/stop/hide mechanism for moving content that lasts over 5 seconds and for auto-updating content, with "no five second exception for auto-updating" (https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
- **Now.**
  - The ticker scrolls infinitely (`animation:tk 60s linear infinite`) and pauses on hover only.
  - The hero question auto-rotates every 5.2s (`setInterval(...,5200)` in site.js). It pauses on `mouseenter` only, not on focus, and has no button.
  - `translateY` hover lifts on `.tile` (-4px), `.wcard`, `.tool` (-3px), `.btn` (-1px) and `.mini-person .face` (-4px), plus a 1.05 photo zoom.
  - Five different easings and durations are declared ad hoc (.2s, .25s, .3s, .35s, .5s, .9s).
- **Fix.**
  - Add tokens: `:root{--ease:cubic-bezier(.2,.7,.2,1);--t1:160ms;--t2:320ms;--t3:600ms}` and use only these.
  - Remove all card `transform` hovers. Use `border-color` plus a 2px chartreuse underline on the card title instead (`.tile:hover h3{text-decoration:underline 2px var(--acc);text-underline-offset:6px}`).
  - Keep exactly **three** motion moments: the hero mark (pointer), the scrolly diagram draw, and page view-transitions.
  - On the rotating question, add a visible `<button class="qpause" aria-pressed="false">Pause</button>` inside `.qline`, and stop on `focusin` too.
  - Better still, stop auto-rotating: show the three questions as a static stacked list with the first highlighted.

### 5. The CSS is nine redesigns stacked on top of each other (Visual craft, maintainability)
- **Benchmark.** Apple: "Minimize the number of typefaces you use… mixing too many… can make an interface feel internally inconsistent or poorly designed" (https://developer.apple.com/design/human-interface-guidelines/typography). The same discipline applies to sizes, radii and colours.
- **Now (site.css).**
  - Section comments run "multi-page additions", v4, v5, v5.1, v6, v7, v8 and v9.
  - `.proof .wrap` is redefined 6 times, `.mark` 5, `.faces` 5, and `.step`, `.princ`, `.pgrid` 4 times each.
  - There are 9 `!important` declarations, including `.band[style*="padding-top:0"]{padding-top:0!important}`, a selector that styles off inline styles.
  - Values in use: 13 px font sizes, 9 radii (3, 6, 8, 10, 14, 18, 20, 22, 24, 999), and about 30 hex values (`#b9cfc5`, `#cfe0d7`, `#d6e6dd`, `#dce8e1` and `#e6efe9` are five near-identical "light text on green" tints).
  - h2 is declared at weight 600, then 500. Hero h1 is declared at 500, then 400.
  - The HTML carries 51 inline `style=""` attributes (11 on contact.html alone).
- **Fix.** Rewrite site.css as one file with `@layer reset, tokens, base, layout, components, pages;` (about 450 lines). Tokens:
  - Type: `--fs-display:clamp(64px,10.5vw,156px)`, `--fs-h1:clamp(40px,5.2vw,68px)`, `--fs-h2:clamp(32px,4vw,48px)`, `--fs-h3:24px`, `--fs-body:17px`, `--fs-small:15px`, `--fs-eyebrow:13px`. Seven sizes, no others.
  - Radius: `--r-s:10px` (chips, inputs), `--r-m:24px` (cards, figures), `--r-pill:999px`.
  - Colour: `--on-dark:#e9f1ec` and `--on-dark-mute:#b9cfc5`. Delete the other tints.
  - Move every inline `style` into classes (`.band--flush-top`, `.band--paper`).
  - Pre-render the data.js content into HTML at build time (round 1, item 28, is still open).

### 6. Typographic hierarchy is close but not disciplined (Visual craft)
- **Benchmark.** Apple: "Adjust font weight, size, and color… to help people visualize hierarchy" (same HIG URL). NVIDIA labels every card in a fixed "Category | Type" pattern, e.g. "Agentic AI | Video", "Robotics | Blog" (https://www.nvidia.com/en-us/).
- **Now.**
  - Headings render at 400 (hero), 500 (h2, tiles), 600 (base h3, team names) and 700 (loaded).
  - Labels have no consistent eyebrow: `.kind` is 13px/600 green sentence case, `.qlab` 14px grey, `.hid` 16px grey, `.chip` 13px on a dark pill.
  - Toolkit card titles sit at different heights because the metadata line above them wraps 1 or 2 lines (`.tool svg{margin-bottom:auto}` pushes everything down unevenly). This was visible at 1440.
- **Fix.**
  - Fraunces at **two** weights only, 400 for display/h1 and 500 for h2/h3. Remove 600 and 700 from the Google Fonts URL (saves 2 files).
  - One eyebrow: `.eyebrow{font:600 13px/1 Figtree;letter-spacing:.12em;text-transform:uppercase;color:var(--accink)}`. Use it everywhere for "Huduma Kenya · Baseline study", "Finding", "Our suggestion" and "A question we were asked".
  - Toolkit: put `.kind` *below* the h3, or give the card `display:grid;grid-template-rows:44px 1fr auto auto`.
  - Numerals: `.t-num b`, `.stats b` and the factbar should all use the same `font:300 …/0.9 Fraunces; font-variant-numeric:lining-nums tabular-nums`. The 225 and 70 currently use different colours per mode.

### 7. Too many dark greens; the surface rhythm is accidental (Visual craft, First impression)
- **Benchmark.** Apple and about.google alternate a light canvas with a small number of full-bleed dark or image moments, so each dark moment lands (https://www.apple.com/, https://about.google/).
- **Now.** The home page passes through five dark treatments:
  - the radial-gradient hero
  - the `#071510` ticker
  - the `#071510` toolkit
  - the green scrolly
  - the green CTA band, then a green footer

  These differ slightly in hue and read as mistakes, not intent. In dark mode (the default in the owner's browser pane) the whole site becomes one undifferentiated slab, and the finder "paper" band and the bento lose their separation.
- **Fix.**
  - Two surfaces only: `--bg` (paper) and `--deep` (one green, `#0f3a2e`).
  - The page goes dark → light → **one** dark (scrolly) → light → dark (CTA + footer, merged into one block with no seam).
  - Set `color-scheme:light` on `:root` until a deliberately designed dark mode exists. An evaluation firm's site is read in offices and printed. Delete the `light-dark()` pairs that have never been art-directed.

### 8. The team is five monograms (Credibility, Imagery)
- **Benchmark.** IDinsight has a "Meet our team" section on its homepage (https://www.idinsight.org/). Laterite profiles individual staff ("Meet Ishmail") as homepage content (https://www.laterite.com/).
- **Now.**
  - Home `#people` and about.html show "DO / AN / SO / RO / SK" on green shard tiles.
  - At 375px, about.html person cards put a 120px tile beside the name, so "Denis / Omondi / Ochieng" breaks over 3 lines.
  - The home faces grid is 2 columns at mobile with Syrus orphaned.
- **Fix (code, now).**
  - Until photos exist, drop the tiles entirely. Use a typographic roster: name (Fraunces 500, 24px), role (eyebrow), one line of real background from data.js (e.g. "Previously developed maternal health data systems at Jacaranda Health" for Denis), and a link to the case study they worked on.
  - CSS: `.faces{grid-template-columns:1fr;}` with `border-top:1px solid var(--line)` rows below 700px.
  - about.html: `#team .person{grid-template-columns:1fr}` below 700px.
- **Fix (owner).** Headshots, matched light and crop (4:5), and confirmation of each person's one-liner and LinkedIn URL.

### 9. Case studies stop at "what we did": no outputs, no time, no voice (Credibility)
- **Benchmark.**
  - Apple footnotes every figure and offers labelled downloads: "View (PDF)", plus progress reports back to 2008 (https://www.apple.com/environment/).
  - Southern Hemisphere shows 17 client testimonials attributed by role, e.g. "Evaluation client" (https://www.southernhemisphere.co.za/).
  - Its featured projects carry the year ("2026 CLARE mid-term evaluation") (same URL).
- **Now.**
  - The factbar is Client / Service / Scope / Design, with no year or duration.
  - There are no output thumbnails and no quotes.
  - huduma-baseline.html's 4 stat tiles sit in a 3-column grid, so "9 centres audited" is orphaned on its own row.
- **Fix.**
  - Code: `.stats{grid-template-columns:repeat(4,1fr)}`, or 2×2 below 900px.
  - Code: add a `Year` slot to the factbar that renders only if data.js has it, so nothing is invented.
  - Code: add an "Outputs" row component: 3 portrait thumbnails at 3:4 with captions ("Baseline report", "Indicator framework", "Data set and codebook", taken from the existing "You receive" lists). Leave them unrendered until real covers exist.
  - Owner: one client quote per case, which may be role-attributed as Southern Hemisphere does ("Programme lead, client organisation"); year and duration; permission to show report covers.

### 10. Conversion loose ends that a 10/10 site never shows (Credibility, IA)
- **Benchmark.** Standard Bank pairs tasks with visible human help: "What would you like to do today?", "Need help?", "Call me back" (https://www.standardbank.co.za/southafrica/personal/home). Discovery sells speed: "Get a quote in 60 seconds" (https://www.discovery.co.za/portal/).
- **Now.**
  - contact.html still has `data-endpoint=""`, and on submit the script says "Our online form is being connected; please email…".
  - LinkedIn is plain text inside a `<dd>`.
  - "Talk to Denis" appears in every CTA band with no face and no reply-time promise before you click.
- **Fix.**
  - Connect the endpoint (owner chooses: Formspree, Netlify Forms or similar), or until then replace the form with a large `mailto:` button. Never show a half-working form.
  - Link LinkedIn.
  - Add the line "We reply within two working days" (already promised in the success message) under the CTA buttons site-wide.
  - Rename the home CTA to the Discovery pattern: "Describe your programme. We reply within two working days."

### 11. services.html is a wall of eight identical blocks (IA, Visual craft)
- **Benchmark.** Southern Hemisphere shows four named service blocks, each with one "Learn more" (https://www.southernhemisphere.co.za/). IDinsight's "Our capabilities" is a short list with one-line definitions (https://www.idinsight.org/).
- **Now.**
  - The page is 6,391px at 1440.
  - It has 8 services, each with an identical layout (question box, Methods, You receive) and an identical dark "Enquire about this" pill: 8 identical buttons in one scroll.
  - Two large hatched or stock figures add little.
- **Fix.**
  - Open with a scannable index table, 8 rows: Service | The question it answers | When it fits. Each row is an anchor link.
  - Keep the detail blocks, but collapse Methods and You receive into one two-column `<dl>`.
  - Replace the 8 buttons with a text link ("Enquire about a feasibility study →"). Keep one solid CTA per practice.
  - Remove the two practice figures until real photos exist.

### 12. Mobile polish (Mobile)
- **Now (375px).**
  - The header lockup wraps to "RESEARCH & / EVALUATION" (3 lines total) beside the two icon buttons.
  - The case-study factbar cells have about 100px of empty space under each value.
  - The toolkit carousel shows 1.2 cards with tiny arrow buttons.
  - Home is 13,036px tall.
- **Fix.**
  - `@media(max-width:600px){.brand small{display:none}}`. The wordmark alone is enough on a phone.
  - `.factbar dl>div{padding-block:16px}` at ≤600px, with values at 17px.
  - The section cuts in gap 3 bring the height down.
  - Test at 360px (common budget Android) as well as 375px, and on a throttled "Fast 3G" profile, since the primary audience includes Kenyan mobile users.

**Also flagged as templated or amateur:**
- **Italic-serif marquee ticker.** This is a 2023 agency trope. Cut it.
- **Bento grid.** Also a trend. It is acceptable here only if every tile carries a distinct fact; today 4 of 7 do not.
- **Mixed card styles.** "Read more" ghost buttons sit next to "Start an enquiry about this" solid pills.
- **"Ctrl K" search.** A command palette on a 10-page site is engineering showing off. Keep the icon and drop the `<kbd>`.
- **Illustrative endline chart on approach.html.** It is still labelled "(illustrative)". Fine, but it is the most "dashboard template" object on the site.

---

## 3. Fix groups and their worth

### (a) Developer can do now, in code: worth about +1.3 points (to about 8.1)
1. Cut home to 7 sections. Remove the ticker, move the toolkit, merge who into the finder, give Huduma a single appearance, use a 3-tile bento (gaps 2, 3).
2. Remove the misleading stock heroes (Huduma, KSB, kiosk, home bento) and build typographic or graphic heroes from existing facts (gap 1, code part).
3. One motion system. No card lifts, a pause control on (or removal of) the auto-rotation, WCAG 2.2.2 compliance (gap 4).
4. CSS consolidation into `@layer` plus tokens (7 sizes, 3 radii, 2 surfaces, 2 Fraunces weights), no inline styles, data.js pre-rendered to HTML (gaps 5, 6, 7).
5. Typographic team roster in place of monograms, and the mobile person-card fix (gap 8, code part).
6. Case-study `.stats` grid fix, an optional Year slot, an Outputs component ready to fill (gap 9, code part).
7. A mailto fallback in place of the half-working form, LinkedIn link, reply-time line (gap 10, code part).
8. Services index table and fewer buttons (gap 11); mobile lockup and factbar (gap 12).

### (b) Needs owner input or assets: worth about +1.2 points (to about 9.3)
1. **Photography (+0.5).** Team headshots, a methods close-up set, and with client consent Huduma Centre and KSB archive images.
2. **Client voice (+0.3).** One quote per case (role attribution acceptable) and permission to name the clients' logos.
3. **Facts (+0.2).** Year and duration per project, deliverable covers, a capability statement PDF, LinkedIn URLs, and a one-line credential per person.
4. **Form endpoint and inbox confirmation (+0.1).**
5. **A fourth case study or a short "notes" piece (+0.1).** This only applies if the firm has real material: more breadth is the only cure for the "one project" feeling.

The last 0.5 to 0.7 points come from time, not code: a larger body of published work, outcomes reported after the client acts on findings, and consistent art direction across future shoots. With three projects, 9 to 9.5 is the honest ceiling. 10 would require proof that a five-person firm does not have yet.

---

## 4. The 10/10 home page, section by section

1. **Header.** Transparent over the hero, solid `--deep` after 40px of scroll. Wordmark, four links and one chartreuse "Contact" pill. No search keycap.
2. **Hero (dark, 100svh max 820px).** Eyebrow "A NAIROBI RESEARCH AND EVALUATION FIRM", then "Is it *working?*" at display size in Fraunces 400, then one 2-line lede and two CTAs ("Find the right study", "See our work"). The interactive mark sits right and is the page's single signature motion.
3. **Static question rail at the base of the hero.** "Questions clients brought us" with the three real questions stacked, each linking to its case. No auto-rotation.
4. **Proof line (light, hairline borders).** Three footnoted figures, one per project: "9 Huduma Centres¹", "79 focus-group participants¹", "70 years documented²". Footnotes go to the case pages.
5. **The story (one dark band).** The Huduma scrolly cut to four steps (question, fieldwork, triangulation, design), with the diagram drawing in at 600ms ease. This is the one place the page slows down.
6. **The work (light).** Three equal tiles, one per project. Each has a real photo or an owned graphic, an eyebrow ("Huduma Kenya · Baseline study · [year, owner to supply]"), one finding as the headline, one client quote line and "Read the case study →". No numbers repeated from above.
7. **Find the right study (paper).** Step 0 asks who you are (NGO, government, funder). Then come the two existing questions and the live suggestion card, with "We reply within two working days" under its CTA.
8. **The people (light).** Five matched headshots in a single row at desktop (a 2-column list on mobile), with name, role and one real credential each. Then "How we staff an assignment" in two sentences.
9. **Closing block (dark, merges into the footer).** "Have a question your programme needs to answer?", a photo of Denis, a mailto plus form CTA, the reply-time promise, then the footer with Ethics, Data protection and LinkedIn links.
10. **Motion budget.** Hero mark, scrolly draw and page transitions only. Every hover is colour and underline, not movement.
11. **Type budget.** Fraunces 400/500 and Figtree 400/600, seven sizes, one eyebrow style. **Colour budget:** paper, one green, chartreuse only for the primary CTA and the single key data point in each visual.
12. **Length.** About 6,000px desktop and about 8,500px mobile, with every section introducing something the previous one did not.
