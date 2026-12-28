/* =============================================================================
   INCITING MINDS — "A DAY, UNFOLDING"
   SITE CONTENT & CONFIGURATION
   -----------------------------------------------------------------------------
   This is the ONE file to edit when replacing placeholder content.
   Every image, story, chapter, film and contact detail lives here.

   ⚠️  TEMPORARY IMAGERY
   Every photograph referenced below is a TEMPORARY STOCK IMAGE from Unsplash
   (unsplash.com, free licence), used only to preview the design. They are NOT
   Inciting Minds' work. Each is marked `temp: true`. While any image is
   temporary, keep `previewMode: true` so the footer says so.

   Replacing an image:
     • Put the file in /assets/img/ (e.g. /assets/img/stories/aanya/before-01.jpg)
     • Set `src: "/assets/img/stories/aanya/before-01.jpg"` and `temp: false`
     • Rewrite `alt` to describe what is really in the frame.
   Unsplash URLs get responsive sizes automatically. Export your own files at
   ~2400px on the long edge (JPEG or WebP, quality ~75–80).
   Optional `focus: [x, y]` (0–1) keeps the subject in frame when cropped
   (works for Unsplash URLs; for your own files, crop before exporting).
   ============================================================================= */

window.IM = {
  /* Set to false once every `temp: true` image has been replaced. */
  previewMode: true,

  /* ---------------------------------------------------------------------------
     STUDIO DETAILS — leave a field "" to hide it (no dead links are rendered)
     --------------------------------------------------------------------------- */
  studio: {
    name: "Inciting Minds",
    city: "Ahmedabad, Gujarat",
    founded: 2017,
    instagram: "https://www.instagram.com/weddingsbyim/",
    instagramHandle: "@weddingsbyim",
    email: "",    // PLACEHOLDER — e.g. "hello@yourdomain.com"
    whatsapp: "", // PLACEHOLDER — digits only with country code, e.g. "919800000000"
  },

  /* ---------------------------------------------------------------------------
     ENQUIRY FORM — paste a form endpoint to actually receive enquiries:
       Formspree "https://formspree.io/f/xxxx", Getform, Basin, or your backend.
     While "", the form validates and then says clearly that nothing was sent.
     --------------------------------------------------------------------------- */
  form: { endpoint: "" }, // PLACEHOLDER

  /* ---------------------------------------------------------------------------
     HOME — the opening spread
     --------------------------------------------------------------------------- */
  home: {
    // The first image: a quiet, early-morning detail.
    opening: { src: "https://images.unsplash.com/photo-1724856605003-6a8fe56ee789", alt: "A red lehenga and an ivory sherwani hang side by side on a sunlit brick wall", focus: [0.5, 0.42], temp: true },
    // A small detail frame laid over the opening spread.
    detail: { src: "https://images.unsplash.com/photo-1722078497443-8b8797381034", alt: "Close-up of an ivory safa with a gold chain, waiting on a table", temp: true },
    // "How we work" — three small frames with editor's notes
    approach: [
      { src: "https://images.unsplash.com/photo-1644337111604-aa1816b542a1", alt: "A bride and groom sit together between rituals, relaxed", temp: true },
      { src: "https://images.unsplash.com/photo-1635919254131-cbaa334ef53e", alt: "Family shower petals over the groom during a ritual", temp: true },
      { src: "https://images.unsplash.com/photo-1735052713180-2dd81cbe3281", alt: "Close on the couple's hands, her mehndi against his sherwani", temp: true },
    ],
    // Small frame shown beside the closing invitation
    closing: { src: "https://images.unsplash.com/photo-1724847665609-c648e04dda32", alt: "A couple walk through a garden strung with evening lights", temp: true },
  },

  /* ---------------------------------------------------------------------------
     WEDDING STORIES
     URL: /story.html?s=<slug>
     `composition` sets how the story appears on Home/Stories:
        "spread" | "trio" | "tall" | "bleed"
     `featured: true` shows it on Home (first four are used).
     `film` (optional) = slug of a film below.
     CHAPTERS move through the day. Names, times and notes are EDITABLE EXAMPLES,
     not claims about a real wedding. `tone` sets the page light for that chapter:
        "dawn" | "day" | "gold" | "dusk" | "night"
     Block types inside a chapter:
        { type: "image", layout: "bleed" | "wide" | "left" | "right" | "detail", image }
        { type: "pair", images: [a, b] }
        { type: "sheet", label, frames: [image + caption + note] }   ← contact sheet
        { type: "text", text }
        { type: "film" }                                              ← embeds story.film
     Every image may carry `caption` (small print) and `note` (handwritten aside).
     --------------------------------------------------------------------------- */
  stories: [
    /* ----- FULL EXAMPLE STORY — every feature is used here ----- */
    {
      slug: "winter-wedding-ahmedabad",
      title: "Two days in December", // EXAMPLE — replace
      couple: "Aanya & Kabir",       // EXAMPLE NAMES — replace with real couple (with permission)
      location: "Ahmedabad",
      venue: "Venue name — placeholder",
      region: "Gujarat",
      season: "Winter",
      coverage: "Photography & film",
      celebrations: "Mehndi, wedding ceremony",
      featured: true,
      composition: "spread",
      film: "the-pheras",
      intro: "It started with two outfits drying in the morning sun and ended, close to midnight, with the two of them in the back seat of a borrowed car.", // EXAMPLE
      note: "the light that morning!", // handwritten aside on Home/Stories
      cover: { src: "https://images.unsplash.com/photo-1735052711950-c31c729c2a4e", alt: "A bride and groom stand apart on a tree-lined road, looking at each other", temp: true },
      preview: [
        { src: "https://images.unsplash.com/photo-1678805408312-04e5fd7a9dcc", alt: "Detail of an ivory sherwani with a red pocket square", temp: true },
        { src: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1", alt: "The couple's joined hands in front of the sacred fire", temp: true },
      ],
      chapters: [
        {
          id: "before", title: "Before", time: "07:40", tone: "dawn",
          note: "everyone pretending to be calm",
          text: "The quiet hours. Clothes pressed and waiting, hands drying, cousins in and out of the room.",
          blocks: [
            { type: "image", layout: "wide", image: { src: "https://images.unsplash.com/photo-1722078514112-8fc9f3dc332e", alt: "A folded ivory and gold safa on a table, soft morning light", caption: "The safa, waiting", temp: true } },
            { type: "pair", images: [
              { src: "https://images.unsplash.com/photo-1587271315307-eaebc181c749", alt: "The bride looks down as her mother adjusts her maang tikka", caption: "Final touches", note: "her mother's hands", temp: true },
              { src: "https://images.unsplash.com/photo-1678805408312-04e5fd7a9dcc", alt: "Detail of an ivory sherwani with a red pocket square", caption: "His side of the house", temp: true },
            ] },
            { type: "sheet", label: "Contact sheet — the hands", frames: [
              { src: "https://images.unsplash.com/photo-1605009188444-6e07f066cf49", alt: "Mehndi-covered hands adjusting a pearl ring", caption: "The ring her grandmother wore", note: "keep — the pearls", temp: true },
              { src: "https://images.unsplash.com/photo-1674884060571-96a46a9a7a72", alt: "A hand with a single mehndi medallion resting on a blue embroidered sleeve", caption: "A cousin's simpler design", note: "colour!", temp: true },
              { src: "https://images.unsplash.com/photo-1533939361134-4135bbb3658c", alt: "A mehndi-patterned hand against a white curtain", caption: "Drying by the window", note: "quiet one", temp: true },
              { src: "https://images.unsplash.com/photo-1623217509141-6f735087b50c", alt: "A bride holds up her palm to show her mehndi, face softly out of focus", caption: "Showing it off", note: "her face, just behind", temp: true },
              { src: "https://images.unsplash.com/photo-1640672692872-146ddcd2f23b", alt: "Mehndi-covered feet resting on a pink cushion on the grass", caption: "Feet up, finally", note: "ha", temp: true },
              { src: "https://images.unsplash.com/photo-1522389903690-657f5318cf1b", alt: "Close-up of hands with mehndi and a diamond ring over another hand", caption: "His ring, her hand", note: "lead frame?", temp: true },
            ] },
            { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1613665667184-81bb9b8605e2", alt: "The bride's hands rest on her embroidered red lehenga, bangles stacked", caption: "Ten minutes to go", temp: true } },
          ],
        },
        {
          id: "ceremony", title: "The ceremony", time: "11:20", tone: "day",
          note: "nobody looked at the camera. good.",
          text: "Smoke from the fire, the priest's voice, both families leaning in. We stayed low and close, and mostly out of the way.",
          blocks: [
            { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1600685912448-8bc35c141e18", alt: "The bride, veiled in red, folds her hands at the start of the ceremony", caption: "Arriving at the mandap", temp: true } },
            { type: "image", layout: "bleed", image: { src: "https://images.unsplash.com/photo-1612872642947-931dc3bcb5ac", alt: "Elders guide the groom through a ritual at the mandap", caption: "Guided by family", note: "his uncle, every step", temp: true } },
            { type: "pair", images: [
              { src: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1", alt: "The couple's joined hands in front of the sacred fire", caption: "The pheras", temp: true },
              { src: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283", alt: "The groom kisses the bride's forehead after the vows", caption: "Just after", temp: true },
            ] },
            { type: "film" },
          ],
        },
        {
          id: "people", title: "The people", time: "16:30", tone: "gold",
          note: "the real guest list",
          text: "Aunts with opinions, a nephew who wouldn't leave the groom's side, the uncles who sat in the same spot all afternoon.",
          blocks: [
            { type: "image", layout: "wide", image: { src: "https://images.unsplash.com/photo-1587012521796-6359d3678f2a", alt: "Women in red and gold saris gather around the bride, laughing", caption: "The aunts' corner", temp: true } },
            { type: "pair", images: [
              { src: "https://images.unsplash.com/photo-1757598079921-8e71c7347a22", alt: "The groom on horseback with a young nephew sitting in front of him", caption: "His co-pilot", note: "would not get down", temp: true },
              { src: "https://images.unsplash.com/photo-1639575668910-9a14063add58", alt: "Older men in red turbans sit on the ground together, talking", caption: "Same spot, all afternoon", temp: true },
            ] },
            { type: "image", layout: "detail", image: { src: "https://images.unsplash.com/photo-1709109566592-2762ab28f207", alt: "Women sit close together on the floor, deep in conversation", caption: "Somewhere, a story being retold", temp: true } },
          ],
        },
        {
          id: "after", title: "After", time: "22:50", tone: "night",
          note: "the frame they'll print",
          text: "The lights still on, the music winding down. A few minutes when it was finally just the two of them.",
          blocks: [
            { type: "image", layout: "bleed", image: { src: "https://images.unsplash.com/photo-1727430334140-c21dc3d415f1", alt: "The couple sit close in the back seat of a vintage car, black and white", caption: "The ride home", temp: true } },
            { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1722952934708-749c22eb2e58", alt: "The couple stand together under warm string lights at night", caption: "Under the lights", temp: true } },
            { type: "text", text: "Placeholder closing line for this story — one honest sentence about how the day ended. Replace with the studio's own words." },
          ],
        },
      ],
    },

    /* ----- Shorter example stories ----- */
    {
      slug: "haldi-morning",
      title: "Turmeric everywhere", // EXAMPLE
      couple: "Couple names — placeholder",
      location: "Ahmedabad",
      venue: "Family home — placeholder",
      region: "Gujarat",
      season: "Spring",
      coverage: "Photography",
      celebrations: "Haldi",
      featured: true,
      composition: "trio",
      intro: "A haldi where nobody stayed clean for long, least of all the photographers.", // EXAMPLE
      note: "so loud. so good.",
      cover: { src: "https://images.unsplash.com/photo-1681717165154-00750796278c", alt: "Family members pour haldi over the bride and groom, laughing", temp: true },
      preview: [
        { src: "https://images.unsplash.com/photo-1681717075175-19feb7a6f664", alt: "The bride in yellow holding a marigold garland", temp: true },
        { src: "https://images.unsplash.com/photo-1670774837214-21b88943a6bb", alt: "Bowls of turmeric paste and marigolds on a table", temp: true },
      ],
      chapters: [
        { id: "before", title: "Before", time: "08:15", tone: "dawn", note: "", text: "Marigolds strung, turmeric mixed, the bride waiting her turn.", blocks: [
          { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1681717075175-19feb7a6f664", alt: "The bride in yellow holding a marigold garland", caption: "Waiting her turn", temp: true } },
          { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1670774837214-21b88943a6bb", alt: "Bowls of turmeric paste and marigolds on a table", caption: "Mixed by her aunt", temp: true } },
        ] },
        { id: "people", title: "The people", time: "10:30", tone: "gold", note: "everyone joins in", text: "Then everyone joined in.", blocks: [
          { type: "image", layout: "bleed", image: { src: "https://images.unsplash.com/photo-1697347816275-83728d258959", alt: "Hands covered in turmeric surround the bride's face", caption: "Many hands", temp: true } },
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1634693343333-9b6013c30d57", alt: "Relatives smear haldi on the bride's face as she laughs", caption: "No escape", temp: true },
            { src: "https://images.unsplash.com/photo-1671339911465-7e8c3944a762", alt: "Alta being painted onto the bride's foot", caption: "Alta", temp: true },
          ] },
        ] },
      ],
    },
    {
      slug: "mehndi-evening",
      title: "Mehndi, late into the evening", // EXAMPLE
      couple: "Couple names — placeholder",
      location: "Across Gujarat",
      venue: "Venue — placeholder",
      region: "Gujarat",
      season: "Winter",
      coverage: "Photography & film",
      celebrations: "Mehndi, sangeet",
      featured: true,
      composition: "tall",
      intro: "Six hours of mehndi, two playlists fighting for the speaker, and a bride who refused to sit still.", // EXAMPLE
      note: "her sister did the left hand",
      cover: { src: "https://images.unsplash.com/photo-1730003873829-09b4b16444c1", alt: "Close-up of a bride's hands covered in intricate mehndi", temp: true },
      preview: [],
      chapters: [
        { id: "before", title: "Before", time: "15:00", tone: "day", note: "", text: "The cones came out after lunch.", blocks: [
          { type: "image", layout: "wide", image: { src: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97", alt: "Several hands decorated with mehndi held together", caption: "Friends, all in a row", temp: true } },
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1684813270065-73dce8b31b92", alt: "Two women show their mehndi and smile", caption: "Sisters", temp: true },
            { src: "https://images.unsplash.com/photo-1619733839322-1e28cdb928a0", alt: "Mehndi on the bride's feet", caption: "Finished", temp: true },
          ] },
        ] },
        { id: "after", title: "After", time: "21:40", tone: "dusk", note: "", text: "Then the music took over.", blocks: [
          { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1781154108609-4a647223f50c", alt: "The couple embrace, the bride wearing yellow flowers", caption: "Between songs", temp: true } },
          { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1583878544826-8f8c418033ed", alt: "Mehndi-covered hands resting on an embroidered lehenga", caption: "Resting hands", temp: true } },
        ] },
      ],
    },
    {
      slug: "pre-wedding-walk",
      title: "A walk before the wedding", // EXAMPLE
      couple: "Couple names — placeholder",
      location: "Ahmedabad",
      venue: "Location — placeholder",
      region: "Gujarat",
      season: "Monsoon",
      coverage: "Photography & film",
      celebrations: "Pre-wedding shoot",
      featured: true,
      composition: "bleed",
      intro: "No schedule, one rule: if it stopped being fun, we'd stop. It didn't.", // EXAMPLE
      note: "",
      cover: { src: "https://images.unsplash.com/photo-1735052712425-f44a4d4b6cd7", alt: "A couple embrace under a red lattice structure, framed by leaves", temp: true },
      preview: [],
      chapters: [
        { id: "before", title: "Early light", time: "06:50", tone: "dawn", note: "", text: "We met before the city woke up.", blocks: [
          { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1735052713120-2323c8ac72e9", alt: "The bride twirls in her lehenga on a quiet road", caption: "One more spin", temp: true } },
          { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1735052710643-5c9348f7dd0c", alt: "The couple stand together beside a sculptural white wall", caption: "Shade", temp: true } },
        ] },
        { id: "after", title: "Walking back", time: "08:30", tone: "day", note: "", text: "The best frames came on the way back to the car.", blocks: [
          { type: "image", layout: "bleed", image: { src: "https://images.unsplash.com/photo-1753801896048-0b9772a3cd32", alt: "A couple walk across a green lawn, seen from a distance", caption: "From across the park", temp: true } },
          { type: "image", layout: "wide", image: { src: "https://images.unsplash.com/photo-1753947674135-f7ffb57356e9", alt: "The couple stroll hand in hand through a lush garden", caption: "Walking back", temp: true } },
        ] },
      ],
    },
    {
      slug: "baraat-at-dusk",
      title: "A baraat at dusk", // EXAMPLE
      couple: "Couple names — placeholder",
      location: "Across Gujarat",
      venue: "Venue — placeholder",
      region: "Gujarat",
      season: "Winter",
      coverage: "Photography & film",
      celebrations: "Baraat, varmala",
      composition: "spread",
      film: "baraat-at-night",
      intro: "Fireworks, a carriage, and a groom who was lifted so high during the varmala that the bride had to jump.", // EXAMPLE
      note: "she made it",
      cover: { src: "https://images.unsplash.com/photo-1640952616902-a406e4ebb681", alt: "The groom is lifted by his family during the varmala as the bride laughs", temp: true },
      preview: [],
      chapters: [
        { id: "arrival", title: "Arrival", time: "18:40", tone: "dusk", note: "", text: "The baraat arrived loud and late, as it should.", blocks: [
          { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "The groom arrives in a decorated carriage as fireworks go off", caption: "Arrival", temp: true } },
          { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1670296047577-36c2c1281a85", alt: "The groom dances with his arm raised during the baraat", caption: "The baraat", temp: true } },
        ] },
        { id: "ceremony", title: "Varmala", time: "20:10", tone: "night", note: "", text: "Then the garlands.", blocks: [
          { type: "pair", images: [
            { src: "https://images.unsplash.com/photo-1672701896496-ebe86f095e4c", alt: "Close-up of joined hands and a rose garland", caption: "Hands joined", temp: true },
            { src: "https://images.unsplash.com/photo-1587271339318-2e78fdf79586", alt: "An offering of flowers held in cupped hands with red bangles", caption: "Offering", temp: true },
          ] },
          { type: "film" },
        ] },
      ],
    },
    {
      slug: "destination-by-the-river",
      title: "By the river", // EXAMPLE
      couple: "Couple names — placeholder",
      location: "Destination",
      venue: "Venue — placeholder",
      region: "India",
      season: "Autumn",
      coverage: "Photography",
      celebrations: "Wedding ceremony, portraits",
      composition: "tall",
      intro: "Two families, one long drive, and a riverbank that became the meeting point for everyone.", // EXAMPLE
      note: "",
      cover: { src: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d", alt: "A couple in wedding attire stand on a rock beside a river", temp: true },
      preview: [],
      chapters: [
        { id: "ceremony", title: "The ceremony", time: "12:00", tone: "day", note: "", text: "Garlands heavy enough to need two hands.", blocks: [
          { type: "image", layout: "wide", image: { src: "https://images.unsplash.com/photo-1764286954620-28029fbae9b6", alt: "The couple lean their heads together, wearing heavy floral garlands", caption: "Garlanded", temp: true } },
        ] },
        { id: "after", title: "After", time: "17:20", tone: "gold", note: "", text: "Portraits, in the last of the light.", blocks: [
          { type: "image", layout: "left", image: { src: "https://images.unsplash.com/photo-1769776820288-6323be041a1f", alt: "The bride and groom smile at each other under trees", caption: "Under the trees", temp: true } },
          { type: "image", layout: "right", image: { src: "https://images.unsplash.com/photo-1722953544597-57a8ba8eed44", alt: "The couple pose in front of a floral backdrop", caption: "Family portraits", temp: true } },
        ] },
      ],
    },
  ],

  /* ---------------------------------------------------------------------------
     FILMS — set ONE of youtube / vimeo / file per film. Never autoplays sound.
       youtube: "VIDEO_ID"   (youtube.com/watch?v=VIDEO_ID)
       vimeo:   "VIDEO_ID"   (vimeo.com/VIDEO_ID)
       file:    "/assets/video/name.mp4" (self-hosted; keep it compressed)
     With none set, the player shows a clearly labelled placeholder.
     `reel` is just an editorial label on the poster.
     --------------------------------------------------------------------------- */
  films: [
    {
      slug: "the-pheras", reel: "01", featured: true,
      title: "The pheras", kind: "Wedding film", location: "Ahmedabad", // EXAMPLE
      story: "winter-wedding-ahmedabad",
      youtube: "", vimeo: "", file: "", // PLACEHOLDER — add the real film
      description: "Placeholder — one line about this film: whose day it is, and how it feels to watch.",
      poster: { src: "https://images.unsplash.com/photo-1621801306185-8c0ccf9c8eb8", alt: "Film still: the couple's hands, her mehndi and red bangles, in low light", temp: true },
    },
    {
      slug: "baraat-at-night", reel: "02",
      title: "Baraat at night", kind: "Highlight film", location: "Gujarat",
      story: "baraat-at-dusk",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder — one line about this film.",
      poster: { src: "https://images.unsplash.com/photo-1781077128735-ee92e7377d78", alt: "Film still: the groom in a lit carriage under fireworks", temp: true },
    },
    {
      slug: "under-the-lights", reel: "03",
      title: "Under the lights", kind: "Wedding film", location: "Ahmedabad",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder — one line about this film.",
      poster: { src: "https://images.unsplash.com/photo-1722952934531-8e6b39c6f928", alt: "Film still: the bride and groom smile beneath strings of warm lights", temp: true },
    },
    {
      slug: "varmala", reel: "04",
      title: "Varmala", kind: "Highlight film", location: "Gujarat",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder — one line about this film.",
      poster: { src: "https://images.unsplash.com/photo-1633104502699-b2ecf0fee294", alt: "Film still: the couple exchange garlands", temp: true },
    },
    {
      slug: "before-the-vows", reel: "05",
      title: "Before the vows", kind: "Pre-wedding film", location: "Ahmedabad",
      youtube: "", vimeo: "", file: "",
      description: "Placeholder — one line about this film.",
      poster: { src: "https://images.unsplash.com/photo-1753947674135-f7ffb57356e9", alt: "Film still: a couple stroll hand in hand through a garden", temp: true },
    },
  ],

  about: {
    // PLACEHOLDER — no image yet: a designed placeholder frame is shown.
    // Add a real studio or team portrait: { src: "/assets/img/studio.jpg", alt: "…" }
    portrait: null,
    frame: { src: "https://images.unsplash.com/photo-1779475559689-a19f9c339352", alt: "A couple in wedding attire laugh together", temp: true },
  },
  contact: {
    image: { src: "https://images.unsplash.com/photo-1619516388835-2b60acc4049e", alt: "A bride in a red sari stands among green trees", temp: true },
  },
};
