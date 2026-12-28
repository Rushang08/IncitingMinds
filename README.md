# Inciting Minds — website

Wedding photography & cinematography studio, Ahmedabad (since 2017).

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

```
npm run dev      # http://localhost:8081  (tiny Node static server, scripts/dev-server.mjs)
```

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
`scripts/`, `package.json` and `README.md` are only needed for local development.

**Vercel:** import the repo with Framework Preset **Other**, no build command, no output directory. Don't put a `server.js`/`server.mjs` in the project root — Vercel would run it as a function instead of serving the static files.

## Concept — "The Memory Cut"

The site is built like a wedding film being assembled from moments: ink "edit suite" sections, warm light-table sections, one sindoor accent, timecodes and frame numbers as labels.
The homepage centres on **The Memory Cut** — a timeline of the wedding day. On wide screens, normal page scrolling moves a playhead through the day and cuts between moments (quiet moments dissolve, loud ones wipe in). Click or arrow-key through the timeline to jump. On phones it becomes a swipeable sequence with Earlier/Later buttons. Nothing locks the scroll; "Skip the cut" jumps past it.

## Structure

| File | What it is |
| --- | --- |
| `index.html` | Home — opening frame, The Memory Cut, the story table, the moving image, notes from the edit, the invitation, closing frame |
| `stories.html` | All stories, each shown as a strip of its frames |
| `story.html?s=<slug>` | A story as a short film: title card, intro, scene bar, quiet & fast-cut scenes, contact sheet, film, next story + enquiry |
| `films.html` | The screening room — featured film + reels (a player is only created when you press play) |
| `about.html` | Studio facts, how it usually goes |
| `contact.html` | Enquiry form with validation and honest submit states (`?date=YYYY-MM-DD` / `?tbc=1` prefill from the home invitation) |
| `404.html` | Not-found page |
| `assets/js/content.js` | **All content: Memory Cut moments, images, stories, films, contact details, form endpoint** |
| `assets/js/main.js` | Rendering, the Memory Cut, motion, navigation, film player, form |
| `assets/css/styles.css` | Design system and all styles |

## Before launch — replace these

Everything to replace is marked `temp: true`, `sample: true` or `ADD` in `assets/js/content.js`.

1. **Photographs** — every image is a temporary Unsplash stock photo (`temp: true`), **not** Inciting Minds' work: opening still, 6 Memory Cut moments (wide scene + close detail each), 4 edit-note thumbnails, story covers and story frames, film posters, about frame.
2. **Stories** (`sample: true`) — real titles, places, seasons, intros, scene names/times/text; couple names only with permission. Then remove `sample: true`.
3. **Memory Cut** — moment times, titles, captions and edit notes are editable examples.
4. **Notes from the edit** (`home.details`) — rewrite in the studio's own words so every line is true.
5. **Films** — a `youtube`, `vimeo` or `file` value per film, real titles, optional `runtime` and running `order`.
6. **Studio portrait** — `about.portrait` (until set, the About page shows the frame image only).
7. **Email / WhatsApp** — `studio.email`, `studio.whatsapp` (hidden while empty).
8. **Form endpoint** — `form.endpoint`. Until set, the form validates and then clearly says the enquiry has *not* been sent.
9. **Logo, favicon, social image** — wordmark is set in type; `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` are stand-ins. Make `og:image` absolute once the domain is known.
10. Set `previewMode: false` once nothing temporary or sample is left.

## Notes

- Fonts (Google Fonts): Instrument Serif (display), Geist (text), Geist Mono (labels/timecodes), Kalam (edit notes only).
- Motion respects `prefers-reduced-motion` (no entry scaling, no wipes, instant jumps); no scroll locking, no autoplaying sound, no pop-ups.
- Page-to-page dissolves and story frames that carry into story pages use the native View Transitions API where supported.
