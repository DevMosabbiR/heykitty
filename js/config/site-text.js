/* ============================================================
   js/config/site-text.js — ★ সাইটের সব লেখা এক জায়গায় ★
   ============================================================
   এই ফাইলে আছে homepage-এর সব লেখা: উপরের announcement,
   hero-র headline, section-এর heading, 3 steps, final CTA,
   FAQ প্রশ্ন-উত্তর, footer-এর লেখা।
   ★ লেখা বদলাতে শুধু এখানে বদলাও — design/code-এ হাত
     দিতে হবে না, পুরো সাইটে নিজে নিজে বদলে যাবে।
   ★ <em>...</em> এর ভেতরের লেখা রঙিন/italic দেখায়।
   ★ FAQ-র {name} জায়গায় সাইটের নাম নিজে নিজে বসে।
   (Template-এর লেখা এখানে নেই — সেগুলো প্রতিটা template-এর
    নিজের ফাইলে, js/templates/<category>/ ফোল্ডারে।)
   ============================================================ */

window.SITE_TEXT = {

  /* ---------- উপরের announcement bar (ঘুরে ঘুরে দেখায়) ---------- */
  announcements: [
    "✨ New templates just added — go peek!",
    "🎂 Plans from ৳49/week · Pay with bKash · Ready in 2 minutes",
    "🌸 Send a digital bouquet with a secret note",
    "🎄 Decorate a wish tree with your friends"
  ],

  /* ---------- Hero (homepage-এর সবার উপরের অংশ) ---------- */
  hero: {
    liveSuffix: "people creating right now",
    pagesMadeSuffix: "pages made with love",
    headlineHTML: "Build a pocket-sized website<br>for <em>someone you adore</em>",
    sub: "Choose a design, drop in your message and favourite photos, then share one sweet link anywhere.",
    perfectFor: "Perfect for",
    occasions: ["birthdays 🎂", "anniversaries 🌹", "saying sorry 🥺",
      "Valentine proposals 💘", "wedding invites 💍", "just because ✨"],
    badges: ["From ৳49/week", "Pay with bKash", "⏱ Ready in 2 minutes"],
    ctaPrimary: "Start making ✨",
    ctaSecondary: "See all templates",
    appCard: { title: "A bouquet with a hidden note",
      small: "Choose blooms, add a song, and unlock it on their special morning.",
      cta: "Make a bouquet →" }
  },

  /* ---------- Season promo strip (hero-র উপরে) ---------- */
  seasonPromo: { title: "A wish tree friends can decorate",
    small: "Hang notes, tiny gifts and warm wishes on one shared tree.",
    cta: "Grow my tree →" },

  /* ---------- Homepage-এর section গুলোর heading ---------- */
  sections: {
    feeling: { eyebrow: "start here",
      headingHTML: "Which feeling are you <em>sending?</em>",
      sub: "Tap an occasion and we will line up matching designs.",
      justAdded: "Just added", flowers: "Send flowers",
      flowersSmall: "Digital bouquet", tree: "Wish tree",
      treeSmall: "Friends decorate it", comingSoon: "Coming soon 🐾" },
    fresh: { eyebrow: "fresh out of the oven",
      headingHTML: "New <em>templates</em> ✨" },
    appDuo: {
      flowers: { eyebrow: "digital flowers", title: "A bouquet that keeps a secret",
        body: "Arrange the blooms, tuck in a note and song, then reveal it when their day arrives.",
        cta: "Send flowers →" },
      tree: { eyebrow: "shared wish tree", title: "Let everyone hang a wish",
        body: "Friends add ornaments, letters and little gifts until the whole tree sparkles.",
        cta: "Decorate a tree →" } },
    steps: { eyebrow: "easy as 1, 2, 3",
      headingHTML: "Done in three <em>little moves</em>",
      items: [
        ["Pick a design", "From birthdays to big apologies, start with the mood that fits them best."],
        ["Add your words and photos", "Replace the starter lines, add your pictures, and watch the phone preview update."],
        ["Send the link", "Copy your private link, post it in a chat, or turn it into a printable QR."]
      ] },
    gallery: { eyebrow: "made with love on KittyLove",
      headingHTML: "Pick your <em>template</em>",
      sub: "Open a design and turn it into their surprise." },
    guidesHeadingHTML: "Guides, ideas <em>and examples</em>",
    browseHeadingHTML: "Browse every <em>template</em>",
    browseEmpty: "Fresh designs are being planted here 🌱",
    faqHeadingHTML: "Before you <em>start</em>"
  },

  /* ---------- Final CTA banner ---------- */
  finalCta: { eyebrow: "psst… they will love it",
    headingHTML: "Send feelings as a <em>little website.</em>",
    body: "Add your photos, your words, your song — then send it before bedtime.",
    button: "Make one now",
    badges: ["From ৳49/week", "bKash payment", "Ready in 2 minutes"] },

  /* ---------- About / stats অংশ ---------- */
  about: {
    body: "A surprise website maker for your favourite people. Make a birthday page, an anniversary story, an apology, a wedding invitation or a Valentine proposal — add your words, photos and song, and get a private link to send on WhatsApp. Nothing to install, no code — plans start at ৳49/week.",
    statsLabels: ["pages made", "templates", "made this week", "per week, via bKash"],
    mostMadeHeading: "Most made this week 🐾",
    mostMadeNote: "Counts refresh through the day · KittyLove is made for sweet surprises in Bangladesh and beyond."
  },

  /* ---------- Footer ---------- */
  footer: { taglineSuffix: ". Ready in 2 minutes.",
    notePrefix: "🐾 Made with love on KittyLove · ",
    noteSuffix: " pages made" },

  /* ---------- FAQ (প্রশ্ন, উত্তর) ---------- */
  faqs: [
    ["What is {name}?",
     "A maker for tiny surprise websites — birthdays, anniversaries, apologies, Valentine proposals and more. Pick a template, add your words, photos and song, and get a private link to send them. No app, no code."],
    ["How much does it cost?",
     "Browsing and previewing every design is free. To create and share your own pages you pick a plan: Weekly ৳49, Monthly ৳199, or Yearly ৳1999 — paid with bKash."],
    ["How do I make a page for someone?",
     "Pick a template, type over the sample words, swap in your photos, press “Create my page”, and send the link. Most people finish in a couple of minutes."],
    ["How do I share my page?",
     "You get a link plus WhatsApp, Facebook, Instagram, X and YouTube share buttons and a QR code you can download or print."],
    ["Who can see the page I make?",
     "Only people who have the link. Pages are not listed anywhere on the site."],
    ["Do I need to install an app or know how to code?",
     "No. Everything happens in your browser, on a phone or a computer."],
    ["Can I add my own photos?",
     "Yes — every photo slot in a template can hold a photo from your phone or computer."],
    ["What kind of photos can I upload?",
     "JPG, PNG, WebP or GIF. Large photos are shrunk in your browser before they are added, so they stay quick on mobile data. Videos can't be uploaded."],
    ["Can I put a password on my page?",
     "Yes, on templates with a lock screen. You choose the passcode they type on the keypad before the page opens."],
    ["Can I add a countdown?",
     "Some templates count down to a date — your wedding day, anniversary or the day you meet again. You pick the date while you customise."],
    ["Can I change the music?",
     "On templates with songs, paste a Spotify track link and it plays right on the page."],
    ["Can I change my page after I make it?",
     "Yes — open My pages in your account, tap Edit, change anything and save. Your link stays exactly the same."]
  ]
};
