/* =============================================================================
   INCITING MINDS — SITE CONTENT & CONFIGURATION
   -----------------------------------------------------------------------------
   This is the ONE file to edit when replacing placeholder content.
   Every image, story, film, and contact detail used on the site lives here.

   ⚠️  TEMPORARY IMAGERY
   All photographs currently referenced below are TEMPORARY STOCK IMAGES from
   Unsplash (unsplash.com, free licence), used only to preview the design.
   They are NOT Inciting Minds' work and must be replaced with the studio's own
   photographs before launch. Each one is marked `temp: true`.

   How to replace an image:
     • Put your file in /assets/img/ (e.g. /assets/img/stories/aanya-01.jpg)
     • Set `src: "/assets/img/stories/aanya-01.jpg"` and `temp: false`
     • Update `alt` to describe what is actually in the photograph.
   Unsplash URLs get responsive sizes automatically. For your own files, export
   them at ~2400px on the long edge (JPEG/WebP, quality ~75–80).
   ============================================================================= */

window.IM = {
  /* ---------------------------------------------------------------------------
     STUDIO DETAILS
     Leave a field as "" to hide it on the site (no dead links are rendered).
     --------------------------------------------------------------------------- */
  studio: {
    name: "Inciting Minds",
    city: "Ahmedabad, Gujarat",
    founded: 2017,
    instagram: "https://www.instagram.com/weddingsbyim/",
    instagramHandle: "@weddingsbyim",

    // PLACEHOLDER — add the studio's real enquiry email, e.g. "hello@yourdomain.com"
    email: "",

    // PLACEHOLDER — add the real WhatsApp number in international format,
    // digits only, no "+" or spaces, e.g. "919800000000". Leave "" to hide.
    whatsapp: "",
  },

  /* ---------------------------------------------------------------------------
     ENQUIRY FORM
     The form works client-side today. To actually receive enquiries, connect a
     form service and paste its endpoint below. Any service that accepts a
     standard POST of form fields will work, e.g.:
       • Formspree   → "https://formspree.io/f/xxxxxxx"
       • Getform     → "https://getform.io/f/xxxxxxx"
       • Basin       → "https://usebasin.com/f/xxxxxxx"
       • Your own backend / serverless function URL
     While `endpoint` is "", the form validates and shows a clear "preview mode"
     message — it does NOT pretend the enquiry was delivered.
     --------------------------------------------------------------------------- */
  form: {
    endpoint: "", // PLACEHOLDER — paste your form endpoint here
  },

  /* ---------------------------------------------------------------------------
     HERO (home page) — `desktop` is landscape, `mobile` is a portrait crop.
     --------------------------------------------------------------------------- */
  hero: {
    desktop: {
      src: "https://images.unsplash.com/photo-1727430334140-c21dc3d415f1",
      alt: "A bride and groom sit close in the back seat of a vintage car, black and white",
      temp: true,
    },
    mobile: {
      src: "https://images.unsplash.com/photo-1735052712464-9d24b69be5f5",
      alt: "A bride and groom walk together down a tree-lined path",
      temp: true,
    },
  },

  /* Images used in the home page introduction and "How we see it" section */
  home: {
    intro: [
      { src: "https://images.unsplash.com/photo-1600685912448-8bc35c141e18", alt: "A bride in a red veil, eyes lowered, moments before the ceremony", temp: true },
      { src: "https://images.unsplash.com/photo-1637014387463-a446e89abb68", alt: "A couple embracing in a field at golden hour", temp: true },
    ],
    seeing: [
      { src: "https://images.unsplash.com/photo-1644337111604-aa1816b542a1", alt: "A bride and groom sit together, relaxed, sharing a quiet moment", temp: true },
      { src: "https://images.unsplash.com/photo-1635919254131-cbaa334ef53e", alt: "Family shower flower petals over a groom during a ritual", temp: true },
      { src: "https://images.unsplash.com/photo-1735052713180-2dd81cbe3281", alt: "Close on the couple's hands, her mehndi against his sherwani", temp: true },
    ],
  },

  /* ---------------------------------------------------------------------------
     WEDDING STORIES
     `slug` is used in the URL: /story.html?s=<slug>
     `category` drives the filter on the Stories page — one of:
        "ahmedabad" | "gujarat" | "destination" | "pre-wedding"
     `featured: true` shows the story on the home page (up to 4).
     `film` (optional) is the slug of a film below to embed on the story page.
     Image `layout` options: "full" | "wide" | "left" | "right" | "pair"
       (a "pair" is two consecutive images marked layout: "pair")
     --------------------------------------------------------------------------- */
  stories: [
    {
      slug: "winter-wedding-ahmedabad",
      title: "A winter wedding in Ahmedabad", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Ahmedabad",
      region: "Gujarat",
      category: "ahmedabad",
      season: "Winter",
      celebrations: "Mehndi, wedding ceremony",
      coverage: "Photography & film",
      featured: true,
      film: "the-pheras",
      intro:
        "Placeholder story text. Use two or three sentences to set the scene — the light that morning, the people in the room, the moment the couple will remember first. Keep it specific and personal.",
      cover: { src: "https://images.unsplash.com/photo-1735052711950-c31c729c2a4e", alt: "A bride and groom stand apart on an empty road, looking at each other", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1587271315307-eaebc181c749", alt: "The bride looks down as her dupatta is adjusted", caption: "Getting ready", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283", alt: "The groom kisses the bride's forehead", caption: "A quiet minute", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1", alt: "The couple's joined hands in front of the sacred fire", caption: "The pheras", layout: "right", temp: true },
        { src: "https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848", alt: "The bride and groom stand close together in traditional attire", caption: "After", layout: "left", temp: true },
      ],
    },
    {
      slug: "haldi-morning",
      title: "A haldi morning, all colour and noise", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Ahmedabad",
      region: "Gujarat",
      category: "ahmedabad",
      season: "Spring",
      celebrations: "Haldi",
      coverage: "Photography",
      featured: true,
      intro:
        "Placeholder story text. Describe the family, the laughter, the turmeric that ended up everywhere — the details that make this celebration theirs.",
      cover: { src: "https://images.unsplash.com/photo-1681717165154-00750796278c", alt: "Family members pour haldi over the bride and groom, laughing", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1681717075175-19feb7a6f664", alt: "The bride in yellow, holding a marigold garland and smiling", caption: "Waiting her turn", layout: "left", temp: true },
        { src: "https://images.unsplash.com/photo-1634693343333-9b6013c30d57", alt: "Relatives smear haldi on the bride's face as she laughs", caption: "Everyone joins in", layout: "right", temp: true },
        { src: "https://images.unsplash.com/photo-1697347816275-83728d258959", alt: "Hands covered in turmeric surround the bride's face", caption: "Many hands", layout: "full", temp: true },
        { src: "https://images.unsplash.com/photo-1670774837214-21b88943a6bb", alt: "Bowls of turmeric paste and marigolds on a table", caption: "Details", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1671339911465-7e8c3944a762", alt: "Alta being painted onto the bride's foot", caption: "Alta", layout: "pair", temp: true },
      ],
    },
    {
      slug: "mehndi-evening",
      title: "Mehndi and music, late into the evening", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Across Gujarat",
      region: "Gujarat",
      category: "gujarat",
      season: "Winter",
      celebrations: "Mehndi, sangeet",
      coverage: "Photography & film",
      featured: true,
      intro:
        "Placeholder story text. A few sentences about the evening — who danced first, who cried, what the couple asked you to make sure you caught.",
      cover: { src: "https://images.unsplash.com/photo-1730003873829-09b4b16444c1", alt: "Close-up of a bride's hands covered in intricate mehndi", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97", alt: "Several hands decorated with mehndi held together", caption: "Friends, all in a row", layout: "full", temp: true },
        { src: "https://images.unsplash.com/photo-1781154108609-4a647223f50c", alt: "The couple embrace, the bride wearing yellow flowers", caption: "Between songs", layout: "left", temp: true },
        { src: "https://images.unsplash.com/photo-1684813270065-73dce8b31b92", alt: "Two women show their mehndi and smile", caption: "Sisters", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1619733839322-1e28cdb928a0", alt: "Mehndi on the bride's feet", caption: "Finished", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1583878544826-8f8c418033ed", alt: "Mehndi-covered hands resting on an embroidered lehenga", caption: "Resting hands", layout: "wide", temp: true },
      ],
    },
    {
      slug: "pre-wedding-walk",
      title: "A pre-wedding walk, early light", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Ahmedabad",
      region: "Gujarat",
      category: "pre-wedding",
      season: "Monsoon",
      celebrations: "Pre-wedding shoot",
      coverage: "Photography & film",
      featured: true,
      intro:
        "Placeholder story text. Pre-wedding shoots are a chance to get comfortable in front of the camera — mention where you went and what made the couple laugh.",
      cover: { src: "https://images.unsplash.com/photo-1735052712425-f44a4d4b6cd7", alt: "A couple embrace under a red lattice structure, framed by leaves", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1735052713120-2323c8ac72e9", alt: "The bride twirls in her lehenga on a quiet road", caption: "One more spin", layout: "left", temp: true },
        { src: "https://images.unsplash.com/photo-1735052710643-5c9348f7dd0c", alt: "The couple stand together beside a sculptural white wall", caption: "Shade", layout: "right", temp: true },
        { src: "https://images.unsplash.com/photo-1753801896048-0b9772a3cd32", alt: "A couple walk across a green lawn, seen from a distance", caption: "From across the park", layout: "full", temp: true },
        { src: "https://images.unsplash.com/photo-1753947674135-f7ffb57356e9", alt: "The couple stroll hand in hand through a lush garden", caption: "Walking back", layout: "wide", temp: true },
      ],
    },
    {
      slug: "baraat-at-dusk",
      title: "A baraat at dusk, and the pheras after", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Across Gujarat",
      region: "Gujarat",
      category: "gujarat",
      season: "Winter",
      celebrations: "Baraat, varmala, pheras",
      coverage: "Photography & film",
      film: "baraat-at-night",
      intro:
        "Placeholder story text. Capture the energy of the baraat and the stillness of the ceremony that followed — the contrast is often where the story lives.",
      cover: { src: "https://images.unsplash.com/photo-1640952616902-a406e4ebb681", alt: "The groom is lifted by his family during the varmala as the bride laughs", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "The groom arrives in a decorated carriage as fireworks go off", caption: "Arrival", layout: "left", temp: true },
        { src: "https://images.unsplash.com/photo-1670296047577-36c2c1281a85", alt: "The groom dances with his arm raised during the baraat", caption: "The baraat", layout: "right", temp: true },
        { src: "https://images.unsplash.com/photo-1612872642947-931dc3bcb5ac", alt: "Elders guide the groom through a ritual at the mandap", caption: "Guided by family", layout: "full", temp: true },
        { src: "https://images.unsplash.com/photo-1672701896496-ebe86f095e4c", alt: "Close-up of joined hands and a rose garland", caption: "Hands joined", layout: "pair", temp: true },
        { src: "https://images.unsplash.com/photo-1587271339318-2e78fdf79586", alt: "An offering of flowers held in cupped hands with red bangles", caption: "Offering", layout: "pair", temp: true },
      ],
    },
    {
      slug: "destination-by-the-river",
      title: "A destination wedding by the river", // PLACEHOLDER title
      couple: "Couple names — placeholder",
      location: "Destination",
      region: "India",
      category: "destination",
      season: "Autumn",
      celebrations: "Wedding ceremony, portraits",
      coverage: "Photography",
      intro:
        "Placeholder story text. For destination weddings, say a little about the place and how the couple's families made it feel like home.",
      cover: { src: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d", alt: "A couple in wedding attire stand on a rock beside a river", temp: true },
      images: [
        { src: "https://images.unsplash.com/photo-1764286954620-28029fbae9b6", alt: "The couple lean their heads together, wearing heavy floral garlands", caption: "Garlanded", layout: "full", temp: true },
        { src: "https://images.unsplash.com/photo-1769776820288-6323be041a1f", alt: "The bride and groom smile at each other under trees", caption: "Under the trees", layout: "left", temp: true },
        { src: "https://images.unsplash.com/photo-1722953544597-57a8ba8eed44", alt: "The couple pose in front of a floral backdrop", caption: "Family portraits, after", layout: "right", temp: true },
        { src: "https://images.unsplash.com/photo-1583878545126-2f1ca0142714", alt: "The couple sit by a pool with trees behind them", caption: "A pause by the water", layout: "wide", temp: true },
      ],
    },
  ],

  /* ---------------------------------------------------------------------------
     FILMS
     For each film, set ONE of:
       • youtube: "VIDEO_ID"           (e.g. from youtube.com/watch?v=VIDEO_ID)
       • vimeo:   "VIDEO_ID"           (e.g. from vimeo.com/VIDEO_ID)
       • file:    "/assets/video/name.mp4"  (self-hosted; keep it compressed)
     If none is set, the player shows a clearly labelled placeholder.
     Films never autoplay with sound.
     --------------------------------------------------------------------------- */
  films: [
    {
      slug: "the-pheras",
      title: "The pheras", // PLACEHOLDER title
      kind: "Wedding film",
      location: "Ahmedabad",
      featured: true,
      youtube: "", // PLACEHOLDER
      vimeo: "",   // PLACEHOLDER
      file: "",    // PLACEHOLDER
      description: "Placeholder description — one line about the film: whose day, and what it feels like.",
      poster: { src: "https://images.unsplash.com/photo-1621801306185-8c0ccf9c8eb8", alt: "Film still: the couple's hands, her mehndi and red bangles, in low light", temp: true },
    },
    {
      slug: "baraat-at-night",
      title: "Baraat at night", // PLACEHOLDER title
      kind: "Highlight film",
      location: "Gujarat",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder description — one line about the film.",
      poster: { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "Film still: the groom in a lit carriage under fireworks", temp: true },
    },
    {
      slug: "under-the-lights",
      title: "Under the lights", // PLACEHOLDER title
      kind: "Wedding film",
      location: "Ahmedabad",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder description — one line about the film.",
      poster: { src: "https://images.unsplash.com/photo-1722952934531-8e6b39c6f928", alt: "Film still: the bride and groom smile beneath strings of warm lights", temp: true },
    },
    {
      slug: "varmala",
      title: "Varmala", // PLACEHOLDER title
      kind: "Highlight film",
      location: "Gujarat",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder description — one line about the film.",
      poster: { src: "https://images.unsplash.com/photo-1633104502699-b2ecf0fee294", alt: "Film still: the couple exchange garlands", temp: true },
    },
    {
      slug: "before-the-vows",
      title: "Before the vows", // PLACEHOLDER title
      kind: "Pre-wedding film",
      location: "Ahmedabad",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder description — one line about the film.",
      poster: { src: "https://images.unsplash.com/photo-1724847665609-c648e04dda32", alt: "Film still: a couple stand together in an evening street", temp: true },
    },
  ],

  /* About & contact page images */
  about: {
    // PLACEHOLDER — no image set: a designed placeholder frame is shown instead.
    // Add a real studio or team portrait: { src: "/assets/img/studio.jpg", alt: "…" }
    portrait: null,
    wide: { src: "https://images.unsplash.com/photo-1779475559689-a19f9c339352", alt: "A couple in wedding attire laugh together", temp: true },
  },
  contact: {
    image: { src: "https://images.unsplash.com/photo-1619516388835-2b60acc4049e", alt: "A bride in a red sari stands among green trees", temp: true },
  },
};
