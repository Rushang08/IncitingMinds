# Inciting Minds — website

Wedding photography & cinematography studio, Ahmedabad (since 2017).

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

```
npm run dev      # http://localhost:8081  (tiny Node static server, scripts/dev-server.mjs)
```

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
`scripts/`, `package.json` and `README.md` are only needed for local development.

**Vercel:** import the repo with Framework Preset **Other**, no build command, no output directory. Don't put a `server.js`/`server.mjs` in the project root — Vercel would run it as a function instead of serving the static files.

## Concept — portfolio-first, enquiry-led

Visitors come to answer four questions fast: is the work beautiful, are you free on my date, roughly what does it cost, can I trust you. The site is built around those, with the photographs doing the talking.

- **Light and calm:** ivory pages, dark ink text, one sindoor-red accent. Only the film band, story cover photos and the full-screen viewer go dark (`.theme-dark` scope in `styles.css`).
- **Weddings first,** with two smaller doors: **Baby showers & celebrations** and **Commercial & events**.
- **"Check your date" everywhere,** plus a small enquiry bar on phones (with WhatsApp once a number is set).
- Minimal motion; respects `prefers-reduced-motion`. No autoplay sound, no pop-ups, no scroll locking.

## Structure

| File | What it is |
| --- | --- |
| `index.html` | Home — hero (the couple), three doors, recent work, featured film, how it works, kind words (hidden until real reviews exist), "check your date" |
| `weddings.html` | Weddings — the wedding day in chapters (timeline), what we offer (photography, films, pre-wedding), wedding work, packages, FAQ |
| `celebrations.html` | Baby showers & celebrations — what we cover, gallery (honest "coming soon" note while empty), FAQ |
| `commercial.html` | Commercial & events — what we cover, how we work with businesses, clients (hidden while empty), gallery, FAQ |
| `stories.html` | **Our work** — filter by category (`?c=wedding`, `pre-wedding`, `celebrations`, `commercial`, `films`); empty categories are hidden |
| `story.html?s=<slug>` | A gallery in chapters. Any photo opens a full-screen viewer (arrow keys, swipe, Esc) |
| `films.html` | Films (a player is only created when you press play) |
| `about.html` | About — approach, the studio |
| `faq.html` | FAQ |
| `contact.html` | **Enquire** — event type, date (or "not fixed yet"), photography/film, company for commercial. Honest submit states. Prefill: `?type=Wedding`, `?need=Film`, `?date=YYYY-MM-DD`, `?tbc=1` (old `?service=` links still work) |
| `services.html` | Redirects to `weddings.html#services` so old links keep working |
| `404.html` | Not-found page |
| `assets/js/content.js` | **All content: home hero & doors, weddings, celebrations, commercial, services, stories, films, approach, FAQ, reviews, contact details, form endpoint** |
| `assets/js/main.js` | Rendering, timeline, work filter, gallery viewer, film player, form, phone enquiry bar |
| `assets/css/styles.css` | Design system and all styles |

## Before launch — replace these

Everything to replace is marked `temp: true`, `sample: true`, `placeholder: true` or `ADD` in `assets/js/content.js`.

1. **Photographs** — every image is a temporary Unsplash stock photo (`temp: true`), **not** Inciting Minds' work: home hero and doors, page heroes, 6 chapter moments, service photos, story covers and frames, film posters, about and contact images.
   - **Baby showers & commercial:** add real photos to `celebrations.gallery` and `commercial.gallery`, and a real hero for each.
   - **Packages:** set `weddings.packages.from` to show a "starting from" price.
   - **Clients:** `commercial.clients` (names only with permission).
2. **Stories** (`sample: true`) — real titles, categories, places, seasons, intros, chapter names/times/text; couple names only with permission. Then remove `sample: true`.
3. **Films** — a `youtube`, `vimeo` or `file` value per film (see the comment above `films`), real titles, optional `runtime` and running `order`. Until then each film shows "Film not online yet".
4. **FAQ** — four answers are `placeholder: true` and need the studio's real policy: how early to book, travel/areas covered, what coverage includes, delivery timelines.
5. **Kind words** — `reviews: []`. Add only real, verified reviews (with the couple's permission) as `{ quote, name, event, year }`. The section stays hidden while the list is empty.
6. **Studio portrait** — `about.portrait`.
7. **Email / WhatsApp** — `studio.email`, `studio.whatsapp` (hidden everywhere while empty).
8. **Form endpoint** — `form.endpoint` (Formspree, Getform, Basin or your own server). Until set, the form validates and then clearly says the enquiry has *not* been sent.
9. **Logo, favicon, social image** — the wordmark is set in type; `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` are stand-ins. Make `og:image` absolute once the domain is known.
10. Set `previewMode: false` once nothing temporary or sample is left.

## Notes

- Fonts (Google Fonts): Instrument Serif (display), Geist (text), Geist Mono (labels/times), Kalam (handwritten notes only).
- Colours: ivory `#fbf7f0`, ink text `#1f1a16`, muted `#62574d`, accent `#b13a1d`, sindoor `#c3361b`. Dark scopes: `#15110e` with `#f6f2eb` text and `#f3dcb5` warm light. In the CSS, `--ink` is always the surface and `--paper` the text.
- Motion respects `prefers-reduced-motion` (no reveals, instant jumps); no scroll locking, no autoplaying sound, no pop-ups.
- Page-to-page dissolves and story photos that carry into gallery pages use the native View Transitions API where supported.
