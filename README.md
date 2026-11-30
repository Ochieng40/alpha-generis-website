# Alpha Generis | Research & Evaluation website

Static site: plain HTML, CSS and JavaScript. No build step.

## Run it
In VS Code, click **Go Live** in the status bar (Live Server). It opens at http://127.0.0.1:5500.

## Pages
- index.html: home (proof numbers, photo feature, recent work, study finder, Huduma baseline story, team)
- services.html: eight services, each linking to a real example where one exists
- work.html: project library with filters (built from `projects` in data.js)
- huduma-baseline.html, kiosk-feasibility.html, ksb-history.html: case studies
- approach.html: programme stages, assignment steps, how we report, ethics
- about.html: the team (built from `team` in data.js)
- contact.html, 404.html

## Edit content
All services, projects and team bios live in **data.js**. Styles are in site.css; behaviour in site.js.

## Photos
Photos load from Unsplash (Unsplash License, free to use; credit shown under each photo). They are illustrative,
not from the projects. Replace them with your own fieldwork photos where you have consent: change the photo id in
data.js (projects) or in the page HTML. Add team headshots when ready.

## Before going live
- Confirm each person's title and associate arrangement, and that clients (Huduma Kenya, Kenya Society for the Blind)
  and AMBAND Ltd agree to be named and how partner credit is worded.
- Replace the placeholder email in contact.html; add a Formspree URL to data-endpoint="" on the form.
- old file case-study.html is no longer linked; keep it as a template or delete it.

## Publish
Netlify: drag this folder onto app.netlify.com/drop (then claim it). GitHub Pages: push to a public repo, Settings > Pages.
