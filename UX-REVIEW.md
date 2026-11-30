# Alpha Generis website: UX/UI review (v5)

Reviewed: all 10 pages, site.css, site.js and data.js in /home/claude/v5, rendered with Playwright at 1280px and 390px, in light and dark colour schemes. Fonts and Unsplash photos could not load offline, so this review does not judge photo quality, only where photos sit and what they are.

---

## 1. Verdict

The site is already better than most sites in its sector. The content structure is disciplined: each case study covers the question, the method, Alpha Generis's contribution and the result. The study finder and the Huduma scrollytelling section are real ideas, and the evidence slider is something you would not expect from a five-person firm. What stops it feeling "wow" is that it is almost all one dark-green surface, it uses one inner-page template everywhere, and most of the imagery is labelled stock. Several visible placeholders and a handful of CSS bugs also reduce trust: misaligned gutters, an edge-to-edge proof strip on mobile, a focus ring you cannot see on light sections, and stat numbers you cannot see in dark mode. Fix the bugs and placeholders, bring in real photographs of people and fieldwork, and vary the page rhythm. Those three steps would take the site from "well-made template" to "credible, distinctive firm".

## 2. What is working

- **Honest, specific copy.** Real counts (225 / 27 / 79 / 9), clear credit for partner work (AMBAND Ltd), and "Illustrative ... not client results" on the demo chart. This is rare and valuable to evaluation commissioners.
- **Case-study structure.** Each one has a facts row (Client / Service / Scope / Design), then "The assignment", "What our team contributed", "What the work produced", plus a "Hire us for" sidebar. It reads like a short evaluation report.
- **The study finder** (home `#finder`). Two questions lead to a recommended study, with "flag" notes that correct the user's choice (for example, outcomes need a baseline), and it pre-fills the contact form via sessionStorage. This is the site's best conversion asset.
- **Signature visual language.** The three-shard mark rendered as contour lines, with a token moving from baseline to endline, ties brand and subject together. It is distinctive, not generic.
- **Accessibility foundations.** Skip link, `aria-pressed` on toggles, `prefers-reduced-motion` handling, a chart/table toggle and a "Copy data as CSV" button, about 6.5:1 body-text contrast, 48px buttons.
- **Light engineering.** No framework, all content in one data.js, view transitions, IntersectionObserver instead of scroll libraries.

## 3. Gaps and problems, ranked by impact

### P1: Trust and credibility (highest impact)

1. **Visible placeholders on live pages.**
   - contact.html: "The email address is a placeholder until the firm's inbox is confirmed."
   - The form reply says "This preview does not send messages yet".
   - kiosk-feasibility.html: "The specific Alpha Generis contribution will be set out here in wording agreed with the partner."
   - about.html: "Team photographs to follow."

   **Fix:** do not publish until these are resolved.
   - Set `data-endpoint`.
   - Remove the email note.
   - On the kiosk page, either agree the wording or temporarily cut the "Who did what" section to the one sentence that is already true (delivered in partnership with AMBAND Ltd).
   - Hide the team-photo line.

