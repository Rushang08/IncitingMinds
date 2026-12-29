/* =============================================================================
   INCITING MINDS — SITE CONTENT & CONFIGURATION
   Portfolio-first: weddings lead; baby showers & celebrations and
   commercial & events each have their own page.
   -----------------------------------------------------------------------------
   This is the ONE file to edit when replacing content. Every image, moment,
   story, film and contact detail lives here. No build step: save and reload.

   ⚠️  TEMPORARY IMAGERY — READ THIS FIRST
   Every photograph below is a TEMPORARY STOCK IMAGE from Unsplash (free
   licence), used only to demonstrate the layout. None of them is Inciting
   Minds' work. Each is marked `temp: true`. While any image is temporary,
   keep `previewMode: true`: the site then labels stories as samples and adds
   a "preview" line to the footer.

   Replacing an image:
     • Put the file in /assets/img/ (e.g. /assets/img/cut/01-before.jpg)
     • Set `src: "/assets/img/cut/01-before.jpg"` and `temp: false`
     • Rewrite `alt` to describe what is really in the frame.
   Export your own files around 2400px on the long edge (JPEG/WebP, q≈75–80).
   Optional `focus: [x, y]` (0–1) keeps the subject in frame when the CDN crops
   (Unsplash URLs only — crop your own files before exporting).
   ============================================================================= */

