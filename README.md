# Inciting Minds — website

Wedding photography & cinematography studio, Ahmedabad (since 2017).

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

```
npm run dev      # http://localhost:8081  (tiny Node static server, scripts/dev-server.mjs)
```

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
`scripts/`, `package.json` and `README.md` are only needed for local development.

**Vercel:** import the repo with Framework Preset **Other**, no build command, no output directory. Don't put a `server.js`/`server.mjs` in the project root — Vercel would run it as a function instead of serving the static files.

## Concept — "A day you can return to"

A light, living wedding album: ivory pages, dark ink, photographs as the main colour. Small accents only — vermilion, marigold, deep green. The one dark band is the film section.

The homepage centres on **The wedding day, unfolding** — an album timeline of the day. On wide screens the album lies open and normal page scrolling turns its pages (photo page + caption page, a taped detail print, a handwritten note); each moment can also be chosen directly from the timeline thread, by click or arrow keys. On phones and tablets the pages sit in a swipeable row with Earlier/Later buttons. Nothing locks the scroll; "Skip ahead" jumps past it.

## Structure

| File | What it is |
| --- | --- |
| `index.html` | Home — opening prints, the album timeline, wedding stories, services, films, "the future memory", enquiry invitation |
| `stories.html` | All stories, each with category, a personal note and a strip of its photographs |
| `story.html?s=<slug>` | A story in chapters: title photo, intro, chapter bar, quiet & lively chapters, contact sheet, film, next story + enquiry |
| `services.html` | Wedding photography, wedding films, pre-wedding shoots (`#photography`, `#films`, `#pre-wedding`) and how it usually goes |
| `films.html` | Featured film + more films (a player is only created when you press play) |
| `about.html` | The studio |
| `contact.html` | Enquiry form with validation and honest submit states. Prefill: `?date=YYYY-MM-DD`, `?tbc=1`, `?service=Wedding%20film` |
| `404.html` | Not-found page |
| `assets/js/content.js` | **All content: opening, timeline moments, services, stories, films, future memory, contact details, form endpoint** |
| `assets/js/main.js` | Rendering, album timeline, motion, navigation, film player, form |
| `assets/css/styles.css` | Design system and all styles |

## Before launch — replace these

Everything to replace is marked `temp: true`, `sample: true` or `ADD` in `assets/js/content.js`.

1. **Photographs** — every image is a temporary Unsplash stock photo (`temp: true`), **not** Inciting Minds' work: opening prints, 6 timeline moments (scene + detail each), service photos, future-memory print, story covers and frames, film posters, about and contact images.
2. **Stories** (`sample: true`) — real titles, categories, places, seasons, intros, personal notes, chapter names/times/text; couple names only with permission. Then remove `sample: true`.
3. **Timeline** — moment times, titles, captions and notes are editable examples.
4. **Films** — a `youtube`, `vimeo` or `file` value per film (see the comment above `films` in `content.js`), real titles, optional `runtime` and running `order`.
5. **Studio portrait** — `about.portrait` (until set, the About page shows a wedding frame only).
6. **Email / WhatsApp** — `studio.email`, `studio.whatsapp` (hidden everywhere while empty).
7. **Form endpoint** — `form.endpoint` (Formspree, Getform, Basin or your own server). Until set, the form validates and then clearly says the enquiry has *not* been sent.
8. **Logo, favicon, social image** — the wordmark is set in type; `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` are stand-ins. Make `og:image` absolute once the domain is known.
9. Set `previewMode: false` once nothing temporary or sample is left.

## Notes

- Fonts (Google Fonts): Instrument Serif (display), Geist (text), Geist Mono (labels/times), Kalam (handwritten notes only).
- Colours: ivory `#fbf7f0`, ink `#1f1a16`, vermilion `#c3361b`, marigold `#e9a23b` (decorative only), deep green `#1f4a3a`; film band `#1b1613`.
- Motion respects `prefers-reduced-motion` (no page turns, no settling prints, instant jumps); no scroll locking, no autoplaying sound, no pop-ups.
- Page-to-page dissolves and story photos that carry into story pages use the native View Transitions API where supported.