2. **Stock photos are labelled "Illustrative photo. Photo: X on Unsplash" 13 times, including the case-study heroes.** This tells a commissioner on every page "we have no photos of our own work". Some images are clearly off-context: wocintechchat (US tech office) on services and approach, and UK Black Tech on the Team page hero. Under the Unsplash licence, credit is not required: "You do not need to ask permission from or provide credit to the photographer or Unsplash" (https://unsplash.com/license).

   **Fix:**
   - Move all credits to one footer line, `Photo credits`, linking to a credits list.
   - Delete the off-context office stock outright (services, approach, about, contact heroes), even before replacements exist. A typographic hero is better than a borrowed team (see section 6).
   - Keep an "Illustrative" label only where an image could be mistaken for a study participant: the older woman on the Huduma page. Better still, replace it.

3. **The Team page shows initials instead of faces, and the About page says nothing about the firm itself.** Evaluation buyers hire people. Apple's accessibility page leads with photos of real named people and their own words (https://www.apple.com/accessibility/). Here, five green initial tiles sit under a stock photo of strangers.

   **Fix:**
   - Commission headshots (section 6).
   - Add a "The firm" facts block to about.html, using only facts the owner confirms: when it was established, registration, office location, how associates are engaged.
   - Add a LinkedIn link per person.

4. **The proof strip mixes units from two projects and reads like firm-wide totals** (9 centres, 225, 27, 79, then "70 years").

   **Fix:** label it honestly and add a source link, e.g. `<p class="note">From the Huduma Kenya baseline and the KSB history. <a href="work.html">See the studies</a></p>`. Alternatively, replace one item with a firm-level count the owner can verify (number of completed studies). Apple's environment page footnotes every number (https://www.apple.com/environment/), and the same discipline suits an evaluation firm.

5. **No procurement artefacts.** Donors and government programmes shortlisting a firm look for a capability statement, sample deliverables and CVs.

   **Fix:**
   - Add a "Capability statement (PDF, x MB)" button to about.html and contact.html.
   - Add "CVs available on request" in the staffing section.
   - Add a "Sample outputs" strip on case studies (report cover thumbnails, redacted if needed), once clients agree.

6. **No client voice.** There are no quotes and no client logos. Southern Hemisphere, a Cape Town M&E firm, carries 18 client testimonials on its homepage (https://www.southernhemisphere.co.za/).

   **Fix:** request one quote each from Huduma Kenya and KSB, and show it on the case study and the home work cards. Use client names as text, or logos once permission is confirmed; the README already flags this.

### P2: Visual design and rhythm

7. **Monotone surfaces.** Nav, hero, proof strip, photo feature, scrolly, cycle, CTA band and footer are all `--green`/`--deep`. The top of the home page is three dark bands in a row (hero, then proof, then feature), and every inner page opens with the same green split hero (`.chero`/`.phero`). The result is heavy and templated.

   **Fix:**
   - Make inner-page heroes light: `.phero{background:var(--bg);color:var(--ink)}` with the mark pattern in `--soft`.
   - Keep dark green for (a) the home hero, (b) the scrolly story and (c) the CTA band plus footer.
   - Put the proof strip on `--paper` with green numerals and a hairline `border-block:1px solid var(--line)`, so the hero ends cleanly.
   - Give case-study pages a distinct full-bleed hero: photo at 70svh with the title overlaid, and the facts row as a white strip below it. That distinguishes "work" from "brochure" pages.

8. **Grid misalignment.**
   - At 1280px, nav, hero, feature and footer content starts at x=84px, but every `.band` section starts at x=64px. The cause is that `.wrap.band` on the same element puts padding inside the 1240px max-width, while `.band > .wrap` puts it outside.
   - The proof strip starts at x=20px (desktop) and x=0px (mobile, flush to the screen edge). `.proof div{padding:4px 20px}` and `.proof div:first-child{padding-left:0}` also match `.proof .wrap` itself, and they win on specificity.

   **Fix:**
   - Use one gutter system: `.wrap{max-width:1240px;margin-inline:auto;padding-inline:max(5vw,16px)}`, and give `.band` vertical padding only. Remove the `wrap band` double class.
   - Scope the strip rules: `.proof .wrap>div{...}` and `.proof .wrap>div:first-child{...}`.

9. **Small layout bugs.**
   - Home "people" row: names sit at different heights, because the grid stretches rows. Fix: `.mini-person{align-content:start}`.
   - about.html: the tag chips are indented 20px, because `.person div:last-child{padding:20px}` also matches `.chips`. Fix: change it to `.person>div:last-child`.
   - The `.angle` figures are not wrapped in `.ph`, so the broken-image fallback never applies and the alt text shows over a green box. Fix: add `class="ph"` to the figures.

10. **Typography is good but flat.** Fraunces 600 is used at every level. There is no eyebrow/overline style, no distinct numeric style, and h3s are 20 to 24px with a tight `-.02em` tracking that suits display sizes only. Apple's guidance is to convey hierarchy through size and weight and to keep thin weights larger (https://developer.apple.com/design/human-interface-guidelines/typography).

    **Fix:**
    - Define a 6-step scale and use it consistently:
      - display 82px / 400 with italic emphasis
      - h2 48px / 500
      - h3 24px / 600 with `letter-spacing:-.005em`
      - eyebrow 13px Figtree 600 uppercase `letter-spacing:.14em`
      - body 17px
      - caption 14px
    - Use the eyebrow for "Applied research", "Huduma Kenya · Baseline study" and so on, instead of green 14px bold.
    - Set the stat numerals in Fraunces at weight 400 with `font-variant-numeric:lining-nums tabular-nums` for a calmer, more editorial look.
    - Fraunces is loaded as a variable font with the `opsz` axis, so let large headings use it: `font-optical-sizing:auto` is the default, so the axis just needs to stay in the URL.

11. **Hero.** The first paragraph repeats the H1 ("how programmes are working" appears twice), and the hero has no human element.

    **Fix:**
    - Shorten the lede: "Applied research, baseline studies and programme evaluations for NGOs, government programmes and funders in Kenya." Use this only if the owner confirms the audience wording.
    - Keep the interactive mark.
    - Once real fieldwork photos exist, add a slim photographic band of 3 to 4 cropped images directly under the hero, replacing the full-bleed stock feature.

### P3: Information architecture and content

12. **Home is about 8,600px tall at desktop and about 11,900px on mobile.** The scrolly section alone is about 3,400px (`.step{min-height:72svh}` × 5).

    **Fix:**
    - Set `.step{min-height:50svh}`.
    - Merge "Evidence from more than one angle" into the scrolly's step 2. They say the same thing: multiple methods.
    - Target order: hero, proof (light), recent work, finder, Huduma story, people, CTA.

13. **The illustrative endline chart uses sectors the firm has not worked in** (water, girls' schooling, improved seed). This sits oddly next to a public-services and disability portfolio, and visitors may read it as claimed experience.

    **Fix:** use generic, labelled indicators that match the firm's work: "Users completing a transaction unassisted", "Centres meeting accessibility checklist", "Users reporting transport cost as a barrier" (higher is worse). Keep the "not client results" note.

14. **Case studies lack time and scale metadata.** There is no year, no duration and no team size.

    **Fix:** add `Year` and `Duration` to `.facts2` once the owner supplies them. Do not estimate them.

15. **Generic CTA band repeated on every page.**

    **Fix:** make it contextual:
    - case studies: "Planning a similar baseline?", linking to `contact.html` with the service pre-filled through the existing `enquire()` function
    - services: "Not sure which study? Two questions."
    - team: "Talk to Denis"

### P4: Mobile

16. **Nav at 390px.** The links row scrolls sideways and "Contact", the key conversion link, is cut off at 414px of a 390px screen. The "Request a proposal" button is hidden below 1180px.

    **Fix:**
    - Under 600px, replace the scrolling row with a two-item bar: a `Menu` button (disclosure with `aria-expanded`) and a `Contact` pill.
    - Make Search an icon button (keep `aria-label`).
    - Show the "Request a proposal" button down to 960px, not 1180px.

17. **The hero mark comes first on mobile** (`.mark{order:-1}`), so the H1 starts at about 515px. **Fix:** remove `order:-1` and cap `.mark{max-width:220px}` below 600px, placed after the CTAs.

18. **Scrolly SVG text is about 9px on mobile.** The 600-unit viewBox is drawn at 0.585 scale, so 15px text becomes about 8.8px. **Fix:** below 860px, swap to a simple vertical HTML list (methods, then "Triangulate", then domains with "Digital inclusion" highlighted), or render a separate 360-unit-wide SVG with 22px text.

19. **On mobile, the finder result renders below the questions and out of view**, so taps seem to do nothing. **Fix:** under 960px, make `.rec` `position:sticky;bottom:0` showing a compact summary (study name plus a "See suggestion" link). Alternatively, call `rec.scrollIntoView({block:'nearest'})` after the second answer.

20. **Contact on mobile.** A decorative stock photo pushes the form below about 1,450px. **Fix:** remove the hero photo on contact.html at all widths. Put the form first on mobile, and the "Talk to Denis" block after it.

### P5: Accessibility (the firm audits accessibility for a living, so this matters for credibility)

21. **The focus ring is invisible on light sections.** `outline:3px solid #c8f27a` on `#fcfbf7` is 1.23:1, and WCAG 1.4.11 requires focus indicators to have "sufficient contrast against the adjacent background" (https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). **Fix:** `:focus-visible{outline:3px solid var(--ink);outline-offset:3px;box-shadow:0 0 0 6px var(--acc)}` (two-tone), or swap the outline colour per surface.

22. **Input, chip and finder-option borders are 1.28:1** (`--line #d9e2dc` on `--bg`), and WCAG says an input border "must have sufficient contrast" of 3:1 (same URL). **Fix:** add `--field:#8aa197`, roughly 3:1 on the light background (check the final value), and use it for `input,select,textarea,.opt,.chips button`.

23. **Inactive scrolly steps are 2.5:1** (opacity .35 on `--deep`). **Fix:** use `opacity:.6` (about 4.6:1) or keep full opacity and dim only the h3.

24. **Dark mode bug.** `.stats b` uses `--green`, which is #174d3d in dark mode, on `--soft` #13302a: 1.46:1, so the numbers effectively disappear. **Fix:** `.stats b{color:var(--accink)}`. Either test dark mode on every page or set `color-scheme:light` until it is tested.

25. **Form errors.**
    - Errors are shown in green (`#msg` uses `--accink`).
    - There is no `aria-invalid`.
    - Required fields are not marked.

    **Fix:**
    - Add `aria-invalid="true"` and `aria-describedby` to the failing field.
    - Show error text in `#b0452f`.
    - Add "(required)" to the Name and Email labels.

26. **Command palette.** There is no focus trap, the input lacks `role="combobox"`/`aria-controls`/`aria-activedescendant`, and the `Ctrl K` hint is meaningless on mobile and Mac. **Fix:** add the ARIA wiring, trap Tab inside `.box`, and show `⌘K` on Mac. On a 10-page site, also consider demoting the palette behind a search icon. It is clever, but it costs nav space.

### P6: Performance and SEO

27. **Images.**
    - None of the 7 home `<img>` have width/height.
    - None have a `srcset`.
    - Phones download `w=1400` images.

    web.dev recommends explicit `width`/`height` to prevent layout shift and `fetchpriority="high"` on the LCP image, with no `loading="lazy"` on it (https://web.dev/articles/top-cwv).

    **Fix:**
    - `srcset="...&w=600 600w, ...&w=900 900w, ...&w=1400 1400w" sizes="(max-width:960px) 100vw, 50vw"`
    - `width`/`height` on every `<img>`.
    - `fetchpriority="high"` on case-study hero images.
    - Once real photos replace Unsplash, self-host AVIF/WebP.

28. **Content rendered by JavaScript.** Services, work cards, team and finder are all injected from data.js, so services.html is empty without JS, and web.dev recommends that key content appear in the initial HTML (same URL). **Fix:** add a tiny build step (a Node script, or Eleventy reading data.js) that writes the HTML. Keep the JS for interaction only.

29. **Fonts.** The Google Fonts CSS blocks rendering, and 9 font files load across two families. **Fix:** self-host two variable woff2 files (Fraunces roman plus italic, Figtree), `<link rel="preload" as="font" crossorigin>` the two most-used ones, and use `font-display:swap`.

30. **SEO and sharing.**
    - Every page uses the same stock Nairobi `og:image`.
    - There is no `og:url`, no `<link rel="canonical">`, no Organization JSON-LD, and no sitemap.xml or robots.txt.

    **Fix:**
    - Make a branded 1200×630 OG card per case study (mark, title, client).
    - Add `Organization` JSON-LD with name, logo, address locality Nairobi and `sameAs` LinkedIn.

### P7: Conversion

31. **Contact details are not actionable.** The email and LinkedIn are plain `<dd>` text. **Fix:** `<a href="mailto:...">` and a real LinkedIn URL. Add a phone or WhatsApp line only if the firm has one.

32. **No privacy statement next to the form**, even though the approach page cites Kenya's Data Protection Act, 2019. **Fix:** add one line under the button, "We use your details only to reply to this enquiry", linking to a short privacy page.

33. **The "Talk to Denis" CTA relies on one person.** It is fine as a human touch, but pair it with a photo of Denis and a reply-time promise. The success message already says "two working days", so state that before submission too.

---

## 4. Lessons from leading sites, and how to apply them

### Apple
- **One idea per tile, few words, two consistent CTAs.** Apple's homepage tiles have a 1 to 3 word headline, a single-sentence subhead (about 4 to 14 words) and paired CTAs such as "Learn more" plus "Buy" (https://www.apple.com/). **Apply:** cut the home work cards to client, title and one line. Standardise every card and section to two CTAs, "Read the case study" plus "Discuss a similar study". The secondary CTA already exists on case pages; reuse it on cards.
- **Big numerals, every claim footnoted, a downloadable report.** The environment page shows oversized stats with short captions, links superscript footnotes to definitions and baselines, and offers labelled downloads such as "View the 2026 Environmental Progress Report (PDF)" (https://www.apple.com/environment/). **Apply:**
  - Footnote the proof strip and case-study stats: source study, year, what "surveyed" means.
  - Add "Download the summary (PDF)" to each case study once clients allow it.
  - Use the environment page's lifecycle-as-jump-menu pattern on approach.html: the five stages become a sticky sub-nav.
- **Real, named people with disabilities shown in their own words.** Apple's accessibility page leads with real people and direct quotes rather than icons (https://www.apple.com/accessibility/). **Apply:** for the Huduma and KSB stories, use consented photos and one short participant or client quote per case (with permission). This is the "human touch" the owner wants, and it reinforces the firm's inclusion expertise.

### Google
- **Clear type roles and short, descriptive headings.** about.google uses short, literal headings and a consistent headline, one-line summary and short CTA pattern for every item (https://about.google/). **Apply:** use the six-role type scale in item 10. Rewrite abstract headings literally: "Evidence from more than one angle" becomes "Three sources in every study".
- **Two tags per item: content type plus topic.** Each design.google card carries one tag for content type (Spotlight, Guides...) and one for topic (https://design.google/). **Apply:** give each work card two tags, service (Baseline study) plus sector (Public services). The Work page filters already use these fields. If the firm later publishes notes or briefs, label them the same way.
- **Performance as UX.** Set image dimensions, prioritise the LCP image, and do not lazy-load it (https://web.dev/articles/top-cwv). **Apply:** item 27. On mid-range Android phones on Kenyan mobile data, this matters more than any animation.

### NVIDIA
- **Card metadata that says what you are about to open.** NVIDIA cards carry a "category | type" label (for example "HPC | Brochure", "Agentic AI | Video") above a title and a one-to-two-sentence summary (https://www.nvidia.com/en-us/). **Apply:** use the same pattern for outputs, e.g. "Huduma Kenya | Baseline report" or "KSB | Institutional history". The existing `.kind` line is close; add the output type.
- **Navigation by industry and solution, plus quick links per section.** Each industry block has an intro, a "Quick Links" row and a card row (same URL). **Apply:** when the portfolio grows past about 6 projects, add a sector index on work.html ("Public services", "Disability inclusion") with a 1-line intro and the relevant services listed as quick links.
- **Dark canvas with a single accent used sparingly.** NVIDIA's palette could not be verified from the fetched text, so this is a design observation, not a cited claim. Alpha Generis already has the equivalent: deep green with chartreuse. The lesson is restraint. Chartreuse currently marks buttons, the progress bar, numerals, focus, active nav, flags and chart dots. Reserve it for (1) the primary CTA and (2) the single most important data point in each visual.

### South African firms
- **Genesis Analytics (Johannesburg): identity and scope stated up front.** Its H1 is "Genesis is an impact firm founded, incorporated and headquartered in Africa", with a reach figure underneath and practices listed by name, including "Monitoring, evaluation and learning" (https://www.genesis-analytics.com/). **Apply:** add a short identity line near the top of home and about: "A Nairobi research and evaluation firm" plus the practice names. Do not inflate. One caution: that page shows two different country counts ("more than 115" and "more than 100"). Inconsistent numbers damage trust, so keep this site's numbers single-sourced in data.js.
- **Southern Hemisphere (Cape Town M&E consultancy): service clarity and social proof.** It uses four named service cards ("Evaluation & Applied Research", "Program Design & Strategy", ...), a "See All Projects" CTA, and 18 client testimonials (https://www.southernhemisphere.co.za/). The same page has typos ("Evalutaion") and a `noindex` tag. **Apply:** add testimonials (item 6), proofread, and confirm the live site is indexable.
- **Discovery: need-based entry and a fast quote.** Navigation is split by audience ("INDIVIDUALS" / "BUSINESS") and by need, with a "Get a quote in 60 seconds" bar (https://www.discovery.co.za/portal/). **Apply:** the study finder is the equivalent, so surface it as a persistent element. Add a third finder question, "Who is commissioning?" (NGO / Government programme / Funder), to tailor the "You would receive" list and pre-fill the form's organisation type.
- **Standard Bank: task-first entry points and visible human help.** It has a "What would you like to do today?" section and a "Need help?" box with "Contact us" and "Call me back" (https://www.standardbank.co.za/southafrica/personal/home). **Apply:** add a short "What would you like to do?" row under the home hero: "Share terms of reference", "Find the right study", "See our work". Consider a "Request a call" option on the contact form (a phone field shown when ticked).

### Research and evaluation firms (sector norms)
- **Laterite:**
  - The H1 says plainly what it is: "Laterite is a data, research and analytics firm."
  - It has a "Where we are" office map, three "Highlights from our work" cards and a staff profile (https://www.laterite.com/).

  **Apply:** use the same plain first sentence. Add a "Where we have worked" mini-map of Kenya marking the nine Huduma Centre counties, but only if the client allows the locations to be named. Profile one team member per quarter on the home page.
- **Itad:**
  - Proof is shown as three numbers: "895 +" projects, "283 +" clients, "144 +" countries.
  - The navigation separates "Who we are" (Values, History, People, Policies) from "What we do" (Services, Impact, Clients, Projects) (https://www.itad.com/).

  **Apply:** add a Policies page or section (safeguarding, data protection, conflict of interest). The approach page's ethics cards are a good start. Link it from the footer, because procurement teams look for it.
- **IDinsight:**
  - It has a "How we work with partners" block with cards per partner type (businesses, government agencies, international agencies, NGOs, philanthropic foundations).
  - It has a "Our capabilities" list with one-line definitions (https://www.idinsight.org/).

  **Apply:** add a 3-card "Who we work with" block (NGOs, Government programmes, Donors and foundations). Each card should say what that buyer usually needs (e.g. government: baseline and accessibility audit; donors: endline and contribution analysis) and link into the finder with the stage pre-selected.

---

## 5. Prioritised top 10 (quick wins first)

1. Remove the visible placeholders (email note, form "preview" text, kiosk "will be set out here", "Team photographs to follow") and connect the form endpoint. **S**
2. Fix the focus ring (two-tone), the field/chip borders to at least 3:1, the dark-mode `.stats b` colour, inactive scrolly steps (opacity .6) and the error-message colour. **S**
3. Fix the gutters (`.wrap` padding-inline, `.proof .wrap>div`), the team-name alignment (`align-content:start`) and the about chips (`.person>div:last-child`). **S**
4. Move photo credits to the footer, and delete the off-context office stock on services, approach, about and contact. **S**
5. Make email/LinkedIn real links, add the one-line privacy notice, mark required fields, and footnote the proof strip ("From the Huduma Kenya baseline and KSB history"). **S**
6. Mobile: menu button plus a visible Contact pill; hero text before the mark; contact form first; sticky finder summary. **M**
7. Add `srcset`/`sizes`, `width`/`height` and `fetchpriority` to images; self-host the variable fonts; add canonical, OG per page and Organization JSON-LD. **M**
8. Visual rhythm: light inner-page heroes, proof strip on paper, a full-bleed photo hero for case studies only, a tightened type scale with an eyebrow style, chartreuse reserved for CTA plus key data. **M**
9. Pre-render the data.js content into static HTML with a small build script, and shorten the home page (merge "angles" into the story, steps at 50svh, mobile list version of the SVG). **M**
10. Credibility package: team headshots, a fieldwork photo shoot, two client quotes, a capability statement PDF, a "Who we work with" block and a firm-facts block (all facts owner-supplied). **L**

---

## 6. Photo plan

**Principles**
- Real beats stock.
- Show hands, tools and places of work rather than posed smiles.
- Get written consent for every identifiable person. Avoid identifiable participants from vulnerable groups unless they actively opt in. Prefer over-the-shoulder, hands or wide shots.
- Use a consistent grade: natural light, slightly warm, lifted blacks, no heavy filters. A subtle 8% green duotone overlay (`mix-blend-mode:multiply` on a `--deep` layer) is optional for hero use only, so mixed sources feel like one set.

| Section | Now | Shot needed | Priority |
|---|---|---|---|
| **Team (about.html, home "people")** | Initial tiles plus UK Black Tech stock | **Must be real.** Individual headshots, waist-up, same location and light, eye-level, plain or Nairobi-office background, 4:5 crop. Plus one candid group shot of the team working at a table with printed survey sheets or a laptop showing data. Replace the about hero with this group shot. | Highest |
| **Contact** | Nairobi skyline stock | **Must be real.** A portrait of Denis, matching the headshot set, in the "Talk to Denis" block. Remove the hero photo. | Highest |
| **Huduma case-study hero and card** | Stock older woman (risks implying she is a participant) | **Real fieldwork, with Huduma's permission:** the exterior of a Huduma Centre, or an enumerator with a tablet seen from behind, or an accessibility audit in progress (a tape measure on a ramp, a checklist on a clipboard at an entrance). No identifiable service users without consent. | Highest |
| **Home "We go where services meet people" feature** | Stock Nairobi street | Real: a wide shot of a queue or entrance at a public service point (where permitted), or the team travelling to a site. Keep the Nairobi street stock only until then. | High |
| **KSB case study** | Stock braille display plus album | **Real, with KSB's permission:** hands turning KSB minutes or archival photographs (no legible personal data), an oral-history interview set-up (recorder and hands), and if possible a scan of one archival photo with a caption and year. This is the most powerful "human plus evidence" image the firm can own. | High |
| **Kiosk feasibility** | Stock farm road (also used twice elsewhere) | A real candidate-site photo (a town centre, a power/connectivity check, a road to a centre), or a clean map graphic of the site-prioritisation criteria in brand colours. A map is better than stock here. | Medium |
| **Home "Evidence from more than one angle"** (if kept) | 3 stock images | Real: (1) an interview in progress (backs or hands), (2) an observation or audit (a measuring tape, a checklist, a photo of a step at an entrance), (3) records (hands on minutes, a coded transcript on screen). Ideally from the same shoot as the Huduma and KSB images. | Medium |
| **Services heroes** (research / evaluation bands) | wocintechchat stock plus hand-drawn graph | Remove now. Later: research = a focus-group set-up (chairs in a circle, flipchart). Evaluation = a validation workshop (sticky notes and a printed chart on a wall, with the team). | Medium |
| **Approach** ("How an assignment runs") | wocintechchat stock | Remove now. Later: a sequence of 4 small documentary frames (inception meeting, tool testing on a tablet, field team briefing, validation workshop) set beside the six steps. | Medium |
| **OG / social images** | One stock Nairobi image everywhere | Branded cards generated per page (mark plus title), using real photos once they exist. | Low |

**Shoot brief (one day, in Nairobi):**
- Team headshots and the group shot.
- Staged "methods" close-ups: tablet survey, interview recorder, audit checklist, coded transcript, printed report spread.
- Validation-workshop wall.
- If clients agree, a half-day at one Huduma Centre and at the KSB archive.
- Get model releases for everyone and keep them with the files.
