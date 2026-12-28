/* =============================================================================
   INCITING MINDS — SITE SCRIPT
   No dependencies. Content comes from /assets/js/content.js (window.IM).
   ============================================================================= */
(() => {
  "use strict";

  const IM = window.IM || {};
  const doc = document.documentElement;
  const body = document.body;
  const page = body.dataset.page;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------------- */
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const isUnsplash = (src) => /images\.unsplash\.com/.test(src);

  /** Build a sized URL. Unsplash URLs are resized/cropped on their CDN; local files are returned as-is. */
  const sized = (src, w, ar) => {
    if (!isUnsplash(src)) return src;
    const h = ar ? `&h=${Math.round(w / ar)}` : "";
    return `${src}?auto=format&fit=crop&crop=faces,entropy&w=${w}${h}&q=72`;
  };

  /**
   * Responsive <img>. `ar` (width/height) sets crop + reserves space (no layout shift).
   * opts: { ar, sizes, eager, parallax, widths, cls }
   */
  const img = (image, opts = {}) => {
    if (!image) return "";
    const { ar, sizes = "100vw", eager = false, parallax = false, widths = [480, 800, 1200, 1600, 2200], cls = "" } = opts;
    const srcset = isUnsplash(image.src) ? widths.map((w) => `${sized(image.src, w, ar)} ${w}w`).join(", ") : "";
    const base = sized(image.src, 1200, ar);
    const dims = ar ? `width="1200" height="${Math.round(1200 / ar)}"` : "";
    return `<img src="${esc(base)}"${srcset ? ` srcset="${esc(srcset)}" sizes="${esc(sizes)}"` : ""} ${dims}
      alt="${esc(image.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-fade
      ${parallax ? 'data-parallax="0.06"' : ""} class="${cls}">`;
  };

  /** Fade images in once loaded (handles cached images too). */
  const settleImages = (root = document) => {
    $$("img[data-fade]:not(.is-loaded)", root).forEach((el) => {
      const done = () => el.classList.add("is-loaded");
      if (el.complete && el.naturalWidth) done();
      else {
        el.addEventListener("load", done, { once: true });
        el.addEventListener("error", done, { once: true });
      }
    });
  };

  const pad = (n) => String(n).padStart(2, "0");
  const storyUrl = (s) => `story.html?s=${encodeURIComponent(s.slug)}`;
  const arrow = '<span class="arrow" aria-hidden="true">→</span>';
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17l15-8.5z" fill="currentColor"/></svg>';

  /* ---------------------------------------------------------------------------
     Studio details (footer, contact) — hide anything left blank
     --------------------------------------------------------------------------- */
  const studio = IM.studio || {};
  const links = {
    instagram: studio.instagram,
    email: studio.email ? `mailto:${studio.email}` : "",
    whatsapp: studio.whatsapp ? `https://wa.me/${studio.whatsapp.replace(/\D/g, "")}` : "",
  };
  $$("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const href = links[key];
    const wrapper = el.closest("[data-optional]") || el;
    if (!href) { wrapper.hidden = true; return; }
    el.href = href;
    if (key !== "email") { el.target = "_blank"; el.rel = "noopener"; }
    if (el.hasAttribute("data-text")) {
      el.textContent = key === "email" ? studio.email : key === "instagram" ? studio.instagramHandle : `+${studio.whatsapp}`;
    }
  });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------------------------------------------------------------------------
     Header: solid on scroll, hide on scroll down, show on scroll up
     --------------------------------------------------------------------------- */
  const header = $(".site-header");
  let lastY = window.scrollY;
  const updateHeader = () => {
    const y = window.scrollY;
    const hasHero = body.classList.contains("has-hero");
    header.classList.toggle("is-solid", !hasHero || y > 40);
    if (!body.classList.contains("menu-open")) {
      header.classList.toggle("is-hidden", y > 480 && y > lastY + 4);
      if (y < lastY - 4 || y < 480) header.classList.remove("is-hidden");
    }
    lastY = y;
  };

  /* ---------------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------------- */
  const toggle = $(".menu-toggle");
  const menu = $("#mobile-menu");
  const main = $("main");
  const setMenu = (open) => {
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    $(".menu-toggle__text", toggle).textContent = open ? "Close" : "Menu";
    menu.setAttribute("aria-hidden", String(!open));
    $$("a", menu).forEach((a) => (a.tabIndex = open ? 0 : -1));
    if (main) main.inert = open;
    const footer = $(".site-footer");
    if (footer) footer.inert = open;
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
        // Keep focus inside header + menu while open
        const f = [...$$("a, button", header).filter((el) => el.offsetParent), ...$$("a", menu)];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", (m) => m.matches && setMenu(false));
  }

  /* ---------------------------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------------------------- */
  const revealObserver = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target._revealTarget || e.target).classList.add("is-in");
            revealObserver.unobserve(e.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 })
    : null;
  const observeReveals = (root = document) => {
    $$("[data-reveal]:not(.is-in)", root).forEach((el) => {
      if (!revealObserver) return el.classList.add("is-in");
      // Clip-path "mask" reveals are invisible to IntersectionObserver, so watch a wrapper instead.
      if (el.dataset.reveal === "mask") {
        const proxy = el.parentElement;
        proxy._revealTarget = el;
        revealObserver.observe(proxy);
      } else revealObserver.observe(el);
    });
  };

  /* ---------------------------------------------------------------------------
     Scroll-linked effects (parallax + dark CTA), one rAF loop
     --------------------------------------------------------------------------- */
  const parallaxOn = !reduceMotion && window.matchMedia("(min-width: 761px)").matches;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateHeader();
      const vh = window.innerHeight;

      if (parallaxOn) {
        $$("[data-parallax]").forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const speed = parseFloat(el.dataset.parallax) || 0.06;
          const offset = (r.top + r.height / 2 - vh / 2) * -speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
        const heroMedia = $(".hero .hero__media, .story-hero .hero__media");
        if (heroMedia && window.scrollY < vh * 1.2) heroMedia.style.transform = `translate3d(0, ${(window.scrollY * 0.22).toFixed(1)}px, 0)`;
      }

      // Darken the page as the enquiry section arrives
      const dark = $("[data-dark-trigger]");
      if (dark) body.classList.toggle("is-dark", dark.getBoundingClientRect().top < vh * 0.6);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------------------------------------------------------------------
     Film player dialog
     --------------------------------------------------------------------------- */
  let dialog;
  const filmBySlug = (slug) => (IM.films || []).find((f) => f.slug === slug);
  const openFilm = (slug, trigger) => {
    const film = filmBySlug(slug);
    if (!film) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "film-dialog";
      dialog.setAttribute("aria-label", "Film player");
      dialog.innerHTML = `<button class="film-dialog__close" type="button"><span aria-hidden="true">×</span> Close</button>
        <div class="film-dialog__stage"></div><div class="film-dialog__bar"></div>`;
      document.body.appendChild(dialog);
      $(".film-dialog__close", dialog).addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => {
        $(".film-dialog__stage", dialog).innerHTML = ""; // stops playback
        dialog._trigger?.focus();
      });
    }
    dialog._trigger = trigger;
    const stage = $(".film-dialog__stage", dialog);
    if (film.youtube) {
      stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(film.youtube)}?rel=0&modestbranding=1" title="${esc(film.title)}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
    } else if (film.vimeo) {
      stage.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(film.vimeo)}?dnt=1" title="${esc(film.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else if (film.file) {
      stage.innerHTML = `<video controls playsinline preload="metadata" poster="${esc(sized(film.poster.src, 1600, 16 / 9))}"><source src="${esc(film.file)}"></video>`;
    } else {
      // PLACEHOLDER state — shown until a real film is added in content.js
      stage.innerHTML = `<div class="film-placeholder">
        <span class="label" style="color:#b3aa9d">Film placeholder</span>
        <h3>${esc(film.title)}</h3>
        <p>This is where the film will play. Add a YouTube or Vimeo ID, or a video file path,
        to <code>films → "${esc(film.slug)}"</code> in <code>assets/js/content.js</code>.</p>
      </div>`;
    }
    $(".film-dialog__bar", dialog).innerHTML = `<span>${esc(film.title)} — ${esc(film.kind)}</span><span>${esc(film.location || "")}</span>`;
    dialog.showModal();
    $(".film-dialog__close", dialog).focus();
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-film]");
    if (t) { e.preventDefault(); openFilm(t.dataset.film, t); }
  });

  const posterHTML = (film, { ar = 2.39, big = false, sizes = "100vw" } = {}) => `
    <button class="poster" type="button" data-film="${esc(film.slug)}" aria-label="Play film: ${esc(film.title)}" style="aspect-ratio:${ar}">
      ${img(film.poster, { ar, sizes })}
      ${big ? `<span class="poster__corner"><span class="label">${esc(film.kind)}</span><span class="label">${esc(film.location || "")}</span></span>` : ""}
      <span class="poster__play">${playIcon}</span>
      ${big ? `<span class="poster__titles"><span class="poster__title">${esc(film.title)}</span><span class="label" style="color:rgba(250,247,241,.85)">Play film</span></span>` : ""}
    </button>`;

  /* ---------------------------------------------------------------------------
     Story cards
     --------------------------------------------------------------------------- */
  const stories = IM.stories || [];
  const storyCard = (s, i, { ar = 4 / 5, thumbs = false, sizes = "(max-width: 760px) 100vw, 50vw" } = {}) => `
    <a class="story-card" href="${storyUrl(s)}" data-category="${esc(s.category)}" data-reveal style="--d:${(i % 2) * 0.08}s">
      <div class="frame" style="aspect-ratio:${ar}">
        ${img(s.cover, { ar, sizes, parallax: false })}
        <span class="story-card__view">View story ${arrow}</span>
      </div>
      ${thumbs ? `<div class="story-card__thumbs" aria-hidden="true">${s.images.slice(0, 3).map((im) => `<div class="frame">${img(im, { ar: 1, sizes: "15vw", widths: [240, 400] }).replace(/alt="[^"]*"/, 'alt=""')}</div>`).join("")}</div>` : ""}
      <div class="story-card__meta">
        <span class="label">No. ${pad(stories.indexOf(s) + 1)} — ${esc(s.location)}</span>
        <span class="label">${esc(s.season || "")}</span>
      </div>
      <h3 class="story-card__title">${esc(s.title)}</h3>
    </a>`;

  /* ---------------------------------------------------------------------------
     Page renderers
     --------------------------------------------------------------------------- */
  const renderers = {
    home() {
      const hero = $(".hero");
      const media = $("#hero-media");
      if (media && IM.hero) {
        const { desktop, mobile } = IM.hero;
        media.innerHTML = `<picture>
          <source media="(max-width: 700px)" srcset="${[480, 800, 1200].map((w) => `${sized(mobile.src, w, 9 / 16)} ${w}w`).join(", ")}" sizes="100vw">
          ${img(desktop, { ar: 16 / 9, eager: true, widths: [800, 1200, 1600, 2200, 2800] })}
        </picture>`;
        const im = $("img", media);
        const ready = () => hero.classList.add("is-ready");
        if (reduceMotion) { hero.classList.add("is-static"); ready(); }
        else {
          if (im.complete) requestAnimationFrame(ready);
          else { im.addEventListener("load", ready, { once: true }); im.addEventListener("error", ready, { once: true }); }
          setTimeout(ready, 1600); // never wait long for the reveal
        }
      }

      const intro = IM.home?.intro || [];
      const a = $("#intro-a"), b = $("#intro-b");
      if (a && intro[0]) a.innerHTML = img(intro[0], { ar: 4 / 5, sizes: "(max-width: 760px) 75vw, 40vw", parallax: true });
      if (b && intro[1]) b.innerHTML = img(intro[1], { ar: 3 / 2, sizes: "(max-width: 760px) 75vw, 50vw", parallax: true });

      const featured = $("#featured-stories");
      if (featured) {
        const list = stories.filter((s) => s.featured).slice(0, 4);
        const ratios = [4 / 5, 2 / 3, 4 / 5, 3 / 2];
        featured.innerHTML = list.map((s, i) => storyCard(s, i, { ar: ratios[i % 4] })).join("");
      }

      const filmSlot = $("#featured-film");
      const film = (IM.films || []).find((f) => f.featured) || (IM.films || [])[0];
      if (filmSlot && film) {
        filmSlot.innerHTML = posterHTML(film, { ar: 2.39, big: true });
        $("#featured-film-desc").textContent = film.description;
      }

      const stack = $("#seeing-stack");
      if (stack) {
        stack.innerHTML = (IM.home?.seeing || []).map((im, i) => img(im, { ar: 4 / 5, sizes: "(max-width: 860px) 100vw, 40vw" }).replace("<img ", `<img data-i="${i}" `)).join("");
        const imgs = $$("img", stack);
        const items = $$(".seeing__item");
        const activate = (i) => {
          items.forEach((el, k) => el.classList.toggle("is-active", k === i));
          imgs.forEach((el, k) => el.classList.toggle("is-active", k === Math.min(i, imgs.length - 1)));
        };
        activate(0);
        if ("IntersectionObserver" in window) {
          const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => e.isIntersecting && activate(items.indexOf(e.target)));
          }, { rootMargin: "-45% 0px -45% 0px" });
          items.forEach((el) => io.observe(el));
        }
      }
    },

    stories() {
      const list = $("#stories-list");
      const filters = $("#filters");
      if (!list) return;
      list.innerHTML = stories.map((s, i) => storyCard(s, i, { ar: 4 / 5, thumbs: true })).join("");

      const cats = [
        ["all", "All stories"],
        ["ahmedabad", "Ahmedabad"],
        ["gujarat", "Across Gujarat"],
        ["destination", "Destination"],
        ["pre-wedding", "Pre-wedding"],
      ].filter(([k]) => k === "all" || stories.some((s) => s.category === k));
      const count = (k) => (k === "all" ? stories.length : stories.filter((s) => s.category === k).length);
      filters.innerHTML = cats.map(([k, label], i) =>
        `<button class="chip" type="button" data-filter="${k}" aria-pressed="${i === 0}">${label}<sup>${count(k)}</sup></button>`).join("");

      const status = $("#filter-status");
      const stagger = () => $$(".story-card", list).filter((c) => !c.hidden).forEach((c, i) => c.classList.toggle("is-offset", i % 2 === 1));
      stagger();
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        const k = btn.dataset.filter;
        $$("[data-filter]", filters).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        const cards = $$(".story-card", list);
        cards.forEach((c) => c.classList.add("is-hiding"));
        setTimeout(() => {
          cards.forEach((c) => { c.hidden = !(k === "all" || c.dataset.category === k); });
          stagger();
          requestAnimationFrame(() => cards.forEach((c) => { c.classList.remove("is-hiding"); c.classList.add("is-in"); }));
          status.textContent = `Showing ${count(k)} ${count(k) === 1 ? "story" : "stories"}`;
        }, reduceMotion ? 0 : 260);
      });
    },

    story() {
      const root = $("#story-root");
      const slug = new URLSearchParams(location.search).get("s");
      const idx = Math.max(0, stories.findIndex((s) => s.slug === slug));
      const s = stories[idx];
      if (!s) return;
      if (slug && stories[idx].slug !== slug) history.replaceState(null, "", storyUrl(s));
      document.title = `${s.title} — Inciting Minds`;
      $('meta[name="description"]')?.setAttribute("content", `${s.title}. A wedding story by Inciting Minds, ${s.location}.`);

      // Build the image sequence
      let seq = "";
      let pairOpen = false;
      s.images.forEach((im, i) => {
        let cls = `seq--${im.layout || "full"}`;
        let ar = { full: 3 / 2, wide: 16 / 9, left: 4 / 5, right: 4 / 5 }[im.layout] || 3 / 2;
        if (im.layout === "pair") { cls = pairOpen ? "seq--pair-b" : "seq--pair-a"; pairOpen = !pairOpen; ar = 4 / 5; }
        else pairOpen = false;
        const sizes = /full|wide/.test(im.layout) ? "100vw" : "(max-width: 700px) 100vw, 50vw";
        seq += `<figure class="${cls}" data-reveal style="--d:${cls.endsWith("-b") ? 0.1 : 0}s">
          <div class="frame" style="aspect-ratio:${ar}">${img(im, { ar, sizes, parallax: /full|wide/.test(im.layout) })}</div>
          <figcaption><span class="label">${pad(i + 1)}</span><span>${esc(im.caption || "")}</span></figcaption>
        </figure>`;
      });

      const film = s.film ? filmBySlug(s.film) : null;
      const next = stories[(idx + 1) % stories.length];

      root.innerHTML = `
        <section class="story-hero" aria-labelledby="story-title">
          <div class="hero__media">${img(s.cover, { ar: 16 / 9, eager: true, widths: [800, 1200, 1600, 2200] })}</div>
          <a class="link back" href="stories.html"><span aria-hidden="true">←</span> All stories</a>
          <div class="story-hero__content wrap">
            <span class="label">No. ${pad(idx + 1)} — ${esc(s.location)}, ${esc(s.region)} · ${esc(s.season)}</span>
            <h1 id="story-title">${esc(s.title)}</h1>
          </div>
        </section>
        <section class="wrap story-meta">
          <dl data-reveal>
            <div><dt class="label">Couple</dt><dd>${esc(s.couple)}</dd></div>
            <div><dt class="label">Location</dt><dd>${esc(s.location)}, ${esc(s.region)}</dd></div>
            <div><dt class="label">Celebrations</dt><dd>${esc(s.celebrations)}</dd></div>
            <div><dt class="label">Coverage</dt><dd>${esc(s.coverage)}</dd></div>
          </dl>
          <div class="story-meta__text" data-reveal style="--d:.1s"><p class="lede">${esc(s.intro)}</p></div>
        </section>
        <section class="wrap sequence" aria-label="Photographs">${seq}</section>
        ${film ? `<section class="film-feature story-film"><div class="wrap">
            <div class="section-head"><div><span class="label">The film</span><h2 class="h3">${esc(film.title)}</h2></div><span class="label">${esc(film.kind)}</span></div>
            <div data-reveal>${posterHTML(film, { ar: 2.39, big: true })}</div>
          </div></section>` : ""}
        <a class="next-story wrap" href="${storyUrl(next)}">
          <div class="next-story__inner">
            <div><span class="label">Next story</span><h2>${esc(next.title)}</h2></div>
            <div class="frame">${img(next.cover, { ar: 4 / 3, sizes: "320px", widths: [320, 640] })}</div>
          </div>
        </a>`;
      const sh = $(".story-hero", root);
      requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add("is-ready")));
    },

    films() {
      const films = IM.films || [];
      const featured = films.find((f) => f.featured) || films[0];
      const fSlot = $("#films-featured");
      if (fSlot && featured) {
        fSlot.innerHTML = posterHTML(featured, { ar: 2.39, big: true });
        $("#films-featured-desc").textContent = featured.description;
      }
      const grid = $("#films-grid");
      if (grid) {
        grid.innerHTML = films.filter((f) => f !== featured).map((f, i) => `
          <article class="film-card" data-reveal style="--d:${(i % 2) * 0.08}s">
            ${posterHTML(f, { ar: 16 / 9, sizes: "(max-width: 700px) 100vw, 50vw" })}
            <div class="film-card__meta"><span class="label">${esc(f.kind)}</span><span class="label">${esc(f.location || "")}</span></div>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.description)}</p>
          </article>`).join("");
      }
    },

    about() {
      const p = $("#about-portrait");
      if (p && IM.about?.portrait) {
        p.className = "frame frame--4x5";
        p.innerHTML = img(IM.about.portrait, { ar: 4 / 5, sizes: "(max-width: 860px) 100vw, 40vw" });
      }
      const w = $("#about-wide");
      if (w && IM.about?.wide) w.innerHTML = img(IM.about.wide, { ar: 2.39, sizes: "100vw", parallax: true });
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
    const dateInput = $("#f-date");
    const tbc = $("#f-date-tbc");
    const approx = $("#f-approx-wrap");

    // Earliest selectable date: today
    dateInput.min = new Date().toISOString().slice(0, 10);

    const syncDate = () => {
      dateInput.disabled = tbc.checked;
      if (tbc.checked) { dateInput.value = ""; setError(dateInput, ""); }
      approx.hidden = !tbc.checked;
    };
    tbc.addEventListener("change", syncDate);
    syncDate();

    function setError(input, msg) {
      const err = $(`#${input.id}-error`) || $(`#${input.name}-error`);
      if (err) err.textContent = msg;
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }

    const rules = [
      ["f-name", (v) => (v.trim().length < 2 ? "Please tell us your name." : "")],
      ["f-email", (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : "")],
      ["f-phone", (v) => (v.replace(/\D/g, "").length < 8 ? "Please add a phone or WhatsApp number we can reach you on." : "")],
      ["f-date", (v) => (!tbc.checked && !v ? "Choose your wedding date, or tick “Date not final yet”." : "")],
      ["f-city", (v) => (v.trim().length < 2 ? "Let us know the city or venue." : "")],
    ];

    const validate = () => {
      let firstBad = null;
      rules.forEach(([id, test]) => {
        const el = $(`#${id}`);
        const msg = test(el.value);
        setError(el, msg);
        if (msg && !firstBad) firstBad = el;
      });
      const coverage = $$('input[name="coverage"]', form);
      const covErr = !coverage.some((r) => r.checked) ? "Choose the coverage you're interested in." : "";
      $("#coverage-error").textContent = covErr;
      if (covErr && !firstBad) firstBad = coverage[0];
      const consent = $("#f-consent");
      setError(consent, consent.checked ? "" : "Please confirm we can contact you about your enquiry.");
      if (!consent.checked && !firstBad) firstBad = consent;
      return firstBad;
    };

    // Clear an error as soon as the visitor fixes it
    form.addEventListener("input", (e) => {
      const el = e.target;
      if (el.getAttribute("aria-invalid") === "true") {
        const rule = rules.find(([id]) => id === el.id);
        if (rule) setError(el, rule[1](el.value));
      }
    });
    form.addEventListener("change", (e) => {
      if (e.target.name === "coverage") $("#coverage-error").textContent = "";
      if (e.target.id === "f-consent" && e.target.checked) setError(e.target, "");
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $("#form-status");
      status.textContent = "";
      const bad = validate();
      if (bad) { bad.focus(); return; }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim().split(/\s+/)[0];
      const endpoint = (IM.form && IM.form.endpoint) || "";
      const btn = $('button[type="submit"]', form);

      if (!endpoint) {
        // ----------------------------------------------------------------------
        // PREVIEW MODE: no form service connected yet (see IM.form.endpoint in
        // content.js). We show a graceful state that is honest about it.
        // ----------------------------------------------------------------------
        showDone(name, false);
        return;
      }

      btn.disabled = true;
      $(".btn__text", btn).textContent = "Sending…";
      try {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        showDone(name, true);
      } catch (err) {
        status.textContent = "Sorry — your enquiry couldn't be sent just now. Please try again, or message us on Instagram.";
        btn.disabled = false;
        $(".btn__text", btn).textContent = "Send enquiry";
      }
    });

    function showDone(name, delivered) {
      const box = document.createElement("div");
      box.className = "form-done";
      box.tabIndex = -1;
      box.setAttribute("role", "status");
      const ig = studio.instagram
        ? `<a class="btn" href="${esc(studio.instagram)}" target="_blank" rel="noopener">Message us on Instagram ${arrow}</a>` : "";
      const mail = studio.email ? `<a class="btn btn--ghost" href="mailto:${esc(studio.email)}">Email the studio</a>` : "";
      box.innerHTML = delivered
        ? `<span class="label">Enquiry sent</span>
           <h2>Thank you${name ? `, <em>${esc(name)}</em>` : ""}.</h2>
           <p>We've received your enquiry and will be in touch soon with availability and next steps. In the meantime, you're welcome to look through more of our recent work.</p>
           <div class="form-done__actions"><a class="btn" href="stories.html">Explore the stories ${arrow}</a>${ig.replace('class="btn"', 'class="btn btn--ghost"')}</div>`
        : `<span class="label">Almost there</span>
           <h2>Thank you${name ? `, <em>${esc(name)}</em>` : ""}.</h2>
           <p>Your details look good.</p>
           <p class="notice"><strong>Please note:</strong> online enquiries aren't connected yet, so this form has not been sent to the studio. To reach Inciting Minds today, please send us a message directly.</p>
           <div class="form-done__actions">${ig}${mail}<button class="btn btn--ghost" type="button" data-edit>Back to the form</button></div>`;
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
  settleImages();
  observeReveals();
  updateHeader();
  onScroll();
})();