window.IM = {
  /* Set to false once every `temp: true` image and every `sample: true` story
     has been replaced with real Inciting Minds work. */
  previewMode: true,

  /* ---------------------------------------------------------------------------
     STUDIO — leave a field "" to hide it everywhere (no dead links)
     --------------------------------------------------------------------------- */
  studio: {
    name: "Inciting Minds",
    city: "Ahmedabad",
    region: "Gujarat",
    founded: 2017,
    instagram: "https://www.instagram.com/weddingsbyim/",
    instagramHandle: "@weddingsbyim",
    email: "",    // ADD — e.g. "hello@yourdomain.com"
    whatsapp: "", // ADD — digits only with country code, e.g. "919800000000"
  },

  /* ---------------------------------------------------------------------------
     ENQUIRY FORM — paste a form endpoint to actually receive enquiries
     (Formspree "https://formspree.io/f/xxxx", Getform, Basin or your backend).
     While "", the form validates and then says plainly that nothing was sent.
     --------------------------------------------------------------------------- */
  form: { endpoint: "" },

  /* ---------------------------------------------------------------------------
     HOME
     --------------------------------------------------------------------------- */
  home: {
    /* 1 · Hero — the couple. `main` is the large photograph (portrait works best),
       `side` a smaller one beside it. `focus: [x, y]` keeps faces in frame. */
    hero: {
      main: { src: "https://images.unsplash.com/photo-1781154108609-4a647223f50c", alt: "A groom holds his bride close; she rests her head on his chest, yellow flowers in her hair", focus: [0.5, 0.35], temp: true },
      side: { src: "https://images.unsplash.com/photo-1769776820288-6323be041a1f", alt: "A bride and groom in garlands smile at each other beneath palm trees", focus: [0.5, 0.3], temp: true },
    },

    /* 2 · Three doors — the kinds of work, weddings first */
    doors: [
      { id: "weddings", title: "Weddings", line: "Photography, films and pre-wedding shoots — every ritual, and the people around it.", href: "weddings.html", cta: "Explore weddings",
        image: { src: "https://images.unsplash.com/photo-1764286954620-28029fbae9b6", alt: "A bride and groom lean their heads together, wearing heavy floral garlands", focus: [0.5, 0.4], temp: true } },
      { id: "celebrations", title: "Baby showers & celebrations", line: "The blessings, the family and the small rituals — photographed gently.", href: "celebrations.html", cta: "See celebrations",
        image: { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather close, laughing together", focus: [0.5, 0.4], temp: true } },
      { id: "commercial", title: "Commercial & events", line: "Corporate and commercial events, covered calmly and delivered ready to use.", href: "commercial.html", cta: "Work with us",
        image: { src: "https://images.unsplash.com/photo-1722078514112-8fc9f3dc332e", alt: "A folded ivory and gold safa resting on a table in soft light", focus: [0.5, 0.5], temp: true } },
    ],

    /* 3 · Recent work on the home page — first slug is the featured story */
    table: ["winter-wedding-ahmedabad", "pre-wedding-walk", "haldi-morning", "baraat-at-dusk", "mehndi-evening"],

    /* 4 · Featured film (slug from films below) */
    film: "under-the-lights",
  },

  /* ---------------------------------------------------------------------------
     WEDDINGS PAGE (weddings.html)
     --------------------------------------------------------------------------- */
  weddings: {
    hero: {
      main: { src: "https://images.unsplash.com/photo-1722953544597-57a8ba8eed44", alt: "A bride and groom stand in front of a floral stage decorated in red and gold", focus: [0.5, 0.35], temp: true },
      side: { src: "https://images.unsplash.com/photo-1735052712425-f44a4d4b6cd7", alt: "A couple embrace under a red lattice structure, framed by leaves", focus: [0.6, 0.5], temp: true },
    },
    /* PACKAGES — set `from` to a real starting price (e.g. "₹1,50,000") to show it.
       While "", the page explains that coverage is quoted per wedding. */
    packages: {
      from: "", // ADD a real "starting from" price, or leave "" to hide it
      note: "Every wedding is different — how many events, how many days, photography, film or both. Tell us about yours and we'll send a quote that fits it.",
    },

    /* The wedding day, in chapters — a timeline visitors can scroll or choose from.
       Add, remove or reorder moments; the timeline is generated from this list.
         time "HH:MM" (24h), in order through the day
         title / line / note — chapter name, one caption, a small handwritten note
         scene = the main photograph, detail = a close photograph beside it
       Times and captions are EDITABLE EXAMPLES, not a real wedding. */
    cut: [
      {
        id: "before", time: "07:12", title: "Anticipation",
        line: "Two outfits on a wall, still in the shade. Nobody is dressed yet.",
        note: "the quiet before",
        scene: { src: "https://images.unsplash.com/photo-1724856605003-6a8fe56ee789", alt: "A red lehenga and an ivory sherwani hang side by side on a sunlit brick wall", focus: [0.5, 0.45], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1722078514112-8fc9f3dc332e", alt: "A folded ivory and gold safa resting on a table in soft light", temp: true },
      },
      {
        id: "glimpse", time: "10:48", title: "The first glimpse",
        line: "She walks in under the veil. Somewhere behind us, someone starts crying first.",
        note: "his face, not hers",
        scene: { src: "https://images.unsplash.com/photo-1600685912448-8bc35c141e18", alt: "The bride, veiled in red, folds her hands as she arrives", focus: [0.5, 0.35], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1587271315307-eaebc181c749", alt: "The bride looks down as her mother adjusts her maang tikka", temp: true },
      },
      {
        id: "ceremony", time: "12:20", title: "The ceremony",
        line: "Smoke from the fire, the priest's voice, two families leaning in.",
        note: "everyone holding their breath",
        scene: { src: "https://images.unsplash.com/photo-1612872642947-931dc3bcb5ac", alt: "Elders guide the groom through a ritual at the mandap", focus: [0.5, 0.4], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1", alt: "The couple's joined hands in front of the sacred fire", temp: true },
      },
      {
        id: "people", time: "16:05", title: "Family & friends",
        line: "An aunt with opinions. A nephew who would not get off the horse.",
        note: "the real guest list",
        scene: { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather around the bride, laughing", focus: [0.5, 0.4], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1757598079921-8e71c7347a22", alt: "The groom on horseback with a young nephew sitting in front of him", temp: true },
      },
      {
        id: "celebration", time: "20:40", title: "Celebration",
        line: "The baraat arrives loud and late, exactly as it should.",
        note: "you can almost hear the dhol",
        scene: { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "The groom arrives in a lit carriage as fireworks go off", focus: [0.5, 0.45], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1670296047577-36c2c1281a85", alt: "The groom dances with one arm raised during the baraat", temp: true },
      },
      {
        id: "after", time: "23:35", title: "The quiet after",
        line: "The music stops, a car door shuts, and it is finally just the two of them.",
        note: "keep this one",
        scene: { src: "https://images.unsplash.com/photo-1727430334140-c21dc3d415f1", alt: "The couple sit close in the back seat of a vintage car, in black and white", focus: [0.5, 0.5], temp: true },
        detail: { src: "https://images.unsplash.com/photo-1722952934708-749c22eb2e58", alt: "The couple stand together under warm string lights at night", temp: true },
      },
    ],
  },

  /* ---------------------------------------------------------------------------
     BABY SHOWERS & CELEBRATIONS PAGE (celebrations.html)
     --------------------------------------------------------------------------- */
  celebrations: {
    hero: { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather close, laughing together", focus: [0.5, 0.4], temp: true },
    /* EDIT — list only the celebrations the studio actually covers */
    types: [
      { title: "Baby showers", text: "Godh bharai and the rituals around it — the blessings from elders, the family gathered close, and the parents-to-be in the middle of it all. We keep it gentle, so nobody has to pose for hours.", enquire: { type: "Baby shower" } },
      // ADD other celebrations you cover, e.g. { title: "…", text: "…", enquire: { type: "Something else" } },
    ],
    /* ADD real baby-shower / celebration photographs here (same format as other images).
       While empty, the page shows a short honest note instead of a gallery. */
    gallery: [],
  },

  /* ---------------------------------------------------------------------------
     COMMERCIAL & EVENTS PAGE (commercial.html)
     --------------------------------------------------------------------------- */
  commercial: {
    hero: { src: "https://images.unsplash.com/photo-1722078514112-8fc9f3dc332e", alt: "A folded ivory and gold safa resting on a table in soft light", focus: [0.5, 0.5], temp: true },
    /* EDIT — describe only the commercial work the studio actually takes on */
    types: [
      { title: "Corporate & commercial events", text: "Photography and video coverage of your event — the people, the moments on stage and off it — edited and delivered ready to share.", enquire: { type: "Commercial / corporate event" } },
      // ADD e.g. { title: "Brand shoots", text: "…", enquire: { type: "Commercial / corporate event" } },
    ],
    /* ADD client / brand names ONLY with permission, e.g. ["Brand A", "Company B"]. Empty = hidden. */
    clients: [],
    /* ADD real commercial / event photographs. Empty = a short honest note instead. */
    gallery: [],
  },

  /* ---------------------------------------------------------------------------
     WEDDING SERVICES — shown on weddings.html
     `images` are two photographs per service. `enquire` pre-selects the event
     type (and what's needed) on the enquiry form.
     --------------------------------------------------------------------------- */
  services: [
    {
      id: "photography", title: "Wedding photography", enquire: { type: "Wedding", need: "Photography" },
      line: "Every ritual, and the people around it.",
      text: "We follow the whole day — the getting ready, the ceremony, the family, the dancing — and photograph it as it happens, so the people in it look like themselves.",
      keep: "An edited collection of the day, in the order it happened, to look through and print for years.",
      expect: ["A conversation before the day about your rituals and the people who matter", "Candid moments first; a little direction for portraits when you want it", "Photographs edited in the order the day happened"],
      work: { href: "stories.html?c=wedding", label: "See wedding work" },
      images: [
        { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather around the bride, laughing", temp: true },
        { src: "https://images.unsplash.com/photo-1605009188444-6e07f066cf49", alt: "Mehndi-covered hands adjusting a pearl ring", temp: true },
      ],
    },
    {
      id: "films", title: "Wedding films", enquire: { type: "Wedding", need: "Film" },
      line: "The sound of the day, not only the sight of it.",
      text: "Vows, speeches, the dhol at the baraat, your grandmother's laugh. A film keeps the voices and the movement that a photograph can only suggest.",
      keep: "A wedding film cut in the order of the day, made to be watched again — not just once.",
      expect: ["Vows, speeches and music recorded as they happen", "A film cut in the order of the day, with its own sound", "Photography and film can be booked together"],
      work: { href: "films.html", label: "Watch the films" },
      images: [
        { src: "https://images.unsplash.com/photo-1722952934531-8e6b39c6f928", alt: "The bride and groom smile beneath strings of warm lights", temp: true },
        { src: "https://images.unsplash.com/photo-1670296047577-36c2c1281a85", alt: "The groom dances with one arm raised during the baraat", temp: true },
      ],
    },
    {
      id: "pre-wedding", title: "Pre-wedding shoots", enquire: { type: "Pre-wedding" },
      line: "Just the two of you, before everyone else arrives.",
      text: "An unhurried shoot somewhere that means something to you — photographs, a short film, or both. It's also a good way to get comfortable with us before the big day.",
      keep: "Photographs and/or a short film of the two of you, before the wedding.",
      expect: ["A place you choose together — somewhere that means something to you", "An unhurried pace, with time to get comfortable", "Photographs, a short film, or both"],
      work: { href: "stories.html?c=pre-wedding", label: "See pre-wedding work" },
      images: [
        { src: "https://images.unsplash.com/photo-1735052712425-f44a4d4b6cd7", alt: "A couple embrace under a red lattice structure, framed by leaves", temp: true },
        { src: "https://images.unsplash.com/photo-1735052713120-2323c8ac72e9", alt: "The bride twirls in her lehenga on a quiet road", temp: true },
      ],
    },
  ],

  /* ---------------------------------------------------------------------------
     WEDDING STORIES — URL: /story.html?s=<slug>
     sample: true  → labelled "Sample story" everywhere. Remove when real.
     couple       → shown only if filled in (use real names only with permission)
     film         → slug of a film below. Every story page has a film area; with
                    no film it shows a designed "not online yet" frame.
     SCENES move through the day. tempo "quiet" | "loud" sets the rhythm.
     Block types:
       { type: "still", image }          quiet single frame, lots of air
       { type: "wide",  image }          wide frame inside the page
       { type: "bleed", image }          edge to edge
       { type: "pair",  images: [a, b] } close detail beside a wide scene
       { type: "burst", images: [...] }  fast cut — 3 to 5 frames
       { type: "sheet", label, frames }  contact sheet — pick a frame to view
       { type: "line",  text }           a single line of text
       { type: "film" }                  the story's film, inside the scene
     Images may carry `caption`.
     --------------------------------------------------------------------------- */
  stories: [
    /* ----- FULL EXAMPLE STORY — every feature is used here ----- */
    {
      slug: "winter-wedding-ahmedabad",
      sample: true,
      category: "Wedding",
      personal: "her grandmother's ring, worn again",
      title: "Two days in December",
      couple: "",   // ADD real names only with the couple's permission
      place: "Ahmedabad",
      season: "Winter",
      days: "2 days",
      coverage: "Photography & film",
      film: "the-pheras",
      intro: "It started with two outfits drying in the morning sun and ended, close to midnight, in the back seat of a borrowed car.",
      cover: { src: "https://images.unsplash.com/photo-1735052711950-c31c729c2a4e", alt: "A bride and groom stand apart on a tree-lined road, looking at each other", focus: [0.5, 0.45], temp: true },
      table: { src: "https://images.unsplash.com/photo-1735052711950-c31c729c2a4e", alt: "A bride and groom stand apart on a tree-lined road, looking at each other", focus: [0.45, 0.5], temp: true },
      scenes: [
        {
          id: "before", title: "Before", time: "07:40", tempo: "quiet",
          text: "Clothes pressed and waiting, hands drying, cousins in and out of the room.",
          blocks: [
            { type: "still", image: { src: "https://images.unsplash.com/photo-1678805408312-04e5fd7a9dcc", alt: "Detail of an ivory sherwani with a red pocket square", caption: "His side of the house" , temp: true } },
            { type: "sheet", label: "The hands", frames: [
              { src: "https://images.unsplash.com/photo-1605009188444-6e07f066cf49", alt: "Mehndi-covered hands adjusting a pearl ring", caption: "The ring her grandmother wore", temp: true },
              { src: "https://images.unsplash.com/photo-1674884060571-96a46a9a7a72", alt: "A hand with a single mehndi medallion resting on a blue embroidered sleeve", caption: "A cousin's simpler design", temp: true },
              { src: "https://images.unsplash.com/photo-1533939361134-4135bbb3658c", alt: "A mehndi-patterned hand against a white curtain", caption: "Drying by the window", temp: true },
              { src: "https://images.unsplash.com/photo-1623217509141-6f735087b50c", alt: "A bride holds up her palm to show her mehndi, face softly out of focus", caption: "Showing it off", temp: true },
              { src: "https://images.unsplash.com/photo-1640672692872-146ddcd2f23b", alt: "Mehndi-covered feet resting on a pink cushion on the grass", caption: "Feet up, finally", temp: true },
              { src: "https://images.unsplash.com/photo-1522389903690-657f5318cf1b", alt: "Close-up of hands with mehndi and a diamond ring over another hand", caption: "His ring, her hand", temp: true },
            ] },
            { type: "pair", images: [
              { src: "https://images.unsplash.com/photo-1587271315307-eaebc181c749", alt: "The bride looks down as her mother adjusts her maang tikka", caption: "Her mother's hands", temp: true },
              { src: "https://images.unsplash.com/photo-1613665667184-81bb9b8605e2", alt: "The bride's hands rest on her embroidered red lehenga, bangles stacked", caption: "Ten minutes to go", temp: true },
            ] },
          ],
        },
        {
          id: "ceremony", title: "The ceremony", time: "11:20", tempo: "quiet",
          text: "Smoke from the fire, the priest's voice, both families leaning in. We stayed low and close, and mostly out of the way.",
          blocks: [
            { type: "bleed", image: { src: "https://images.unsplash.com/photo-1612872642947-931dc3bcb5ac", alt: "Elders guide the groom through a ritual at the mandap", caption: "His uncle, every step", temp: true } },
            { type: "pair", images: [
              { src: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283", alt: "The groom kisses the bride's forehead after the vows", caption: "Just after", temp: true },
              { src: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1", alt: "The couple's joined hands in front of the sacred fire", caption: "The pheras", temp: true },
            ] },
            { type: "film" },
          ],
        },
        {
          id: "people", title: "The people", time: "16:30", tempo: "loud",
          text: "Aunts with opinions, a nephew who wouldn't leave the groom's side, the uncles who sat in the same spot all afternoon.",
          blocks: [
            { type: "burst", images: [
              { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather around the bride, laughing", temp: true },
              { src: "https://images.unsplash.com/photo-1757598079921-8e71c7347a22", alt: "The groom on horseback with a young nephew in front of him", temp: true },
              { src: "https://images.unsplash.com/photo-1639575668910-9a14063add58", alt: "Older men in red turbans sit on the ground together, talking", temp: true },
              { src: "https://images.unsplash.com/photo-1640952616902-a406e4ebb681", alt: "The groom is lifted by his family during the varmala as the bride laughs", temp: true },
            ] },
            { type: "line", text: "Nobody looked at the camera all afternoon. Good." },
            { type: "wide", image: { src: "https://images.unsplash.com/photo-1709109566592-2762ab28f207", alt: "Women sit close together on the floor, deep in conversation", caption: "Somewhere, a story being retold", temp: true } },
          ],
        },
        {
          id: "after", title: "After", time: "22:50", tempo: "quiet",
          text: "The lights still on, the music winding down. A few minutes when it was finally just the two of them.",
          blocks: [
            { type: "bleed", image: { src: "https://images.unsplash.com/photo-1727430334140-c21dc3d415f1", alt: "The couple sit close in the back seat of a vintage car, black and white", caption: "The ride home", temp: true } },
            { type: "still", image: { src: "https://images.unsplash.com/photo-1722952934708-749c22eb2e58", alt: "The couple stand together under warm string lights at night", caption: "Under the lights", temp: true } },
          ],
        },
      ],
    },

    /* ----- Shorter sample stories ----- */
    {
      slug: "baraat-at-dusk", sample: true, category: "Wedding", personal: "the varmala where she had to jump",
      title: "A baraat at dusk", couple: "", place: "Gujarat", season: "Winter", days: "1 evening", coverage: "Photography & film",
      film: "baraat-at-night",
      intro: "Fireworks, a carriage, and a groom lifted so high during the varmala that the bride had to jump.",
      cover: { src: "https://images.unsplash.com/photo-1640952616902-a406e4ebb681", alt: "The groom is lifted by his family during the varmala as the bride laughs", temp: true },
      scenes: [
        { id: "arrival", title: "Arrival", time: "18:40", tempo: "loud", text: "The baraat arrived loud and late, as it should.", blocks: [
          { type: "burst", images: [
            { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "The groom arrives in a decorated carriage as fireworks go off", temp: true },
            { src: "https://images.unsplash.com/photo-1670296047577-36c2c1281a85", alt: "The groom dances with his arm raised during the baraat", temp: true },
            { src: "https://images.unsplash.com/photo-1640952616902-a406e4ebb681", alt: "The groom is lifted during the varmala", temp: true },
          ] },
        ] },
        { id: "varmala", title: "Varmala", time: "20:10", tempo: "quiet", text: "Then, for a moment, everyone went quiet for the garlands.", blocks: [
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1587271339318-2e78fdf79586", alt: "An offering of flowers held in cupped hands with red bangles", caption: "Offering", temp: true },
            { src: "https://images.unsplash.com/photo-1672701896496-ebe86f095e4c", alt: "Close-up of joined hands and a rose garland", caption: "Hands joined", temp: true },
          ] },
        ] },
      ],
    },
    {
      slug: "haldi-morning", sample: true, category: "Wedding · Haldi", personal: "nobody stayed clean",
      title: "Turmeric everywhere", couple: "", place: "Ahmedabad", season: "Spring", days: "1 morning", coverage: "Photography",
      intro: "A haldi where nobody stayed clean for long, least of all the photographers.",
      cover: { src: "https://images.unsplash.com/photo-1681717165154-00750796278c", alt: "Family members pour haldi over the bride and groom, laughing", temp: true },
      scenes: [
        { id: "before", title: "Before", time: "08:15", tempo: "quiet", text: "Marigolds strung, turmeric mixed, the bride waiting her turn.", blocks: [
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1670774837214-21b88943a6bb", alt: "Bowls of turmeric paste and marigolds on a table", caption: "Mixed by her aunt", temp: true },
            { src: "https://images.unsplash.com/photo-1681717075175-19feb7a6f664", alt: "The bride in yellow holding a marigold garland", caption: "Waiting her turn", temp: true },
          ] },
        ] },
        { id: "haldi", title: "Everyone joins in", time: "10:30", tempo: "loud", text: "Then everyone joined in.", blocks: [
          { type: "burst", images: [
            { src: "https://images.unsplash.com/photo-1697347816275-83728d258959", alt: "Hands covered in turmeric surround the bride's face", temp: true },
            { src: "https://images.unsplash.com/photo-1634693343333-9b6013c30d57", alt: "Relatives smear haldi on the bride's face as she laughs", temp: true },
            { src: "https://images.unsplash.com/photo-1671339911465-7e8c3944a762", alt: "Alta being painted onto the bride's foot", temp: true },
          ] },
        ] },
      ],
    },
    {
      slug: "pre-wedding-walk", sample: true, category: "Pre-wedding", personal: "one more spin",
      title: "A walk before the wedding", couple: "", place: "Ahmedabad", season: "Monsoon", days: "1 morning", coverage: "Photography & film",
      intro: "No schedule and one rule: if it stopped being fun, we'd stop. It didn't.",
      cover: { src: "https://images.unsplash.com/photo-1735052712425-f44a4d4b6cd7", alt: "A couple embrace under a red lattice structure, framed by leaves", temp: true },
      scenes: [
        { id: "early", title: "Early light", time: "06:50", tempo: "quiet", text: "We met before the city woke up.", blocks: [
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1735052710643-5c9348f7dd0c", alt: "The couple stand together beside a sculptural white wall", caption: "Shade", temp: true },
            { src: "https://images.unsplash.com/photo-1735052713120-2323c8ac72e9", alt: "The bride twirls in her lehenga on a quiet road", caption: "One more spin", temp: true },
          ] },
        ] },
        { id: "back", title: "Walking back", time: "08:30", tempo: "loud", text: "The best frames came on the way back to the car.", blocks: [
          { type: "bleed", image: { src: "https://images.unsplash.com/photo-1753801896048-0b9772a3cd32", alt: "A couple walk across a green lawn, seen from a distance", caption: "From across the park", temp: true } },
        ] },
      ],
    },
    {
      slug: "mehndi-evening", sample: true, category: "Wedding · Mehndi", personal: "her sister did the left hand",
      title: "Mehndi, late into the evening", couple: "", place: "Gujarat", season: "Winter", days: "1 evening", coverage: "Photography & film",
      intro: "Six hours of mehndi, two playlists fighting for the speaker, and a bride who refused to sit still.",
      cover: { src: "https://images.unsplash.com/photo-1730003873829-09b4b16444c1", alt: "Close-up of a bride's hands covered in intricate mehndi", temp: true },
      scenes: [
        { id: "cones", title: "The cones come out", time: "15:00", tempo: "quiet", text: "The cones came out after lunch.", blocks: [
          { type: "still", image: { src: "https://images.unsplash.com/photo-1619733839322-1e28cdb928a0", alt: "Mehndi on the bride's feet", caption: "Finished", temp: true } },
        ] },
        { id: "music", title: "The music wins", time: "21:40", tempo: "loud", text: "Then the music took over.", blocks: [
          { type: "burst", images: [
            { src: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97", alt: "Several hands decorated with mehndi held together", temp: true },
            { src: "https://images.unsplash.com/photo-1684813270065-73dce8b31b92", alt: "Two women show their mehndi and smile", temp: true },
            { src: "https://images.unsplash.com/photo-1781154108609-4a647223f50c", alt: "The couple embrace, the bride wearing yellow flowers", temp: true },
          ] },
        ] },
      ],
    },
    {
      slug: "destination-by-the-river", sample: true, category: "Wedding", personal: "two families, one riverbank",
      title: "By the river", couple: "", place: "Destination", season: "Autumn", days: "2 days", coverage: "Photography",
      intro: "Two families, one long drive, and a riverbank that became the meeting point for everyone.",
      cover: { src: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d", alt: "A couple in wedding attire stand on a rock beside a river", temp: true },
      scenes: [
        { id: "ceremony", title: "The ceremony", time: "12:00", tempo: "loud", text: "Garlands heavy enough to need two hands.", blocks: [
          { type: "wide", image: { src: "https://images.unsplash.com/photo-1764286954620-28029fbae9b6", alt: "The couple lean their heads together, wearing heavy floral garlands", caption: "Garlanded", temp: true } },
        ] },
        { id: "light", title: "Last light", time: "17:20", tempo: "quiet", text: "Portraits, in the last of the light.", blocks: [
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1722953544597-57a8ba8eed44", alt: "The couple pose in front of a floral backdrop", caption: "Family portraits", temp: true },
            { src: "https://images.unsplash.com/photo-1769776820288-6323be041a1f", alt: "The bride and groom smile at each other under trees", caption: "Under the trees", temp: true },
          ] },
        ] },
      ],
    },
  ],

  /* ---------------------------------------------------------------------------
     FILMS — set ONE of youtube / vimeo / file. Nothing ever autoplays.
       youtube: "VIDEO_ID"   vimeo: "VIDEO_ID"   file: "/assets/video/name.mp4"
     With none set, the frame shows a designed "not online yet" state and an
     invitation to ask for the full film — never a broken player.
     `runtime` and `order` (running order) are optional; leave "" / [] to hide.
     --------------------------------------------------------------------------- */
  films: [
    {
      slug: "under-the-lights", sample: true,
      title: "Under the lights", kind: "Wedding film", place: "Ahmedabad",
      youtube: "", vimeo: "", file: "",
      runtime: "",
      order: ["Getting ready", "The pheras", "Family", "The last dance"],
      poster: { src: "https://images.unsplash.com/photo-1722952934531-8e6b39c6f928", alt: "Film still: the bride and groom smile beneath strings of warm lights", focus: [0.5, 0.45], temp: true },
    },
    {
      slug: "the-pheras", sample: true, story: "winter-wedding-ahmedabad",
      title: "The pheras", kind: "Ceremony film", place: "Ahmedabad",
      youtube: "", vimeo: "", file: "", runtime: "", order: [],
      poster: { src: "https://images.unsplash.com/photo-1621801306185-8c0ccf9c8eb8", alt: "Film still: the couple's hands, her mehndi and red bangles, in low light", temp: true },
    },
    {
      slug: "baraat-at-night", sample: true, story: "baraat-at-dusk",
      title: "Baraat at night", kind: "Highlight film", place: "Gujarat",
      youtube: "", vimeo: "", file: "", runtime: "", order: [],
      poster: { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "Film still: the groom in a lit carriage under fireworks", temp: true },
    },
    {
      slug: "varmala", sample: true,
      title: "Varmala", kind: "Highlight film", place: "Gujarat",
      youtube: "", vimeo: "", file: "", runtime: "", order: [],
      poster: { src: "https://images.unsplash.com/photo-1633104502699-b2ecf0fee294", alt: "Film still: the couple exchange garlands", temp: true },
    },
    {
      slug: "before-the-vows", sample: true,
      title: "Before the vows", kind: "Pre-wedding film", place: "Ahmedabad",
      youtube: "", vimeo: "", file: "", runtime: "", order: [],
      poster: { src: "https://images.unsplash.com/photo-1753947674135-f7ffb57356e9", alt: "Film still: a couple stroll hand in hand through a garden", temp: true },
    },
  ],

  /* ---------------------------------------------------------------------------
     HOW WE WORK — short and honest. Edit in the studio's own words.
     --------------------------------------------------------------------------- */
  approach: [
    { title: "We get to know you first", text: "Before the day we talk about your celebrations, your families and what you'd like to remember, so nothing important is a surprise to us." },
    { title: "Real moments come first", text: "Most of the day we watch and wait rather than pose. The best photographs are usually the ones nobody planned." },
    { title: "You don't have to perform", text: "If you're not used to a camera, that's normal. We keep direction light and quick, and step back when you need us to." },
    { title: "Made to return to", text: "Photographs and films are edited in the order the day happened, so years later they still feel like your day — not a highlight reel of someone else's." },
  ],

  /* ---------------------------------------------------------------------------
     FAQ — only answers backed by real studio information.
     `placeholder: true` = the studio still needs to confirm this answer. The
     page shows a neutral "we'll confirm this when you enquire" style answer;
     REPLACE `answer` with the real policy and remove `placeholder`.
     --------------------------------------------------------------------------- */
  /* `for` (optional) also shows a question on those pages: "celebrations", "commercial".
     Every question appears on faq.html; wedding questions also appear on weddings.html. */
  faq: [
    { q: "How early should we enquire?", answer: "As soon as you know your date — or even before it's fixed. Tell us roughly when, and we'll let you know whether we're available.", for: ["celebrations", "commercial"], placeholder: true /* ADD the studio's usual booking lead time */ },
    { q: "Where are you based, and do you travel?", answer: "We're based in Ahmedabad, Gujarat. If your event is somewhere else, tell us where when you enquire and we'll talk it through.", for: ["celebrations", "commercial"], placeholder: true /* ADD travel areas / destination policy */ },
    { q: "What does wedding coverage include?", answer: "It depends on your celebrations — which events, how many days, and whether you'd like photography, a film or both. We shape it around your wedding when we talk.", placeholder: true /* ADD what a typical package includes */ },
    { q: "When will we receive our photographs and film?", answer: "We'll give you a timeline when we discuss your wedding.", placeholder: true /* ADD real delivery timelines */ },
    { q: "Do you shoot pre-weddings and films as well as photographs?", answer: "Yes. Inciting Minds offers wedding photography, wedding films and pre-wedding shoots — on their own or together." },
    { q: "Do you cover baby showers and commercial events too?", answer: "Yes. Weddings are most of our work, but we also photograph and film baby showers and commercial and corporate events. Tell us about yours when you enquire.", for: ["celebrations", "commercial"] },
    { q: "How do we start?", answer: "Send an enquiry with your date (or roughly when), your city or venue and what kind of event it is. You can also message us on Instagram.", for: ["celebrations", "commercial"] },
  ],

  /* ---------------------------------------------------------------------------
     KIND WORDS — REAL, VERIFIED client reviews only. Leave empty until then;
     the "Kind words" section stays hidden while this list is empty.
       { quote: "…", name: "First names", event: "Wedding · Ahmedabad", year: 2024 }
     --------------------------------------------------------------------------- */
  reviews: [],

  /* ---------------------------------------------------------------------------
     ABOUT & ENQUIRY
     --------------------------------------------------------------------------- */
  about: {
    portrait: null, // ADD a real studio/team photo: { src: "/assets/img/studio.jpg", alt: "…" }
    frame: { src: "https://images.unsplash.com/photo-1779475559689-a19f9c339352", alt: "A couple in wedding attire laugh together", temp: true },
  },
  contact: {
    image: { src: "https://images.unsplash.com/photo-1619516388835-2b60acc4049e", alt: "A bride in a red sari stands among green trees", temp: true },
  },
};
