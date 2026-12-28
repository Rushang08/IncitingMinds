/* =============================================================================
   INCITING MINDS — "A DAY YOU CAN RETURN TO"
   No dependencies. All content comes from /assets/js/content.js (window.IM).
   ============================================================================= */
(() => {
  "use strict";

  const IM = window.IM || {};
  const body = document.body;
  const page = body.dataset.page;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const stories = IM.stories || [];
  const films = IM.films || [];
  const studio = IM.studio || {};
  const home = IM.home || {};
  const preview = !!IM.previewMode;

  /* ---------------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------------- */
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, "0");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ARROW = '<span aria-hidden="true">→</span>';
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" fill="currentColor"/></svg>';
  const LOOP = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M52 5 C80 4 97 24 95 51 C93 79 72 96 46 95 C20 94 4 73 6 47 C8 21 28 6 58 8"/></svg>';
  const isUnsplash = (src) => /images\.unsplash\.com/.test(src || "");
  const toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return (h || 0) * 60 + (m || 0); };
  const fmt = (min) => `${pad(Math.floor(min / 60) % 24)}:${pad(Math.floor(min % 60))}`;
  const vtName = (slug) => `s-${String(slug).replace(/[^a-z0-9-]/gi, "")}`;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";

  /** Sized URL — Unsplash images are resized/cropped on their CDN; local files pass through. */
  const sized = (image, w, ar) => {
    if (!isUnsplash(image.src)) return image.src;
    const h = ar ? `&h=${Math.round(w / ar)}` : "";
    const crop = image.focus ? `crop=focalpoint&fp-x=${image.focus[0]}&fp-y=${image.focus[1]}` : "crop=faces,entropy";
    return `${image.src}?auto=format&fit=crop&${crop}&w=${w}${h}&q=72`;
  };

  /** Responsive <img>. ar = width/height crop on the CDN (optional). */
  const img = (image, { ar, sizes = "100vw", eager = false, widths = [480, 800, 1200, 1600, 2200], alt } = {}) => {
    if (!image) return "";
    const srcset = isUnsplash(image.src) ? widths.map((w) => `${sized(image, w, ar)} ${w}w`).join(", ") : "";
    const dims = ar ? `width="1200" height="${Math.round(1200 / ar)}"` : "";
    return `<img src="${esc(sized(image, widths[Math.min(2, widths.length - 1)], ar))}"${srcset ? ` srcset="${esc(srcset)}" sizes="${esc(sizes)}"` : ""} ${dims} alt="${esc(alt ?? image.alt ?? "")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-fade>`;
  };
  const settleImages = (scope = document) => {
    $$("img[data-fade]:not(.is-loaded)", scope).forEach((el) => {
      const done = () => el.classList.add("is-loaded");
      if (el.complete && el.naturalWidth) done();
      else { el.addEventListener("load", done, { once: true }); el.addEventListener("error", done, { once: true }); }
    });
  };

  const storyUrl = (s) => `story.html?s=${encodeURIComponent(s.slug)}`;
  const storyBySlug = (slug) => stories.find((s) => s.slug === slug);
  const filmBySlug = (slug) => films.find((f) => f.slug === slug);
  const storyImages = (s) => {
    const out = [];
    (s.scenes || []).forEach((sc) => (sc.blocks || []).forEach((b) => {
      if (b.image) out.push(b.image);
      (b.images || b.frames || []).forEach((i) => out.push(i));
    }));
    return out;
  };
  const storyRange = (s) => { const t = (s.scenes || []).map((c) => c.time); return t.length > 1 ? `${t[0]}–${t[t.length - 1]}` : t[0] || ""; };
  const sampleTag = (s, text = "Sample story") => (preview && s.sample ? `<span class="tag">${text}</span>` : "");
  // Category marker: "Wedding", "Wedding · Haldi", "Pre-wedding"… (green for pre-wedding)
  const catTag = (s) => (s.category ? `<span class="cat" data-cat="${/^pre/i.test(s.category) ? "pre" : "wedding"}">${esc(s.category)}</span>` : "");
  // What made this day personal — a short handwritten note. Sample stories carry
  // sample notes; replace them with real details (with the couple's permission).
  const personalNote = (s, cls = "") => (s.personal ? `<p class="note ${cls}"><span class="visually-hidden">What made it theirs: </span>${esc(s.personal)}</p>` : "");

  /* ---------------------------------------------------------------------------
     Studio details — anything left blank is hidden, never a dead link
     --------------------------------------------------------------------------- */
  const links = {
    instagram: studio.instagram,
    email: studio.email ? `mailto:${studio.email}` : "",
    whatsapp: studio.whatsapp ? `https://wa.me/${String(studio.whatsapp).replace(/\D/g, "")}` : "",
  };
  const wireLinks = (scope = document) => $$("[data-link]", scope).forEach((el) => {
    const key = el.dataset.link;
    const href = links[key];
    const wrapper = el.closest("[data-optional]") || el;
    if (!href) { wrapper.hidden = true; return; }
    el.href = href;
    if (key !== "email") { el.target = "_blank"; el.rel = "noopener"; }
    if (el.hasAttribute("data-text")) el.textContent = key === "email" ? studio.email : key === "instagram" ? `Instagram ${studio.instagramHandle || ""}`.trim() : `WhatsApp +${String(studio.whatsapp).replace(/\D/g, "")}`;
  });
  wireLinks();
  if (preview) $$("[data-preview-note], [data-preview-inline]").forEach((el) => (el.hidden = false));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------------------------------------------------------------------------
     Header: light/dark over the section beneath it, solid after scrolling,
     tucks away while reading down, returns on the way up
     --------------------------------------------------------------------------- */
  const hd = $("[data-hd-bar]");
  let lastY = window.scrollY;
  let menuOpen = false;
  const darkUnder = (y) => $$('[data-hd="dark"]').some((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  const updateHeader = () => {
    if (!hd) return;
    const y = window.scrollY;
    const h = hd.offsetHeight;
    hd.classList.toggle("on-dark", darkUnder(h / 2));
    hd.classList.toggle("is-solid", y > 24);
    if (!menuOpen) {
      if (y > 420 && y > lastY + 6) hd.classList.add("is-hidden");
      else if (y < lastY - 6 || y < 420) hd.classList.remove("is-hidden");
    }
    body.classList.toggle("hd-visible", !hd.classList.contains("is-hidden"));
    lastY = y;
  };

  // Mobile menu
  const menuBtn = $(".hd__menu");
  const menu = $("#menu");
  if (menuBtn && menu) {
    const setMenu = (open) => {
      menuOpen = open;
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      $(".hd__menu span", hd).textContent = open ? "Close" : "Menu";
      body.classList.toggle("menu-open", open);
      body.style.overflow = open ? "hidden" : "";
      ["main", ".end"].forEach((s) => { const el = $(s); if (el) el.inert = open; });
      if (open) { hd.classList.remove("is-hidden"); $("a", menu).focus(); } else menuBtn.focus();
    };
    menuBtn.addEventListener("click", () => setMenu(!menuOpen));
    document.addEventListener("keydown", (e) => {
      if (!menuOpen) return;
      if (e.key === "Escape") setMenu(false);
      if (e.key === "Tab") {
        const f = [menuBtn, ...$$("a", menu)];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.matchMedia("(min-width: 821px)").addEventListener("change", (e) => { if (e.matches && menuOpen) setMenu(false); });
  }

  /* ---------------------------------------------------------------------------
     Reveals — frames wipe in, type rises with its scene, bursts cut in fast
     --------------------------------------------------------------------------- */
  // A fully clipped element never reports as intersecting, so wiped frames are
  // watched through their parent (the "proxy") and revealed together with it.
  const proxied = new Map();
  const io = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (proxied.get(e.target) || [e.target]).forEach((t) => t.classList.add("is-in"));
        proxied.delete(e.target);
        io.unobserve(e.target);
      }), { rootMargin: "0px 0px -10% 0px", threshold: 0.01 })
    : null;
  const observe = (scope = document) => $$("[data-wipe]:not(.is-in), [data-rise]:not(.is-in), [data-settle]:not(.is-in), .b-burst:not(.is-in)", scope).forEach((el) => {
    if (!io) return el.classList.add("is-in");
    const target = el.hasAttribute("data-wipe") ? el.parentElement : el;
    if (target !== el) { if (!proxied.has(target)) proxied.set(target, []); proxied.get(target).push(el); }
    io.observe(target);
  });

  /* ---------------------------------------------------------------------------
     Films — one frame used everywhere. Never autoplays: a real player is only
     created when someone presses play. Without a video, a designed state.
     --------------------------------------------------------------------------- */
  const hasVideo = (f) => !!(f && (f.youtube || f.vimeo || f.file));
  const filmFrame = (f, { sizes = "(min-width: 900px) 75vw, 100vw" } = {}) => `
    <div class="film__frame${hasVideo(f) ? "" : " is-placeholder"}" data-film="${esc(f.slug)}">
      ${img(f.poster, { sizes })}
      <div class="film__over">
        <div class="film__top"><span>${esc(f.kind || "Film")}${f.place ? ` · ${esc(f.place)}` : ""}</span><span>${esc(f.runtime || "")}</span></div>
        <div class="film__bottom">
          <p class="film__title">${esc(f.title)}</p>
          ${hasVideo(f)
            ? `<button class="film__play" type="button" data-play aria-label="Play the film “${esc(f.title)}” (with sound)">${PLAY}<span>Play film</span></button>`
            : `<div class="film__state"><span class="tag">${preview && f.sample ? "Sample · " : ""}Film not online yet</span></div>`}
        </div>
      </div>
    </div>`;
  const filmBlock = (f) => {
    if (!f) return "";
    const order = (f.order || []).filter(Boolean);
    const side = order.length || !hasVideo(f) ? `
      <div class="film__side">
        ${order.length ? `<p class="label">Running order${preview && f.sample ? " · sample" : ""}</p>
        <ol class="film__order">${order.map((o, i) => `<li><span>${pad(i + 1)}</span>${esc(o)}</li>`).join("")}</ol>` : ""}
        <p class="film__sound">${hasVideo(f) ? "Sound plays only after you press play." : "This film isn't on the site yet. Ask us about films when you enquire."}</p>
        ${hasVideo(f) ? "" : `<a class="link" href="contact.html">Ask about films ${ARROW}</a>`}
      </div>` : "";
    return `<div class="film${side ? "" : " film--solo"}">${filmFrame(f)}${side}</div>`;
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play]");
    if (!btn) return;
    const frame = btn.closest("[data-film]");
    const f = filmBySlug(frame.dataset.film);
    if (!hasVideo(f)) return;
    let player;
    if (f.youtube) player = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.youtube)}?autoplay=1&rel=0&modestbranding=1" title="${esc(f.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    else if (f.vimeo) player = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(f.vimeo)}?autoplay=1&dnt=1" title="${esc(f.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    else player = `<video controls autoplay playsinline preload="metadata" poster="${esc(sized(f.poster, 1600))}"><source src="${esc(f.file)}"></video>`;
    frame.insertAdjacentHTML("beforeend", player);
    $(".film__over", frame).hidden = true;
    frame.lastElementChild.focus?.();
  });

  /* =============================================================================
     THE WEDDING DAY, UNFOLDING — an album that turns its pages as you scroll
     (wide screens) or swipe (small screens). Moments can always be chosen
     directly on the timeline; the page is never scroll-locked.
     ============================================================================= */
  function renderCut() {
    const host = $("[data-cut]");
    const moments = home.cut || [];
    if (!host || !moments.length) return;
    const section = host.closest("section");
    const n = moments.length;
    const mins = moments.map((m) => toMin(m.time));
    const start = Math.floor(mins[0] / 60) * 60 - 30;
    const end = Math.ceil(mins[n - 1] / 60) * 60 + 30;
    const pct = (m) => ((m - start) / (end - start)) * 100;

    // Ruler: a tick every hour, a label every two
    let ruler = "";
    for (let h = Math.ceil(start / 60); h * 60 <= end; h++) {
      ruler += `<span class="track__hour${h % 4 === 0 ? " is-4" : ""}" style="left:${pct(h * 60).toFixed(3)}%">${h % 2 === 0 ? `<span>${pad(h % 24)}:00</span>` : ""}</span>`;
    }
    const clips = moments.map((m, i) => {
      const a = pct(mins[i]);
      const b = i < n - 1 ? pct(mins[i + 1]) : 100;
      return `<button class="clip" type="button" data-i="${i}" tabindex="${i === 0 ? 0 : -1}" aria-label="${esc(m.time)} — ${esc(m.title)}" style="left:${a.toFixed(3)}%;width:${(b - a).toFixed(3)}%"><i class="clip__thumb" aria-hidden="true" style="background-image:url('${esc(sized(m.scene, 120, 1))}')"></i><span class="clip__t" aria-hidden="true">${esc(m.time)}</span></button>`;
    }).join("");

    host.style.setProperty("--n", n);
    host.innerHTML = `
      <div class="cut__stage">
        <div class="cut__moments" data-moments>
          ${moments.map((m, i) => `
          <article class="moment" id="cut-${esc(m.id)}" data-tempo="${esc(m.tempo || "quiet")}" aria-label="${esc(m.time)}, ${esc(m.title)}">
            <figure class="moment__scene">
              <div class="moment__photo">${img(m.scene, { sizes: "(min-width: 900px) 55vw, 86vw", widths: [600, 900, 1300, 1800, 2400] })}</div>
            </figure>
            <div class="moment__text">
              ${m.detail ? `<figure class="moment__detail print tape">${img(m.detail, { ar: 4 / 5, sizes: "180px", widths: [240, 400] })}</figure>` : ""}
              <p class="moment__time">${esc(m.time)}</p>
              <h3 class="moment__title"><i aria-hidden="true"></i>${esc(m.title)}</h3>
              <p class="moment__line">${esc(m.line)}</p>
              ${m.note ? `<p class="note moment__note"><span class="visually-hidden">Note: </span>${esc(m.note)}</p>` : ""}
              <p class="moment__page" aria-hidden="true">Page ${pad(i + 1)} of ${pad(n)}</p>
            </div>
          </article>`).join("")}
        </div>
        <div class="track" role="group" aria-label="Timeline of the day — choose a moment">
          <div class="track__ruler" aria-hidden="true">${ruler}</div>
          <div class="track__lane">${clips}</div>
          <div class="track__head" aria-hidden="true"><b>${esc(moments[0].time)}</b></div>
        </div>
        <div class="cut__controls">
          <button type="button" data-step="-1" aria-label="Earlier moment">← Earlier</button>
          <span class="cut__count" aria-live="polite">01 / ${pad(n)}</span>
          <button type="button" data-step="1" aria-label="Later moment">Later →</button>
        </div>
      </div>`;
    settleImages(host);

    const stage = $(".cut__stage", host);
    const row = $("[data-moments]", host);
    const els = $$(".moment", host);
    const clipEls = $$(".clip", host);
    const head = $(".track__head", host);
    const headTime = $("b", head);
    const count = $(".cut__count", host);
    const [prevBtn, nextBtn] = $$(".cut__controls button", host);
    const mq = window.matchMedia("(min-width: 900px) and (min-height: 560px)");
    let mode = "";
    let active = -1;
    let prevTimer = 0;
    let jump = null; // { i, y, until } while a timeline jump scrolls the page

    const setActive = (i) => {
      if (i === active) return;
      const old = active;
      active = i;
      els.forEach((el, k) => {
        el.classList.toggle("is-active", k === i);
        el.classList.toggle("is-prev", k === old && mode === "scroll");
      });
      clearTimeout(prevTimer);
      prevTimer = setTimeout(() => els.forEach((el) => el.classList.remove("is-prev")), 950);
      clipEls.forEach((c, k) => {
        c.classList.toggle("is-active", k === i);
        c.classList.toggle("is-past", k < i);
        c.tabIndex = k === i ? 0 : -1;
        if (k === i) c.setAttribute("aria-current", "step"); else c.removeAttribute("aria-current");
      });
      count.textContent = `${pad(i + 1)} / ${pad(n)}`;
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === n - 1;
    };
    const setHead = (minute) => {
      head.style.left = `${pct(minute).toFixed(3)}%`;
      headTime.textContent = fmt(minute);
    };

    // Wide screens: the page scroll drives the edit
    const stepPx = () => (host.offsetHeight - window.innerHeight) / n;
    const updateScroll = () => {
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      stage.style.setProperty("--enter", reduceMotion ? 1 : clamp(1 - r.top / (vh * 0.85), 0, 1).toFixed(3));
      const s = stepPx();
      const t = clamp(-r.top, 0, s * n - 1);
      let i = clamp(Math.floor(t / s), 0, n - 1);
      const f = clamp((t - i * s) / s, 0, 1);
      if (jump) {
        if (Math.abs(window.scrollY - jump.y) < 6 || performance.now() > jump.until) jump = null;
        else i = active; // hold the current frame while the page travels
      }
      if (!jump) setActive(i);
      const next = i < n - 1 ? mins[i + 1] : end - 10;
      setHead(jump ? mins[active] : mins[i] + (next - mins[i]) * f);
    };
    // Narrow screens: a swipeable sequence
    const updateSwipe = () => {
      const w = els[1] ? els[1].offsetLeft - els[0].offsetLeft : row.clientWidth;
      const x = clamp(row.scrollLeft / w, 0, n - 1);
      const i = Math.round(x);
      setActive(i);
      const a = Math.floor(x), b = Math.min(n - 1, a + 1);
      setHead(mins[a] + (mins[b] - mins[a]) * (x - a));
    };
    const update = () => (mode === "scroll" ? updateScroll() : updateSwipe());

    const go = (i, focusClip = false) => {
      i = clamp(i, 0, n - 1);
      if (mode === "scroll") {
        const y = window.scrollY + host.getBoundingClientRect().top + stepPx() * i + 4;
        jump = { i, y, until: performance.now() + 1400 };
        setActive(i);
        setHead(mins[i]);
        window.scrollTo({ top: y, behavior: scrollBehavior });
      } else {
        row.scrollTo({ left: els[i].offsetLeft - els[0].offsetLeft, behavior: scrollBehavior });
        setActive(i);
      }
      if (focusClip) clipEls[i].focus({ preventScroll: true });
    };
    clipEls.forEach((c) => c.addEventListener("click", () => go(+c.dataset.i)));
    $(".track", host).addEventListener("keydown", (e) => {
      const map = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 };
      if (!(e.key in map) || !e.target.closest(".clip")) return;
      e.preventDefault();
      go(map[e.key], true);
    });
    $$("[data-step]", host).forEach((b) => b.addEventListener("click", () => go(active + Number(b.dataset.step))));
    row.addEventListener("scroll", () => { if (mode === "swipe") requestAnimationFrame(updateSwipe); }, { passive: true });

    // Links into the cut from elsewhere (#cut-glimpse) land on that moment
    const fromHash = () => { const k = els.findIndex((el) => `#${el.id}` === location.hash); if (k >= 0) go(k); };

    const setMode = () => {
      const keep = Math.max(0, active);
      mode = mq.matches ? "scroll" : "swipe";
      section.classList.toggle("cut--scroll", mode === "scroll");
      section.classList.toggle("cut--swipe", mode === "swipe");
      active = -1;
      if (mode === "swipe") { row.scrollLeft = els[keep].offsetLeft - els[0].offsetLeft; }
      update();
    };
    mq.addEventListener("change", setMode);
    setMode();
    window.addEventListener("hashchange", fromHash);
    if (location.hash.startsWith("#cut-")) setTimeout(fromHash, 60);
    return () => { if (mode === "scroll") updateScroll(); };
  }

  /* =============================================================================
     HOME
     ============================================================================= */
  function renderHome() {
    // 1 · Opening — three prints settle onto the page
    const op = home.opening || {};
    const photos = $("[data-open-photos]");
    if (photos && op.main) {
      photos.innerHTML = `
        <figure class="print open__p open__p--main">${img(op.main, { eager: true, ar: 4 / 5, sizes: "(min-width: 900px) 30vw, 60vw", widths: [500, 800, 1100, 1500] })}</figure>
        ${op.second ? `<figure class="print open__p open__p--second">${img(op.second, { ar: 3 / 4, sizes: "(min-width: 900px) 20vw, 40vw", widths: [400, 700, 1000] })}</figure>` : ""}
        ${op.detail ? `<figure class="print open__p open__p--detail tape">${img(op.detail, { ar: 1, sizes: "(min-width: 900px) 13vw, 30vw", widths: [300, 500] })}${op.note ? `<figcaption class="note">${esc(op.note)}</figcaption>` : ""}</figure>` : ""}`;
    }
    const open = $(".open");
    if (open) requestAnimationFrame(() => requestAnimationFrame(() => open.classList.add("is-in")));

    // 3 · Wedding stories — five stories, five compositions
    const table = $("[data-table]");
    if (table) {
      const picks = (home.table || []).map(storyBySlug).filter(Boolean);
      const meta = (s) => `<div class="frag__meta">${catTag(s)}<span class="label">${esc(s.place)} · ${esc(s.season)}</span>${sampleTag(s)}</div>`;
      const layouts = [
        (s) => `<a class="frag frag--feature" href="${storyUrl(s)}">
            <div class="print"><div class="frag__img" data-wipe style="view-transition-name:${vtName(s.slug)}">${img(s.table || s.cover, { ar: 4 / 3.1, sizes: "(min-width: 980px) 62vw, 100vw" })}</div><h3 class="frag__title">${esc(s.title)}</h3></div>
            <div class="frag__body">${meta(s)}<p class="frag__intro">${esc(s.intro)}</p>${personalNote(s, "frag__note")}<span class="frag__go">Open the story ${ARROW}</span></div>
          </a>`,
        (s) => `<a class="frag frag--portrait" href="${storyUrl(s)}">
            <div class="print"><div class="frag__img" data-wipe style="view-transition-name:${vtName(s.slug)}">${img(s.cover, { ar: 3 / 4.2, sizes: "(min-width: 980px) 22vw, 60vw", widths: [400, 700, 1000] })}</div></div>
            ${meta(s)}<h3 class="frag__title">${esc(s.title)}</h3>${personalNote(s, "frag__note")}
          </a>`,
        (s) => { const d = storyImages(s)[0] || s.cover; return `<a class="frag frag--pair" href="${storyUrl(s)}">
            <div class="frag__imgs"><div class="print"><div class="frag__img" data-wipe>${img(d, { ar: 3 / 4, sizes: "12vw", widths: [300, 500] })}</div></div><div class="print"><div class="frag__img" data-wipe style="view-transition-name:${vtName(s.slug)}">${img(s.cover, { ar: 4 / 5, sizes: "(min-width: 980px) 20vw, 50vw", widths: [400, 700, 1000] })}</div></div></div>
            ${meta(s)}<h3 class="frag__title">${esc(s.title)}</h3>${personalNote(s, "frag__note")}
          </a>`; },
        (s) => `<a class="frag frag--strip" href="${storyUrl(s)}">
            <div class="print"><div class="frag__img" data-wipe style="view-transition-name:${vtName(s.slug)}">${img(s.cover, { ar: 2.39, sizes: "(min-width: 980px) 60vw, 100vw" })}</div></div>
            <div>${meta(s)}<h3 class="frag__title">${esc(s.title)}</h3><p class="frag__intro">${esc(s.intro)}</p>${personalNote(s, "frag__note")}<span class="frag__go">Open the story ${ARROW}</span></div>
          </a>`,
        (s) => `<a class="frag frag--line" href="${storyUrl(s)}">
            <div class="print"><div class="frag__img" style="view-transition-name:${vtName(s.slug)}">${img(s.cover, { ar: 1, sizes: "120px", widths: [240, 360] })}</div></div>
            <div><p class="frag__intro">“${esc(s.intro)}”</p><h3 class="frag__title">${esc(s.title)} ${ARROW}</h3>${meta(s)}${personalNote(s, "frag__note")}</div>
          </a>`,
      ];
      table.innerHTML = picks.map((s, i) => layouts[i % layouts.length](s)).join("");
    }

    // 5 · Films
    const reel = $("[data-reel]");
    if (reel) reel.innerHTML = filmBlock(filmBySlug(home.film) || films[0]);

    // 6 · The future memory — one photograph, returned to over the years.
    //     The same print appears three times on purpose: fresh, handled, old.
    const fut = home.future || {};
    const list = $("[data-future]");
    if (list) list.innerHTML = (fut.returns || []).map((r, i) => `<li data-rise style="--d:${(i * 0.1).toFixed(2)}s"><span class="label">${esc(r.when)}</span><p>${esc(r.text)}</p></li>`).join("");
    const prints = $("[data-future-prints]");
    if (prints && fut.image) {
      const r = fut.returns || [];
      const notes = [r[r.length - 1], null, r[0]].map((x) => (x ? x.when.toLowerCase() : ""));
      prints.setAttribute("data-settle", "");
      prints.innerHTML = [1, 2, 3].map((k) => `<figure class="print future__print future__print--${k}"><div class="print__img">${img(fut.image, { ar: 4 / 5, sizes: "(min-width: 900px) 26vw, 60vw", widths: [400, 700, 1000], alt: "" })}</div>${notes[k - 1] ? `<figcaption class="note">${esc(notes[k - 1])}</figcaption>` : ""}</figure>`).join("");
    }

    // 7 · Enquiry invitation
    const iDate = $("#i-date");
    if (iDate) {
      iDate.min = new Date().toISOString().slice(0, 10);
      const tbc = $('.invite__form input[name="tbc"]');
      tbc.addEventListener("change", () => { iDate.disabled = tbc.checked; if (tbc.checked) iDate.value = ""; });
    }
  }

  /* =============================================================================
     SERVICES — home page and services.html share one renderer
     ============================================================================= */
  function renderServices() {
    const list = IM.services || [];
    $$("[data-services]").forEach((host) => {
      const full = !!host.closest(".services--page");
      host.innerHTML = `<ol class="svc-list">${list.map((s, i) => `
        <li class="svc svc--${(i % 3) + 1}"${full ? ` id="${esc(s.id)}"` : ""}>
          <div class="svc__imgs" data-settle>
            ${s.images && s.images[0] ? `<figure class="print svc__a">${img(s.images[0], { sizes: "(min-width: 860px) 40vw, 90vw", widths: [500, 800, 1200, 1600] })}</figure>` : ""}
            ${s.images && s.images[1] ? `<figure class="print svc__b${i % 3 === 0 ? " tape" : ""}">${img(s.images[1], { sizes: "(min-width: 860px) 20vw, 45vw", widths: [300, 500, 800] })}</figure>` : ""}
          </div>
          <div class="svc__text">
            <span class="svc__no">${pad(i + 1)}</span>
            <h3>${esc(s.title)}</h3>
            <p class="svc__line">${esc(s.line)}</p>
            <p>${esc(s.text)}</p>
            ${full && s.keep ? `<p class="svc__keep"><span class="label">What you keep</span>${esc(s.keep)}</p>` : ""}
            <a class="link" href="contact.html?service=${encodeURIComponent(s.enquire || s.title)}">Enquire about ${esc(s.title.toLowerCase())} ${ARROW}</a>
          </div>
        </li>`).join("")}</ol>`;
    });
  }

  /* =============================================================================
     STORIES — the bin: each story as a strip of its frames
     ============================================================================= */
  function renderStories() {
    const list = $("[data-bin]");
    if (!list) return;
    const cols = ["1.6fr 1fr 0.8fr", "0.8fr 1.7fr 1fr", "1fr 0.8fr 1.6fr", "1.3fr 1.3fr 0.7fr", "0.7fr 1.2fr 1.5fr", "1.8fr 0.8fr 1fr"];
    list.innerHTML = stories.map((s, i) => {
      const frames = [s.cover, ...storyImages(s).filter((x) => x.src !== s.cover.src)].slice(0, 3);
      return `<li class="bin__item" data-rise>
        <a href="${storyUrl(s)}">
          <span class="bin__no">S${pad(i + 1)}</span>
          <div>
            <h2 class="bin__title">${esc(s.title)}</h2>
            <div class="bin__meta">${catTag(s)}<span class="label">${esc(s.place)} · ${esc(s.season)}${s.days ? ` · ${esc(s.days)}` : ""}</span>${sampleTag(s)}</div>
            <p class="bin__intro">${esc(s.intro)}</p>
            ${personalNote(s)}
          </div>
          <div class="bin__strip" style="--cols:${cols[i % cols.length]}">${frames.map((f, k) => `<span${k === 0 ? ` style="view-transition-name:${vtName(s.slug)}"` : ""}>${img(f, { sizes: "(min-width: 860px) 25vw, 50vw", widths: [400, 700, 1000] })}</span>`).join("")}</div>
        </a>
      </li>`;
    }).join("");
  }

  /* =============================================================================
     STORY — a short film: title card, scenes, film, next story
     ============================================================================= */
  function renderStory() {
    const main = $("[data-story]");
    if (!main) return;
    const slug = new URLSearchParams(location.search).get("s");
    const s = slug ? storyBySlug(slug) : stories[0];
    if (!s) { $("[data-story-missing]").hidden = false; return; }
    const idx = stories.indexOf(s);
    const next = stories[(idx + 1) % stories.length];
    const film = filmBySlug(s.film);
    const scenes = s.scenes || [];
    const filmInScenes = scenes.some((sc) => (sc.blocks || []).some((b) => b.type === "film"));
    document.title = `${s.title} — a wedding story · Inciting Minds`;

    let flip = 0;
    const fig = (image, ar, sizes, cls = "") => image ? `<figure${cls ? ` class="${cls}"` : ""}><div class="frame" data-wipe>${img(image, { ar, sizes })}</div>${image.caption ? `<figcaption class="cap"><span>${esc(image.caption)}</span></figcaption>` : ""}</figure>` : "";
    const block = (b, sc) => {
      switch (b.type) {
        case "still": return `<div class="b-still wrap${flip++ % 2 ? " b-still--alt" : ""}">${fig(b.image, 4 / 5, "(min-width: 760px) 30vw, 80vw")}</div>`;
        case "wide": return `<div class="b-wide wrap">${fig(b.image, 16 / 9, "(min-width: 1520px) 1400px, 92vw")}</div>`;
        case "bleed": return `<div class="b-bleed">${fig(b.image, undefined, "100vw")}</div>`;
        case "pair": return `<div class="b-pair wrap${flip++ % 2 ? " b-pair--flip" : ""}">${fig(b.images[0], 3 / 4, "(min-width: 760px) 30vw, 60vw")}${fig(b.images[1], 4 / 3, "(min-width: 760px) 55vw, 80vw")}</div>`;
        case "burst": {
          const ims = (b.images || []).slice(0, 4);
          return `<div class="wrap"><div class="b-burst${ims.length === 3 ? " b-burst--3" : ""}" aria-label="A fast cut of ${ims.length} frames" role="group">${ims.map((im, k) => `<figure class="frame">${img(im, { sizes: k === 0 ? "(min-width: 760px) 55vw, 92vw" : "(min-width: 760px) 35vw, 50vw" })}<figcaption aria-hidden="true">${esc(sc.time)} +${pad(k * 3 + 1)}s</figcaption></figure>`).join("")}</div></div>`;
        }
        case "sheet": return sheetHTML(b);
        case "line": return `<p class="b-line wrap" data-rise>${esc(b.text)}</p>`;
        case "film": return film ? `<div class="wrap">${filmBlock(film)}</div>` : "";
        default: return "";
      }
    };
    const sceneHTML = (sc, i) => {
      const loud = sc.tempo === "loud";
      return `<section class="scene scene--${loud ? "loud" : "quiet"}" id="scene-${esc(sc.id)}" aria-labelledby="scene-${esc(sc.id)}-t">
        <div class="scene__head wrap">
          <p class="label">Scene ${pad(i + 1)} <span aria-hidden="true">·</span> ${esc(sc.time)} <span aria-hidden="true">·</span> <span class="scene__tempo">${loud ? "Lively" : "Quiet"}</span></p>
          <p class="scene__time" aria-hidden="true">${esc(sc.time)}</p>
          <h2 id="scene-${esc(sc.id)}-t" data-rise>${esc(sc.title)}</h2>
          ${sc.text ? `<p class="scene__text" data-rise style="--d:0.1s">${esc(sc.text)}</p>` : ""}
        </div>
        <div class="blocks">${(sc.blocks || []).map((b) => block(b, sc)).join("")}</div>
      </section>`;
    };
    const filmScene = filmInScenes ? "" : `
      <section class="scene scene--quiet" id="scene-film" aria-labelledby="scene-film-t">
        <div class="scene__head wrap">
          <p class="label">Scene ${pad(scenes.length + 1)} <span aria-hidden="true">·</span> The film</p>
          <p class="scene__time" aria-hidden="true">▶</p>
          <h2 id="scene-film-t" data-rise>The film</h2>
          <p class="scene__text" data-rise style="--d:0.1s">${film ? "The same day, cut to its own sound." : "The film from this day."}</p>
        </div>
        <div class="wrap">${film ? filmBlock(film) : filmBlock({ slug: `${s.slug}-film`, title: s.title, kind: "Film", place: s.place, sample: s.sample, poster: s.cover, order: [] })}</div>
      </section>`;

    const metaRow = [
      s.couple ? ["Couple", `${esc(s.couple)}${preview && s.sample ? " <small>(sample names)</small>" : ""}`] : null,
      ["Place", esc(s.place)], ["Season", esc(s.season)], s.days ? ["Length", esc(s.days)] : null, s.coverage ? ["Coverage", esc(s.coverage)] : null,
    ].filter(Boolean);

    main.innerHTML = `
      <section class="title-card" data-hd="dark" aria-labelledby="story-title">
        <figure class="title-card__img" style="view-transition-name:${vtName(s.slug)}">${img(s.cover, { eager: true, sizes: "100vw", widths: [800, 1200, 1800, 2400] })}</figure>
        <div class="title-card__copy wrap">
          <div class="title-card__top"><a class="link link--light" href="stories.html"><span aria-hidden="true">←</span> All stories</a>${catTag(s)}${sampleTag(s, "Sample story · temporary images")}</div>
          <h1 id="story-title">${esc(s.title)}</h1>
          <dl class="title-card__meta">${metaRow.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        </div>
      </section>
      <section class="story-intro wrap" aria-label="Introduction">
        <p class="label">Story ${pad(idx + 1)} · ${scenes.length} scenes · ${esc(storyRange(s))}</p>
        <p data-rise>${esc(s.intro)}</p>
        ${personalNote(s)}
      </section>
      <nav class="scenebar" aria-label="Scenes in this story">
        <ol>${scenes.map((sc) => `<li><a href="#scene-${esc(sc.id)}"><span>${esc(sc.time)}</span>${esc(sc.title)}</a></li>`).join("")}${filmInScenes ? "" : `<li><a href="#scene-film"><span>▶</span>The film</a></li>`}</ol>
        <span class="scenebar__progress" aria-hidden="true"></span>
      </nav>
      ${scenes.map(sceneHTML).join("")}
      ${filmScene}
      <section class="after-story" aria-label="What's next">
        ${next && next !== s ? `<a class="next" href="${storyUrl(next)}">
          <div class="next__img" style="view-transition-name:${vtName(next.slug)}">${img(next.cover, { sizes: "(min-width: 760px) 45vw, 100vw" })}</div>
          <div class="next__copy">
            <p class="label">Next story · S${pad(stories.indexOf(next) + 1)} · ${esc(next.place)}</p>
            <h2>${esc(next.title)} <span aria-hidden="true">→</span></h2>
            <p>${esc(next.intro)}</p>
          </div>
        </a>` : ""}
        <div class="after-story__enq wrap">
          <p>Tell us about your day.</p>
          <a class="btn" href="contact.html">Start your enquiry ${ARROW}</a>
        </div>
      </section>`;
    $(".title-card", main).classList.add("is-in");
    initSheets(main);

    // Scene bar: active scene, light/dark, progress through the story
    const bar = $(".scenebar", main);
    const barLinks = $$("a", bar);
    const targets = barLinks.map((a) => $(a.getAttribute("href")));
    document.documentElement.style.scrollPaddingTop = "calc(var(--hd-h) + 64px)";
    storyScroll = () => {
      const y = bar.getBoundingClientRect().bottom + 40;
      let k = -1;
      targets.forEach((t, j) => { if (t && t.getBoundingClientRect().top <= y) k = j; });
      barLinks.forEach((a, j) => { a.classList.toggle("is-active", j === k); if (j === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      if (k >= 0) { const a = barLinks[k]; const ol = a.closest("ol"); const left = a.offsetLeft - ol.clientWidth / 2 + a.offsetWidth / 2; if (Math.abs(ol.scrollLeft - left) > 40) ol.scrollLeft = left; }
      bar.classList.toggle("on-dark", darkUnder(bar.getBoundingClientRect().top + bar.offsetHeight / 2));
      const first = targets[0], last = $(".after-story", main);
      if (first && last) {
        const a = window.scrollY + first.getBoundingClientRect().top, b = window.scrollY + last.getBoundingClientRect().top - window.innerHeight;
        bar.style.setProperty("--p", clamp((window.scrollY - a) / Math.max(1, b - a), 0, 1).toFixed(3));
      }
    };
  }
  let storyScroll = null;

  /* Contact sheet: pick a frame to see it larger. Arrow keys move along the roll. */
  const sheetBlocks = [];
  function sheetHTML(b) {
    const frames = b.frames || [];
    if (!frames.length) return "";
    sheetBlocks.push(b);
    const code = (i) => `${pad(1)}${String.fromCharCode(65 + i)}`;
    return `<div class="wrap"><div class="sheet" data-sheet="${sheetBlocks.length - 1}">
      <div class="sheet__head"><span class="label">Contact sheet — ${esc(b.label || "")}</span><span class="label">${frames.length} frames</span></div>
      <figure class="sheet__view" aria-live="polite">
        <div class="frame">${img(frames[0], { ar: 4 / 3, sizes: "(min-width: 760px) 50vw, 92vw" })}</div>
        <figcaption class="cap"><span class="label" data-sheet-code>${code(0)}</span><span data-sheet-cap>${esc(frames[0].caption || "")}</span></figcaption>
      </figure>
      <div class="sheet__grid" role="toolbar" aria-label="Frames on this contact sheet">
        ${frames.map((f, i) => `<button class="sheet__f" type="button" data-i="${i}" aria-pressed="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-label="Frame ${code(i)}: ${esc(f.caption || f.alt)}">
          <span class="frame">${img(f, { ar: 1, sizes: "160px", widths: [200, 360] })}</span><span>${code(i)}</span>${LOOP}</button>`).join("")}
      </div>
      <p class="sheet__hint">Choose a frame to look closer. Arrow keys move along the roll.</p>
    </div></div>`;
  }
  function initSheets(scope) {
    $$("[data-sheet]", scope).forEach((sheet) => {
      const block = sheetBlocks[+sheet.dataset.sheet];
      if (!block) return;
      const btns = $$(".sheet__f", sheet);
      const view = $(".sheet__view .frame", sheet);
      const select = (i, focus) => {
        btns.forEach((b, k) => { b.setAttribute("aria-pressed", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
        view.innerHTML = img(block.frames[i], { ar: 4 / 3, sizes: "(min-width: 760px) 50vw, 92vw" });
        settleImages(view);
        $("[data-sheet-cap]", sheet).textContent = block.frames[i].caption || "";
        $("[data-sheet-code]", sheet).textContent = `01${String.fromCharCode(65 + i)}`;
        if (focus) btns[i].focus();
      };
      btns.forEach((b) => b.addEventListener("click", () => select(+b.dataset.i)));
      $(".sheet__grid", sheet).addEventListener("keydown", (e) => {
        const cur = btns.findIndex((b) => b.getAttribute("aria-pressed") === "true");
        const map = { ArrowRight: cur + 1, ArrowDown: cur + 3, ArrowLeft: cur - 1, ArrowUp: cur - 3, Home: 0, End: btns.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(clamp(map[e.key], 0, btns.length - 1), true);
      });
    });
  }

  /* =============================================================================
     FILMS
     ============================================================================= */
  function renderFilms() {
    const feat = filmBySlug(home.film) || films[0];
    const featHost = $("[data-film-feature]");
    if (featHost && feat) featHost.innerHTML = filmBlock(feat);
    const list = $("[data-reels]");
    if (list) list.innerHTML = films.filter((f) => f !== feat).map((f, i) => {
      const st = f.story ? storyBySlug(f.story) : null;
      return `<li class="reel-row" data-rise>
        <span class="reel-row__no">R${pad(i + 2)}</span>
        <div class="reel-row__text">
          <h3>${esc(f.title)}</h3>
          <span class="label">${esc(f.kind)} · ${esc(f.place)}${preview && f.sample ? " · sample" : ""}</span>
          ${st ? `<a class="link" href="${storyUrl(st)}">From the story “${esc(st.title)}” ${ARROW}</a>` : ""}
        </div>
        ${filmFrame(f, { sizes: "(min-width: 760px) 45vw, 100vw" })}
      </li>`;
    }).join("");
  }

  /* =============================================================================
     ABOUT
     ============================================================================= */
  function renderAbout() {
    const host = $("[data-about-frames]");
    if (!host) return;
    const a = IM.about || {};
    // With a real studio portrait: portrait large, a wedding frame inset.
    // Without one: the wedding frame alone — no empty placeholder box on the page.
    host.innerHTML = a.portrait
      ? `<div class="frame" data-wipe style="aspect-ratio:4/5">${img(a.portrait, { ar: 4 / 5, sizes: "(min-width: 860px) 40vw, 80vw" })}</div>
         ${a.frame ? `<div class="about__inset"><div class="frame">${img(a.frame, { ar: 3 / 4, sizes: "20vw" })}</div></div>` : ""}`
      : `<div class="frame" data-wipe style="aspect-ratio:4/5">${img(a.frame, { ar: 4 / 5, sizes: "(min-width: 860px) 40vw, 80vw" })}</div>`;
  }

  /* =============================================================================
     ENQUIRY
     ============================================================================= */
  function initForm() {
    const form = $("#enquiry-form");
    if (!form) return;
    const pic = $("[data-enq-image]");
    const c = IM.contact || {};
    if (pic) pic.innerHTML = c.image ? `<div class="print__img">${img(c.image, { ar: 4 / 3, sizes: "300px", widths: [400, 700] })}</div>` : "";
    if (pic && c.image) pic.classList.add("print", "tape");
    const date = $("#f-date"), tbc = $("#f-date-tbc"), approx = $("#f-approx-wrap");
    const slate = $("[data-slate-date]");
    date.min = new Date().toISOString().slice(0, 10);

    // Carry the date over from the invitation on the home page
    const q = new URLSearchParams(location.search);
    if (q.get("date") && /^\d{4}-\d{2}-\d{2}$/.test(q.get("date"))) date.value = q.get("date");
    if (q.get("tbc")) tbc.checked = true;
    // …and the service chosen on the home page or the services page
    const svc = q.get("service");
    if (svc) { const r = $$('input[name="looking_for"]', form).find((x) => x.value.toLowerCase() === svc.toLowerCase()); if (r) r.checked = true; }

    const pretty = (d) => new Date(`${d}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const syncSlate = () => { if (slate) slate.textContent = tbc.checked ? "Date — to be fixed" : date.value ? `Date — ${pretty(date.value)}` : "Date —"; };
    const setError = (input, msg) => {
      const err = $(`#${input.id}-error`);
      if (err) err.textContent = msg;
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    };
    const syncDate = () => {
      date.disabled = tbc.checked;
      if (tbc.checked) { date.value = ""; setError(date, ""); }
      approx.hidden = !tbc.checked;
      syncSlate();
    };
    tbc.addEventListener("change", syncDate);
    date.addEventListener("input", syncSlate);
    syncDate();

    const rules = [
      ["f-name", (v) => (v.trim().length < 2 ? "Please tell us your name." : "")],
      ["f-email", (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : "")],
      ["f-phone", (v) => (v.replace(/\D/g, "").length < 8 ? "Please add a phone or WhatsApp number we can reach you on." : "")],
      ["f-city", (v) => (v.trim().length < 2 ? "Let us know the city or venue." : "")],
      ["f-date", (v) => (!tbc.checked && !v ? "Choose your wedding date, or tick “Not confirmed yet”." : "")],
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
        // NOT CONNECTED — no form service yet (see IM.form.endpoint in content.js).
        // Nothing is sent; the next screen says so plainly.
        return showDone(data, false);
      }
      // CONNECT A BACKEND HERE: IM.form.endpoint receives a POST of FormData
      // (Formspree, Getform, Basin, or your own server that returns 2xx on success).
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
      const when = d ? pretty(d) : (String(data.get("approximate_date") || "").trim() || "Date to be fixed");
      const where = String(data.get("city") || "").trim();
      const ig = studio.instagram ? `<a class="btn" href="${esc(studio.instagram)}" target="_blank" rel="noopener">Message us on Instagram ${ARROW}</a>` : "";
      const mail = studio.email ? `<a class="btn btn--ghost" href="mailto:${esc(studio.email)}">Email the studio</a>` : "";
      const box = document.createElement("div");
      box.className = "done"; box.tabIndex = -1; box.setAttribute("role", "status");
      box.innerHTML = `
        <p class="label">${delivered ? "Enquiry sent" : "Your enquiry is ready — but not sent"}</p>
        <div class="done__clip">
          <span class="label">Your enquiry · ${esc(when)}${where ? ` · ${esc(where)}` : ""}</span>
          <h2>${first ? `${esc(first)}'s` : "Your"} <em>wedding day</em></h2>
          <span class="label">${esc(String(data.get("looking_for") || ""))}</span>
        </div>
        ${delivered
          ? `<p>Thank you — we've received your enquiry and will reply with availability and next steps.</p>
             <div class="done__actions"><a class="btn" href="stories.html">Keep reading the stories ${ARROW}</a></div>`
          : `<p class="notice"><strong>This enquiry has not been sent.</strong> Online enquiries aren't connected yet, so the studio hasn't received these details. To reach Inciting Minds today, please message them directly.</p>
             <div class="done__actions">${ig}${mail}<button class="btn btn--ghost" type="button" data-edit>Back to the form</button></div>`}`;
      form.hidden = true;
      form.after(box);
      box.focus();
      box.scrollIntoView({ behavior: scrollBehavior, block: "center" });
      $("[data-edit]", box)?.addEventListener("click", () => { box.remove(); form.hidden = false; $("#f-name").focus(); });
    }
  }

  /* =============================================================================
     Boot
     ============================================================================= */
  let cutScroll = null;
  if (page === "home") { renderHome(); cutScroll = renderCut(); }
  if (page === "home" || page === "services") renderServices();
  if (page === "stories") renderStories();
  if (page === "story") renderStory();
  if (page === "films") renderFilms();
  if (page === "about") renderAbout();
  if (page === "contact") initForm();
  wireLinks($("main") || document);
  settleImages();
  observe();

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateHeader();
      cutScroll?.();
      storyScroll?.();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  onScroll();
})();
