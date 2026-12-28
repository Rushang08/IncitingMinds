/* =============================================================================
   INCITING MINDS — "A DAY, UNFOLDING"
   No dependencies. Content comes from /assets/js/content.js (window.IM).
   ============================================================================= */
(() => {
  "use strict";

  const IM = window.IM || {};
  const root = document.documentElement;
  const body = document.body;
  const page = body.dataset.page;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const stories = IM.stories || [];
  const films = IM.films || [];
  const studio = IM.studio || {};

  /* ---------------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------------- */
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const arrow = '<span class="arrow" aria-hidden="true">→</span>';
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17l15-8.5z" fill="currentColor"/></svg>';
  const isUnsplash = (src) => /images\.unsplash\.com/.test(src || "");

  /** Sized URL — Unsplash images are resized/cropped on their CDN; local files pass through. */
  const sized = (image, w, ar) => {
    const src = image.src;
    if (!isUnsplash(src)) return src;
    const h = ar ? `&h=${Math.round(w / ar)}` : "";
    const crop = image.focus ? `crop=focalpoint&fp-x=${image.focus[0]}&fp-y=${image.focus[1]}` : "crop=faces,entropy";
    return `${src}?auto=format&fit=crop&${crop}&w=${w}${h}&q=72`;
  };

  /** Responsive <img>. ar = width/height (reserves space, sets crop). */
  const img = (image, { ar, sizes = "100vw", eager = false, parallax = false, widths = [480, 800, 1200, 1600, 2200], alt } = {}) => {
    if (!image) return "";
    const srcset = isUnsplash(image.src) ? widths.map((w) => `${sized(image, w, ar)} ${w}w`).join(", ") : "";
    const dims = ar ? `width="1200" height="${Math.round(1200 / ar)}"` : "";
    return `<img src="${esc(sized(image, 1200, ar))}"${srcset ? ` srcset="${esc(srcset)}" sizes="${esc(sizes)}"` : ""} ${dims} alt="${esc(alt ?? image.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-fade${parallax ? ' data-parallax="0.05"' : ""}>`;
  };

  const settleImages = (scope = document) => {
    $$("img[data-fade]:not(.is-loaded)", scope).forEach((el) => {
      const done = () => el.classList.add("is-loaded");
      if (el.complete && el.naturalWidth) done();
      else { el.addEventListener("load", done, { once: true }); el.addEventListener("error", done, { once: true }); }
    });
  };

  const storyUrl = (s) => `story.html?s=${encodeURIComponent(s.slug)}`;
  const filmBySlug = (slug) => films.find((f) => f.slug === slug);
  const storyBySlug = (slug) => stories.find((s) => s.slug === slug);
  const chapterTimes = (s) => (s.chapters || []).map((c) => c.time).filter(Boolean);
  const dayRange = (s) => { const t = chapterTimes(s); return t.length ? `${t[0]}–${t[t.length - 1]}` : ""; };

  /* ---------------------------------------------------------------------------
     Studio details — hide anything left blank
     --------------------------------------------------------------------------- */
  const links = {
    instagram: studio.instagram,
    email: studio.email ? `mailto:${studio.email}` : "",
    whatsapp: studio.whatsapp ? `https://wa.me/${String(studio.whatsapp).replace(/\D/g, "")}` : "",
  };
  $$("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const href = links[key];
    const wrapper = el.closest("[data-optional]") || el;
    if (!href) { wrapper.hidden = true; return; }
    el.href = href;
    if (key !== "email") { el.target = "_blank"; el.rel = "noopener"; }
    if (el.hasAttribute("data-text")) el.textContent = key === "email" ? studio.email : key === "instagram" ? studio.instagramHandle : `+${studio.whatsapp}`;
  });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  if (IM.previewMode) $$("[data-preview-note]").forEach((el) => (el.hidden = false));

  /* ---------------------------------------------------------------------------
     Opening moment — brief, skippable, once per session, never blocks the header
     --------------------------------------------------------------------------- */
  const opening = $(".opening");
  if (opening && root.classList.contains("intro")) {
    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      opening.classList.add("is-leaving");
      try { sessionStorage.setItem("im-opened", "1"); } catch (e) {}
      setTimeout(() => { root.classList.remove("intro"); opening.remove(); startSpread(); }, 1100);
      ["wheel", "touchstart", "keydown"].forEach((t) => window.removeEventListener(t, end));
    };
    $(".opening__skip", opening)?.addEventListener("click", end);
    opening.addEventListener("click", end);
    ["wheel", "touchstart", "keydown"].forEach((t) => window.addEventListener(t, end, { passive: true }));
    setTimeout(end, 2300);
  } else opening?.remove();

  function startSpread() { $(".spread")?.classList.add("is-ready"); }

  /* ---------------------------------------------------------------------------
     Header
     --------------------------------------------------------------------------- */
  const header = $(".site-header");
  let lastY = window.scrollY;
  const updateHeader = () => {
    const y = window.scrollY;
    header.classList.toggle("is-solid", y > 30);
    if (!body.classList.contains("menu-open")) {
      if (y > 500 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 500) header.classList.remove("is-hidden");
    }
    lastY = y;
  };

  /* ---------------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------------- */
  const toggle = $(".menu-toggle");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    $(".menu-toggle__text", toggle).textContent = open ? "Close" : "Menu";
    menu.setAttribute("aria-hidden", String(!open));
    $$("a", menu).forEach((a) => (a.tabIndex = open ? 0 : -1));
    ["main", ".site-footer", ".dayline"].forEach((s) => { const el = $(s); if (el) el.inert = open; });
    if (open) setTimeout(() => $("a", menu)?.focus(), 250);
  };
  if (toggle && menu) {
    setMenu(false);
    toggle.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (!body.classList.contains("menu-open")) return;
      if (e.key === "Escape") { setMenu(false); toggle.focus(); }
      if (e.key === "Tab") {
        const f = [...$$("a, button", header).filter((el) => el.offsetParent), ...$$("a", menu)];
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", (m) => m.matches && setMenu(false));
  }

  /* ---------------------------------------------------------------------------
     Reveals
     --------------------------------------------------------------------------- */
  const io = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target._revealTarget || e.target).classList.add("is-in");
        io.unobserve(e.target);
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.01 })
    : null;
  const observeReveals = (scope = document) => $$("[data-reveal]:not(.is-in)", scope).forEach((el) => {
    if (!io) return el.classList.add("is-in");
    if (el.dataset.reveal === "develop") { // clip-path hides it from IO, so watch the wrapper
      const proxy = el.parentElement; proxy._revealTarget = el; io.observe(proxy);
    } else io.observe(el);
  });

  /* ---------------------------------------------------------------------------
     The day: page tone + chapter index + a clock that passes as you scroll
     --------------------------------------------------------------------------- */
  const toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  const fmt = (min) => `${pad(Math.floor(min / 60) % 24)}:${pad(Math.floor(min % 60))}`;
  let chapters = [];
  const pageTone = document.body.dataset.tone;
  let dayline = null;

  const buildDayline = () => {
    chapters = $$("[data-chapter]");
    if (chapters.length < 2) return;
    dayline = document.createElement("nav");
    dayline.className = "dayline";
    dayline.setAttribute("aria-label", "Chapters of the day");
    const items = chapters.filter((c) => c.dataset.index !== "false").map((c) =>
      `<li><a href="#${c.id}" data-for="${c.id}"><span class="slate slate--fg">${esc(c.dataset.time)}</span><span class="dayline__label">${esc(c.dataset.label)}</span></a></li>`).join("");
    dayline.innerHTML = `
      <span class="dayline__clock" aria-hidden="true">${esc(chapters[0].dataset.time)}</span>
      <button class="dayline__toggle" type="button" aria-expanded="false" aria-controls="dayline-panel"><i aria-hidden="true"></i><span class="dayline__now">${esc(chapters[0].dataset.time)} · ${esc(chapters[0].dataset.label)}</span><span class="visually-hidden">— show chapters</span></button>
      <div class="dayline__panel" id="dayline-panel"><ol><span class="dayline__fill" aria-hidden="true"></span>${items}</ol></div>`;
    body.appendChild(dayline);
    body.classList.add("has-dayline");
    const tgl = $(".dayline__toggle", dayline);
    const close = () => { dayline.classList.remove("is-open"); tgl.setAttribute("aria-expanded", "false"); };
    tgl.addEventListener("click", () => {
      const open = !dayline.classList.contains("is-open");
      dayline.classList.toggle("is-open", open);
      tgl.setAttribute("aria-expanded", String(open));
    });
    dayline.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    document.addEventListener("click", (e) => { if (!dayline.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dayline.classList.contains("is-open")) { close(); tgl.focus(); } });
  };

  const updateDay = () => {
    if (!chapters.length) return;
    const vh = window.innerHeight;
    const line = vh * 0.55;
    let idx = -1;
    chapters.forEach((c, i) => { if (c.getBoundingClientRect().top <= line) idx = i; });
    const beforeAll = idx < 0;
    if (beforeAll) idx = 0;
    const cur = chapters[idx];
    const tone = beforeAll ? pageTone : cur.dataset.tone;
    if (tone && body.dataset.tone !== tone) body.dataset.tone = tone;
    if (!dayline) return;

    // Clock: interpolate between this chapter's time and the next one's
    const r = cur.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)));
    const next = chapters[idx + 1];
    let t0 = toMin(cur.dataset.time), t1 = next ? toMin(next.dataset.time) : t0 + 30;
    if (t1 < t0) t1 += 24 * 60;
    const now = fmt(t0 + (t1 - t0) * prog);
    $(".dayline__clock", dayline).textContent = now;
    $(".dayline__now", dayline).textContent = `${now} · ${cur.dataset.label}`;

    const links = $$("a[data-for]", dayline);
    const activeId = [...chapters.slice(0, idx + 1)].reverse().find((c) => c.dataset.index !== "false")?.id;
    let activeLink = null;
    links.forEach((a, i) => {
      const on = a.dataset.for === activeId;
      a.classList.toggle("is-active", on);
      if (on) { a.setAttribute("aria-current", "step"); activeLink = i; } else a.removeAttribute("aria-current");
    });
    links.forEach((a, i) => a.classList.toggle("is-past", activeLink !== null && i < activeLink));
    const fill = $(".dayline__fill", dayline);
    if (fill && links.length > 1 && activeLink !== null) {
      const first = links[0].getBoundingClientRect(), last = links[links.length - 1].getBoundingClientRect();
      const span = last.top - first.top;
      const nextLink = links[activeLink + 1];
      const step = nextLink ? (nextLink.getBoundingClientRect().top - links[activeLink].getBoundingClientRect().top) * prog : 0;
      fill.style.height = `${Math.max(0, links[activeLink].getBoundingClientRect().top - first.top + step)}px`;
      fill.style.maxHeight = `${span}px`;
    }
    // Hide while the opening spread / cover fills the screen
    const hideUntil = $("[data-dayline-after]");
    const foot = $(".site-footer");
    const overFooter = foot ? foot.getBoundingClientRect().top < vh * 0.7 : false;
    dayline.classList.toggle("is-hidden", overFooter || (hideUntil ? hideUntil.getBoundingClientRect().bottom > vh * 0.6 : false));
  };

  /* ---------------------------------------------------------------------------
     Scroll loop (header, day, parallax)
     --------------------------------------------------------------------------- */
  const parallaxOn = !reduceMotion && window.matchMedia("(min-width: 761px)").matches;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateHeader();
      updateDay();
      if (parallaxOn) {
        const vh = window.innerHeight;
        $$("[data-parallax]").forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * -(parseFloat(el.dataset.parallax) || 0.05)).toFixed(1)}px, 0)`;
        });
      }
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------------------------------------------------------------------
     Film player
     --------------------------------------------------------------------------- */
  let dialog;
  const openFilm = (slug, trigger) => {
    const film = filmBySlug(slug);
    if (!film) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "film-dialog";
      dialog.setAttribute("aria-label", "Film player");
      dialog.innerHTML = `<button class="film-dialog__close" type="button"><span aria-hidden="true">×</span> Close</button><div class="film-dialog__stage"></div><div class="film-dialog__bar"></div>`;
      body.appendChild(dialog);
      $(".film-dialog__close", dialog).addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => { $(".film-dialog__stage", dialog).innerHTML = ""; dialog._trigger?.focus(); });
    }
    dialog._trigger = trigger;
    const stage = $(".film-dialog__stage", dialog);
    if (film.youtube) stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(film.youtube)}?rel=0" title="${esc(film.title)}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
    else if (film.vimeo) stage.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(film.vimeo)}?dnt=1" title="${esc(film.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    else if (film.file) stage.innerHTML = `<video controls playsinline preload="metadata" poster="${esc(sized(film.poster, 1600, 16 / 9))}"><source src="${esc(film.file)}"></video>`;
    else stage.innerHTML = `<div class="film-placeholder">
        <span class="slate" style="color:#b7ab9b">Reel ${esc(film.reel || "")} · film placeholder</span>
        <h3>${esc(film.title)}</h3>
        <p>${IM.previewMode ? `The film will play here. Add a YouTube or Vimeo ID, or a video file, to <code>films → "${esc(film.slug)}"</code> in <code>assets/js/content.js</code>.` : `This film isn't online yet. Ask us for a private link when you enquire.`}</p>
      </div>`;
    $(".film-dialog__bar", dialog).innerHTML = `<span class="slate">Reel ${esc(film.reel || "")} — ${esc(film.title)}</span><span class="slate">${esc(film.kind)} · ${esc(film.location || "")}</span>`;
    dialog.showModal();
    $(".film-dialog__close", dialog).focus();
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-film]");
    if (t) { e.preventDefault(); openFilm(t.dataset.film, t); }
  });

  const poster = (film, { ar, sizes = "100vw", titleTag = "span", big = true } = {}) => `
    <button class="poster poster--strip" type="button" data-film="${esc(film.slug)}" aria-label="Play film: ${esc(film.title)}"${ar ? ` style="aspect-ratio:${ar}"` : ""}>
      ${img(film.poster, { ar: ar || 16 / 9, sizes, alt: "" })}
      <span class="poster__slate"><span class="slate">Reel ${esc(film.reel || "")}</span><span class="slate">${esc(film.kind)} · ${esc(film.location || "")}</span></span>
      <span class="poster__play">${playIcon}</span>
      ${big ? `<span class="poster__title"><${titleTag} class="t">${esc(film.title)}</${titleTag}><span class="slate" style="color:rgba(251,246,236,.85)">Press play · sound on</span></span>` : ""}
    </button>`;

  /* ---------------------------------------------------------------------------
     Contact sheet — pick a frame, see it under the loupe
     --------------------------------------------------------------------------- */
  const markPath = "M12 14 C 60 -2, 170 2, 205 20 C 226 34, 224 112, 196 128 C 150 146, 40 142, 14 122 C -4 104, -2 40, 22 16";
  const sheetHTML = (block, chapterIdx, uid) => {
    const frames = block.frames || [];
    const first = frames[0];
    return `<section class="sheet" aria-label="${esc(block.label || "Contact sheet")}" data-sheet="${uid}" data-reveal>
      <div class="sheet__head"><span class="slate"><b>${esc(block.label || "Contact sheet")}</b></span><span class="slate">Roll ${pad(chapterIdx + 1)} · ${frames.length} frames · editor's selects</span></div>
      <figure class="sheet__loupe">
        <div class="frame">${img(first, { ar: 4 / 3, sizes: "(max-width: 760px) 100vw, 58vw" })}</div>
        <figcaption class="sheet__caption" aria-live="polite"><p><span class="slate" style="color:#b7ab9b">${pad(chapterIdx + 1)}A</span>&nbsp; ${esc(first.caption || "")}</p><span class="hand">${esc(first.note || "")}</span></figcaption>
      </figure>
      <div class="sheet__strip" role="toolbar" aria-label="Frames — use arrow keys to move between frames">
        ${frames.map((f, i) => `<button class="sheet__frame" type="button" data-i="${i}" aria-pressed="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-label="Frame ${pad(chapterIdx + 1)}${String.fromCharCode(65 + i)}: ${esc(f.caption || f.alt)}">
          <span class="thumb">${img(f, { ar: 3 / 2, sizes: "180px", widths: [240, 400], alt: "" })}</span>
          <span class="num">${pad(chapterIdx + 1)}${String.fromCharCode(65 + i)}</span>
          <svg class="mark" viewBox="0 0 220 140" preserveAspectRatio="none" aria-hidden="true"><path d="${markPath}"/></svg>
        </button>`).join("")}
      </div>
      <p class="sheet__hint">Choose a frame to look closer.</p>
    </section>`;
  };
  const sheetFrames = {};
  const initSheets = () => $$("[data-sheet]").forEach((sheet) => {
    const frames = sheetFrames[sheet.dataset.sheet] || [];
    const buttons = $$(".sheet__frame", sheet);
    const loupeImg = () => $(".sheet__loupe img", sheet);
    const cap = $(".sheet__caption", sheet);
    const chapterNo = sheet.dataset.sheet.split("-")[1];
    const select = (i, focus) => {
      const f = frames[i];
      if (!f) return;
      buttons.forEach((b, k) => { b.setAttribute("aria-pressed", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (focus) buttons[i].focus();
      const old = loupeImg();
      const swap = () => {
        const wrap = document.createElement("div");
        wrap.innerHTML = img(f, { ar: 4 / 3, sizes: "(max-width: 760px) 100vw, 58vw" });
        const n = wrap.firstElementChild;
        n.classList.add("is-swapping");
        old.replaceWith(n);
        const show = () => requestAnimationFrame(() => { n.classList.add("is-loaded"); n.classList.remove("is-swapping"); });
        if (n.complete) show(); else { n.addEventListener("load", show, { once: true }); n.addEventListener("error", show, { once: true }); }
      };
      if (reduceMotion) swap(); else { old.classList.add("is-swapping"); setTimeout(swap, 220); }
      cap.innerHTML = `<p><span class="slate" style="color:#b7ab9b">${chapterNo}${String.fromCharCode(65 + i)}</span>&nbsp; ${esc(f.caption || "")}</p><span class="hand">${esc(f.note || "")}</span>`;
    };
    buttons.forEach((b, i) => b.addEventListener("click", () => select(i)));
    $(".sheet__strip", sheet).addEventListener("keydown", (e) => {
      const cur = buttons.findIndex((b) => b === document.activeElement);
      if (cur < 0) return;
      const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key in map) { e.preventDefault(); select((cur + map[e.key] + buttons.length) % buttons.length, true); }
      if (e.key === "Home") { e.preventDefault(); select(0, true); }
      if (e.key === "End") { e.preventDefault(); select(buttons.length - 1, true); }
    });
  });

  /* ---------------------------------------------------------------------------
     Story compositions (Home + Stories)
     --------------------------------------------------------------------------- */
  const comp = (s, n) => {
    const url = storyUrl(s);
    const no = `<span class="slate comp__no">Story ${pad(n)} · ${esc(s.location)} · ${esc(s.season)}</span>`;
    const title = `<h3 class="comp__title"><a href="${url}">${esc(s.title)}</a></h3>`;
    const meta = `<div class="comp__meta"><span class="slate">${esc(s.celebrations)}</span><span class="slate">${esc(dayRange(s))}</span></div>`;
    const intro = `<p class="comp__intro">${esc(s.intro)}</p>`;
    const cta = `<a class="link" href="${url}">Open the story ${arrow}</a>`;
    const note = s.note ? `<span class="hand comp__note" aria-hidden="true">${esc(s.note)}</span>` : "";
    const text = `<div class="comp__text">${no}${title}${intro}${meta}${cta}</div>`;
    const kind = s.composition || "spread";
    const p = s.preview || [];
    if (kind === "trio") return `<article class="comp comp--trio" data-reveal>${note}${text}
        <a class="comp__img" href="${url}" tabindex="-1" aria-hidden="true"><div class="frame">${img(s.cover, { ar: 4 / 5, sizes: "(max-width: 860px) 100vw, 40vw", alt: "" })}</div></a>
        ${p[0] ? `<div class="comp__t1"><div class="frame">${img(p[0], { ar: 1, sizes: "25vw", widths: [400, 800] })}</div></div>` : ""}
        ${p[1] ? `<div class="comp__t2"><div class="frame">${img(p[1], { ar: 3 / 4, sizes: "25vw", widths: [400, 800] })}</div></div>` : ""}
      </article>`;
    if (kind === "tall") return `<article class="comp comp--tall" data-reveal><span class="comp__big" aria-hidden="true">${pad(n)}</span>${text}
        <a class="comp__img" href="${url}" tabindex="-1" aria-hidden="true"><div class="frame">${img(s.cover, { ar: 2 / 3, sizes: "(max-width: 860px) 100vw, 33vw", alt: "" })}</div></a>${note}
      </article>`;
    if (kind === "bleed") return `<article class="comp comp--bleed" data-reveal>
        <a class="comp__img" href="${url}" tabindex="-1" aria-hidden="true"><div class="frame">${img(s.cover, { ar: 21 / 9, sizes: "100vw", parallax: true, alt: "" })}</div></a>${text}
      </article>`;
    return `<article class="comp comp--spread" data-reveal>${note}
        <a class="comp__img" href="${url}" tabindex="-1" aria-hidden="true"><div class="frame">${img(s.cover, { ar: 3 / 2, sizes: "(max-width: 860px) 100vw, 66vw", alt: "" })}</div></a>
        <div class="comp__text">${p[0] ? `<div class="comp__small" style="margin-bottom:1.5rem;max-width:60%"><div class="frame">${img(p[0], { ar: 4 / 5, sizes: "20vw", widths: [400, 800] })}</div></div>` : ""}${no}${title}${intro}${meta}${cta}</div>
      </article>`;
  };

  /* ---------------------------------------------------------------------------
     Page renderers
     --------------------------------------------------------------------------- */
  const renderers = {
    home() {
      const h = IM.home || {};
      const main = $("#spread-image");
      if (main && h.opening) main.innerHTML = img(h.opening, { ar: 4 / 5, eager: true, sizes: "(max-width: 900px) 100vw, 58vw", widths: [600, 900, 1200, 1600, 2000] });
      const det = $("#spread-detail");
      if (det && h.detail) det.innerHTML = img(h.detail, { ar: 4 / 5, sizes: "250px", widths: [300, 500] });
      if (!root.classList.contains("intro")) requestAnimationFrame(() => requestAnimationFrame(startSpread));

      const journal = $("#journal");
      if (journal) journal.innerHTML = stories.filter((s) => s.featured).slice(0, 4).map((s) => comp(s, stories.indexOf(s) + 1)).join("");

      const film = films.find((f) => f.featured) || films[0];
      const fm = $("#film-moment");
      if (fm && film) {
        fm.innerHTML = poster(film, { ar: null, sizes: "100vw" });
        $("#film-moment-desc").textContent = film.description;
        const story = film.story && storyBySlug(film.story);
        const fl = $("#film-moment-story");
        if (story) fl.href = storyUrl(story); else fl.hidden = true;
      }

      (h.approach || []).forEach((im, i) => {
        const slot = $(`#approach-${i}`);
        if (slot) slot.innerHTML = img(im, { ar: 4 / 5, sizes: "(max-width: 760px) 100vw, 30vw" });
      });
      const c = $("#closing-image");
      if (c && h.closing) c.innerHTML = img(h.closing, { ar: 3 / 4, sizes: "30vw" });
    },

    stories() {
      const list = $("#contents");
      list.innerHTML = stories.map((s, i) => `
        <li><a href="${storyUrl(s)}" data-preview="${i}">
          <span class="contents__thumb" aria-hidden="true">${img(s.cover, { ar: 1, sizes: "64px", widths: [160], alt: "" })}</span>
          <span class="slate">No. ${pad(i + 1)}</span>
          <span class="contents__title">${esc(s.title)}</span>
          <span class="slate">${esc(s.location)} · ${esc(s.season)}</span>
          <span class="slate">${(s.chapters || []).map((c) => esc(c.title)).join(" · ")}</span>
          <span class="contents__arrow" aria-hidden="true">→</span>
        </a></li>`).join("");
      // Floating preview on pointer devices
      const pv = $("#contents-preview");
      if (pv && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        list.addEventListener("pointermove", (e) => { pv.style.left = `${e.clientX + 150}px`; pv.style.top = `${e.clientY}px`; });
        list.addEventListener("pointerover", (e) => {
          const a = e.target.closest("[data-preview]");
          if (!a) return;
          const s = stories[+a.dataset.preview];
          pv.innerHTML = img(s.cover, { ar: 4 / 5, sizes: "240px", widths: [480], alt: "" });
          settleImages(pv);
          pv.classList.add("is-on");
        });
        list.addEventListener("pointerleave", () => pv.classList.remove("is-on"));
      }
      $("#journal").innerHTML = stories.map((s, i) => comp(s, i + 1)).join("");
    },

    story() {
      const slug = new URLSearchParams(location.search).get("s");
      const idx = Math.max(0, stories.findIndex((s) => s.slug === slug));
      const s = stories[idx];
      if (!s) return;
      if (stories[idx].slug !== slug) history.replaceState(null, "", storyUrl(s));
      document.title = `${s.title} — a wedding story · Inciting Minds`;
      $('meta[name="description"]')?.setAttribute("content", `${s.intro} A wedding story by Inciting Minds, ${s.location}.`);
      const film = s.film ? filmBySlug(s.film) : null;
      const next = stories[(idx + 1) % stories.length];

      const blockHTML = (b, ci, bi) => {
        const capHTML = (im, n) => `<figcaption class="cap"><span class="slate">${pad(ci + 1)}.${pad(n)}</span><span>${esc(im.caption || "")}</span>${im.note ? `<span class="hand">${esc(im.note)}</span>` : ""}</figcaption>`;
        if (b.type === "image") {
          const ar = { bleed: 16 / 9, wide: 3 / 2, left: 4 / 5, right: 4 / 5, detail: 1 }[b.layout] || 3 / 2;
          const sizes = /bleed|wide/.test(b.layout) ? "100vw" : "(max-width: 700px) 100vw, 50vw";
          return `<figure class="b-${b.layout || "wide"}"><div class="frame" data-reveal="develop">${img(b.image, { ar, sizes, parallax: b.layout === "bleed" })}</div>${capHTML(b.image, bi + 1)}</figure>`;
        }
        if (b.type === "pair") return `<div class="b-pair">${b.images.map((im, k) => `<figure><div class="frame" data-reveal="develop" style="--d:${k * 0.12}s">${img(im, { ar: k ? 3 / 4 : 4 / 5, sizes: "(max-width: 700px) 100vw, 55vw" })}</div>${capHTML(im, bi + 1 + k)}</figure>`).join("")}</div>`;
        if (b.type === "sheet") { const uid = `sheet-${pad(ci + 1)}-${bi}`; sheetFrames[uid] = b.frames; return sheetHTML(b, ci, uid); }
        if (b.type === "text") return `<p class="b-text" data-reveal>${esc(b.text)}</p>`;
        if (b.type === "film" && film) return `<div class="b-film" id="film" data-reveal><div class="frame" style="background:none">${poster(film, { ar: null })}</div><div class="cap"><span class="slate">The film</span><span>${esc(film.description)}</span></div></div>`;
        return "";
      };

      const chaptersHTML = (s.chapters || []).map((c, ci) => `
        <section class="chapter wrap" id="${esc(c.id)}" data-chapter data-time="${esc(c.time)}" data-label="${esc(c.title)}" data-tone="${esc(c.tone || "day")}" aria-labelledby="ch-${esc(c.id)}">
          <header class="chapter-head" data-reveal>
            <span class="chapter-head__time" aria-hidden="true">${esc(c.time)}</span>
            <div class="chapter-head__title"><span class="slate">Chapter ${pad(ci + 1)} of ${pad(s.chapters.length)} · ${esc(c.time)}</span><h2 class="h2" id="ch-${esc(c.id)}">${esc(c.title)}</h2></div>
            <div class="chapter-head__aside"><p>${esc(c.text || "")}</p>${c.note ? `<span class="hand">${esc(c.note)}</span>` : ""}</div>
          </header>
          <div class="blocks">${(c.blocks || []).map((b, bi) => blockHTML(b, ci, bi)).join("")}</div>
        </section>`).join("");

      const hasFilmBlock = (s.chapters || []).some((c) => (c.blocks || []).some((b) => b.type === "film"));
      const firstTone = s.chapters?.[0]?.tone || "dawn";
      $("#story-root").innerHTML = `
        <section class="cover" data-dayline-after aria-labelledby="story-title">
          <div class="cover__media">${img(s.cover, { ar: 16 / 9, eager: true, widths: [800, 1200, 1600, 2200, 2800] })}</div>
          <a class="link cover__back" href="stories.html"><span aria-hidden="true">←</span> All stories</a>
          ${IM.previewMode ? `<span class="slate cover__tag">Sample story · placeholder images</span>` : ""}
          <div class="cover__card">
            <span class="slate">Story No. ${pad(idx + 1)} · ${esc(s.location)}, ${esc(s.region)} · ${esc(s.season)}</span>
            <h1 id="story-title">${esc(s.title)}</h1>
            <p class="muted" style="margin:0">${esc(s.couple)} · ${esc(s.venue || s.location)}</p>
          </div>
        </section>
        <section class="wrap story-intro" data-chapter data-index="false" id="intro" data-time="${esc(s.chapters?.[0]?.time || "07:00")}" data-label="Prologue" data-tone="${esc(firstTone)}">
          <div class="story-intro__lede" data-reveal><p class="lede">${esc(s.intro)}</p></div>
          <dl data-reveal style="--d:.1s">
            <div><dt class="slate">Couple</dt><dd>${esc(s.couple)}</dd></div>
            <div><dt class="slate">Place</dt><dd>${esc(s.venue || s.location)}</dd></div>
            <div><dt class="slate">Celebrations</dt><dd>${esc(s.celebrations)}</dd></div>
            <div><dt class="slate">Coverage</dt><dd>${esc(s.coverage)}</dd></div>
          </dl>
          <nav class="toc" aria-label="Chapters in this story">
            ${(s.chapters || []).map((c) => `<a href="#${esc(c.id)}"><span class="slate">${esc(c.time)}</span>${esc(c.title)}</a>`).join("")}
            ${film && hasFilmBlock ? `<a href="#film"><span class="slate">Reel ${esc(film.reel)}</span>The film</a>` : ""}
          </nav>
        </section>
        ${chaptersHTML}
        ${film && !hasFilmBlock ? `<section class="chapter wrap" id="film-chapter"><div class="b-film" id="film">${poster(film, { ar: null })}</div></section>` : ""}
        <a class="next wrap" href="${storyUrl(next)}">
          <div class="next__inner">
            <div><span class="slate">Next story · No. ${pad(stories.indexOf(next) + 1)} · ${esc(next.location)}</span><h2>${esc(next.title)} ${arrow}</h2></div>
            <div class="frame">${img(next.cover, { ar: 4 / 5, sizes: "300px", widths: [320, 640], alt: "" })}</div>
          </div>
        </a>`;
      body.dataset.tone = firstTone;
      requestAnimationFrame(() => requestAnimationFrame(() => $(".cover")?.classList.add("is-ready")));
    },

    films() {
      const featured = films.find((f) => f.featured) || films[0];
      const fs = $("#films-featured");
      if (fs && featured) {
        fs.innerHTML = poster(featured, { ar: null });
        $("#films-featured-desc").textContent = featured.description;
      }
      const reels = $("#reels");
      if (reels) reels.innerHTML = films.filter((f) => f !== featured).map((f, i) => {
        const story = f.story && storyBySlug(f.story);
        return `<article class="reel" data-reveal style="--d:${(i % 2) * 0.08}s">
          ${poster(f, { ar: null, big: false, sizes: "(max-width: 760px) 100vw, 50vw" })}
          <div class="reel__meta"><span class="slate">Reel ${esc(f.reel)} · ${esc(f.kind)}</span><span class="slate">${esc(f.location || "")}</span></div>
          <h3>${esc(f.title)}</h3><p>${esc(f.description)}</p>
          ${story ? `<a class="link" href="${storyUrl(story)}">See the story ${arrow}</a>` : ""}
        </article>`;
      }).join("");
    },

    about() {
      const p = $("#about-portrait");
      if (p && IM.about?.portrait) { p.className = "frame"; p.innerHTML = img(IM.about.portrait, { ar: 4 / 5, sizes: "40vw" }); }
      const f = $("#about-frame");
      if (f && IM.about?.frame) f.innerHTML = img(IM.about.frame, { ar: 3 / 4, sizes: "20vw" });
    },

    contact() {
      const c = $("#contact-image");
      if (c && IM.contact?.image) c.innerHTML = img(IM.contact.image, { ar: 4 / 5, sizes: "30vw" });
      initForm();
    },
  };

  /* ---------------------------------------------------------------------------
     Enquiry form
     --------------------------------------------------------------------------- */
  function initForm() {
    const form = $("#enquiry-form");
    if (!form) return;
    const date = $("#f-date"), tbc = $("#f-date-tbc"), approx = $("#f-approx-wrap");
    date.min = new Date().toISOString().slice(0, 10);
    const setError = (input, msg) => {
      const err = $(`#${input.id}-error`);
      if (err) err.textContent = msg;
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    };
    const syncDate = () => {
      date.disabled = tbc.checked;
      if (tbc.checked) { date.value = ""; setError(date, ""); }
      approx.hidden = !tbc.checked;
    };
    tbc.addEventListener("change", syncDate);
    syncDate();

    const rules = [
      ["f-name", (v) => (v.trim().length < 2 ? "Please tell us your name." : "")],
      ["f-email", (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : "")],
      ["f-phone", (v) => (v.replace(/\D/g, "").length < 8 ? "Please add a phone or WhatsApp number we can reach you on." : "")],
      ["f-date", (v) => (!tbc.checked && !v ? "Choose your wedding date, or tick “Not confirmed yet”." : "")],
      ["f-city", (v) => (v.trim().length < 2 ? "Let us know the city or venue." : "")],
    ];
    const validate = () => {
      let first = null;
      rules.forEach(([id, test]) => { const el = $(`#${id}`); const m = test(el.value); setError(el, m); if (m && !first) first = el; });
      const radios = $$('input[name="looking_for"]', form);
      const cov = radios.some((r) => r.checked) ? "" : "Choose what you're looking for.";
      $("#looking-error").textContent = cov;
      if (cov && !first) first = radios[0];
      const consent = $("#f-consent");
      setError(consent, consent.checked ? "" : "Please confirm we can contact you about your enquiry.");
      if (!consent.checked && !first) first = consent;
      return first;
    };
    form.addEventListener("input", (e) => {
      const el = e.target;
      if (el.getAttribute("aria-invalid") === "true") { const r = rules.find(([id]) => id === el.id); if (r) setError(el, r[1](el.value)); }
    });
    form.addEventListener("change", (e) => {
      if (e.target.name === "looking_for") $("#looking-error").textContent = "";
      if (e.target.id === "f-consent" && e.target.checked) setError(e.target, "");
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $("#form-status");
      status.textContent = "";
      const bad = validate();
      if (bad) { bad.focus(); return; }
      const data = new FormData(form);
      const endpoint = (IM.form && IM.form.endpoint) || "";
      const btn = $('button[type="submit"]', form);
      if (!endpoint) {
        // PREVIEW MODE — no form service connected (see IM.form.endpoint in content.js).
        // Nothing is sent; the success state says so plainly.
        return showDone(data, false);
      }
      btn.disabled = true; $(".btn__text", btn).textContent = "Sending…";
      try {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        showDone(data, true);
      } catch (err) {
        status.textContent = "Sorry — your enquiry couldn't be sent just now. Please try again, or message us on Instagram.";
        btn.disabled = false; $(".btn__text", btn).textContent = "Send enquiry";
      }
    });

    function showDone(data, delivered) {
      const first = String(data.get("name") || "").trim().split(/\s+/)[0];
      const d = data.get("date");
      const when = d ? new Date(`${d}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : (String(data.get("approximate_date") || "").trim() || "Date to be confirmed");
      const where = String(data.get("city") || "").trim();
      const ig = studio.instagram ? `<a class="btn" href="${esc(studio.instagram)}" target="_blank" rel="noopener">Message us on Instagram ${arrow}</a>` : "";
      const mail = studio.email ? `<a class="btn btn--ghost" href="mailto:${esc(studio.email)}">Email the studio</a>` : "";
      const box = document.createElement("div");
      box.className = "done"; box.tabIndex = -1; box.setAttribute("role", "status");
      box.innerHTML = `
        <span class="slate">${delivered ? "Enquiry sent" : "Your page is drafted"}</span>
        <div class="done__chapter">
          <span class="slate">A new chapter · ${esc(when)} · ${esc(where)}</span>
          <h2>${first ? `${esc(first)}'s` : "Your"} <em>wedding day</em></h2>
          <span class="hand">${esc(String(data.get("looking_for") || ""))}</span>
        </div>
        ${delivered
          ? `<p>Thank you — we've received your enquiry and will reply soon with availability and next steps.</p>
             <div class="done__actions"><a class="btn" href="stories.html">Keep reading the stories ${arrow}</a></div>`
          : `<p class="notice"><strong>This enquiry has not been sent.</strong> Online enquiries aren't connected yet, so the studio hasn't received these details. To reach Inciting Minds today, please send a message directly.</p>
             <div class="done__actions">${ig}${mail}<button class="btn btn--ghost" type="button" data-edit>Back to the form</button></div>`}`;
      form.hidden = true;
      form.after(box);
      box.focus();
      box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      $("[data-edit]", box)?.addEventListener("click", () => { box.remove(); form.hidden = false; $("#f-name").focus(); });
    }
  }

  /* ---------------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------------- */
  renderers[page]?.();
  buildDayline();
  initSheets();
  settleImages();
  observeReveals();
  updateHeader();
  onScroll();
})();
