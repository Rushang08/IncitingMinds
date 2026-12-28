# Inciting Minds — website

Wedding photography & cinematography studio, Ahmedabad (since 2017).

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

```
npm run dev      # http://localhost:8081  (tiny Node static server, scripts/dev-server.mjs)
```

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
`scripts/`, `package.json` and `README.md` are only needed for local development.

**Vercel:** import the repo with Framework Preset **Other**, no build command, no output directory. Don't put a `server.js`/`server.mjs` in the project root — Vercel would run it as a function instead of serving the static files.

## Concept — "Lights. Camera. A lifetime."

A light, warm site: ivory pages, dark ink text and one sindoor-red accent. Photographs carry the colour. Only the photograph-led moments go dark — the opening, story title cards, the film band and the full-screen viewer (`.theme-dark` scope in `styles.css`).

**The opening** (home) is a short three-beat sequence on one real wedding photograph — about 3.5 seconds, skippable, and the enquiry links are usable from the first frame:

1. **Lights** — a warm beam crosses and the photograph comes up out of the dark.
2. **Camera** — a framing box settles on the detail that matters (set by `home.opening.frame` in `content.js`).
3. **Action** — the headline completes and the still opens into the site.

It plays once per browser session; later visits get a 0.9s version. Any key, scroll, wheel or touch, or the "Skip intro" button, ends it at once. With reduced motion it doesn't play at all.

**The wedding day, in chapters** — a timeline of the day. On wide screens normal page scrolling moves through the moments (sticky, never locked); each moment can also be chosen on the filmstrip by click or arrow keys. On phones and tablets the chapters sit in a swipeable row. "Skip to our work" jumps past it.

## Structure

| File | What it is |
| --- | --- |
| `index.html` | Home — opening, wedding-day chapters, our work, what we do, film, "a lifetime", how we work, kind words (hidden until real reviews exist), enquiry invitation |
| `stories.html` | **Our work** — filter by All / Weddings / Pre-weddings / Films (`?c=wedding`, `?c=pre-wedding`, `?c=films`), varied editorial layouts |
| `story.html?s=<slug>` | A wedding gallery in chapters. Any photo opens a full-screen viewer (arrow keys, swipe, Esc) |
| `services.html` | **What we do** — wedding photography, wedding films, pre-wedding shoots: what each keeps, what to expect, related work |
| `films.html` | Films (a player is only created when you press play) |
| `about.html` | **How we work** — approach, the studio |
| `faq.html` | FAQ |
| `contact.html` | **Enquire** — form with validation and honest submit states. Prefill: `?date=YYYY-MM-DD`, `?tbc=1`, `?service=Wedding%20film` |
| `404.html` | Not-found page |
| `assets/js/content.js` | **All content: opening, chapters, services, stories, films, approach, FAQ, reviews, contact details, form endpoint** |
| `assets/js/main.js` | Rendering, opening sequence, timeline, work filter, gallery viewer, film player, form |
| `assets/css/styles.css` | Design system and all styles |

## Before launch — replace these

Everything to replace is marked `temp: true`, `sample: true`, `placeholder: true` or `ADD` in `assets/js/content.js`.

1. **Photographs** — every image is a temporary Unsplash stock photo (`temp: true`), **not** Inciting Minds' work: the opening still, 6 chapter moments, service photos, "a lifetime" prints, story covers and frames, film posters, about and contact images. When you swap the opening still, adjust `home.opening.focus` and `home.opening.frame`.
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
- Motion respects `prefers-reduced-motion` (no opening sequence, no light reveals, instant jumps); no scroll locking, no autoplaying sound, no pop-ups.
- Page-to-page dissolves and story photos that carry into gallery pages use the native View Transitions API where supported.
