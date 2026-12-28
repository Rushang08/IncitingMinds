# Inciting Minds — website

Wedding photography & cinematography studio, Ahmedabad (since 2017).

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

```
npm run dev      # http://localhost:8081  (tiny Node static server, scripts/dev-server.mjs)
```

Deploy by uploading the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
`scripts/`, `package.json` and `README.md` are only needed for local development.

**Vercel:** import the repo with Framework Preset **Other**, no build command, no output directory. Don't put a `server.js`/`server.mjs` in the project root — Vercel would run it as a function instead of serving the static files.

## Structure

| File | What it is |
| --- | --- |
| `index.html` | Home — hero, studio intro, selected stories, featured film, “How we see it”, enquiry CTA |
| `stories.html` | All wedding stories, with simple filters |
| `story.html?s=<slug>` | A single story: hero, details, image sequence with captions, optional film, next story |
| `films.html` | Featured film + film grid; films open in an accessible player dialog (never autoplays) |
| `about.html` | Studio introduction, what we do, how it works |
| `contact.html` | Enquiry form with validation and honest submit states |
| `404.html` | Not-found page |
| `assets/js/content.js` | **All content: images, stories, films, contact details, form endpoint** |
| `assets/js/main.js` | Rendering, motion, navigation, film player, form |
| `assets/css/styles.css` | Design system and all styles |

## Before launch — replace these

All placeholders are marked `PLACEHOLDER` or `temp: true` in the code.

1. **Photographs** — every image in `assets/js/content.js` is a temporary Unsplash stock photo (`temp: true`). They are **not** Inciting Minds’ work. Replace with the studio’s own photos (hero desktop + mobile crop, home intro ×2, “How we see it” ×3, every story cover and story images, film posters, about wide image, contact image).
2. **Story details** — titles, couple names, locations, seasons, celebrations, coverage and intro text for each story (all currently placeholders).
3. **Films** — add a `youtube`, `vimeo` or `file` value for each film, plus real titles and descriptions.
4. **Studio portrait** — set `about.portrait` in `content.js` (a designed placeholder frame shows until then).
5. **Email** — `studio.email` in `content.js` (hidden on the site while empty).
6. **WhatsApp number** — `studio.whatsapp` in `content.js` (hidden while empty).
7. **Form endpoint** — `form.endpoint` in `content.js` (Formspree/Getform/Basin/own backend). Until set, the form validates and then clearly says the enquiry has *not* been sent and points to Instagram.
8. **Logo** — the wordmark is set in type (“Inciting *Minds*”) in the header/footer; `assets/img/favicon.svg` and `apple-touch-icon.png` are a placeholder “im” monogram.
9. **Social preview** — `assets/img/og-image.jpg` uses the temporary hero photo; replace it (1200×630) and make the `og:image` URLs absolute once the domain is known.
10. **Any other social links** (Facebook, YouTube, Vimeo) — only Instagram (@weddingsbyim) is linked.

## Notes

- Fonts: Instrument Serif + Instrument Sans from Google Fonts (the only external dependency besides the temporary images).
- Motion respects `prefers-reduced-motion`; no scroll hijacking, no autoplaying sound, no pop-ups.
- Page-to-page cross-fades use the native View Transitions API where supported (no library).
