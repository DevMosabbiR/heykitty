/* ============================================================
   app.js — সব page + routing (hash দিয়ে)
   ------------------------------------------------------------
   Page গুলো: Home, Templates, Category, Template detail,
   Preview, Editor, Share, Recipient page, My pages, Pricing,
   Payment, Login, Sign up, Account, Admin, Flowers, Tree,
   Guides, About, Privacy, Contact।
   Data আসে js/core/backend.js থেকে (Supabase)।
   Homepage-এর লেখা আসে js/config/site-text.js থেকে —
   লেখা বদলাতে ওই ফাইলে যাও, এখানে না।
   নতুন template/category যোগ করলে এখানে কিছু বদলাতে হয় না।
   ============================================================ */

(function () {
  var app = document.getElementById("app");
  var creatingNow = 22;

  /* ---------- ছোট helper ---------- */
  function esc(s) { return TL.esc(s); }
  function badgeLabel(b) {
    return { new: "✨ New", trending: "🔥 Trending", recommended: "💖 Recommended" }[b] || b;
  }
  function phoneMock(tpl, small) {
    return '<div class="card-phone' + (small ? " small" : "") +
      '" style="--g1:' + tpl.gradient[0] + ";--g2:" + tpl.gradient[1] +
      ";--accent:" + tpl.accent + '">' +
      '<img class="card-cover-img" src="assets/covers/' + tpl.id + '.webp" alt="" loading="lazy" onerror="this.remove()">' +
      '<div class="card-phone-emoji">' + tpl.emoji + "</div>" +
      '<div class="card-phone-title">' + esc(tpl.name.replace(/\s*[^\w\s'?:.,-]+\s*$/, "")) + "</div>" +
      '<div class="card-phone-btn">Tap to open →</div></div>';
  }
  function cardHTML(tpl) {
    var cat = getCategory(tpl.category);
    return '<article class="tpl-card">' +
      '<a class="tpl-thumb" href="#/template/' + tpl.id + '">' + phoneMock(tpl) +
        (tpl.badges.length
          ? '<span class="tpl-badge">' + badgeLabel(tpl.badges[0]) + "</span>" : "") +
      "</a>" +
      '<div class="tpl-card-body"><h3>' + esc(tpl.name) + "</h3>" +
      '<p class="tpl-meta">' + cat.emoji + " " + esc(cat.name) +
        " · 📸 " + tpl.photoCount + " photos" +
        (tpl.music ? " · 🎵 Music" : "") + (tpl.lock ? " · 🔐 Lock" : "") +
        (tpl.free ? ' · <b style="color:#16a34a">FREE</b>' : "") + "</p>" +
      '<div class="tpl-actions">' +
        '<a class="btn btn-ghost" href="#/preview/' + tpl.id + '">Preview ↗</a>' +
        '<a class="btn btn-primary" href="#/customize/' + tpl.id + '">Customize</a>' +
      "</div></div></article>";
  }

  /* ---------- Gallery (search + sort + filter + load more) ---------- */
  function mountGallery(container, initialFilter) {
    var state = { q: "", sort: "newest", filter: initialFilter || "all", shown: 18 };
    function filtered() {
      var list = TEMPLATES.slice();
      if (state.filter === "new") list = list.filter(function (t) { return t.badges.indexOf("new") >= 0; });
      else if (state.filter === "trending") list = list.filter(function (t) { return t.badges.indexOf("trending") >= 0; });
      else if (state.filter === "recommended") list = list.filter(function (t) { return t.badges.indexOf("recommended") >= 0; });
      else if (state.filter !== "all") list = list.filter(function (t) { return t.category === state.filter; });
      if (state.q) {
        var q = state.q.toLowerCase();
        list = list.filter(function (t) {
          return t.name.toLowerCase().indexOf(q) >= 0 ||
            getCategory(t.category).name.toLowerCase().indexOf(q) >= 0;
        });
      }
      if (state.sort === "newest") list.reverse();
      else if (state.sort === "az") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else if (state.sort === "new") list.sort(function (a, b) {
        return (b.badges.indexOf("new") >= 0) - (a.badges.indexOf("new") >= 0);
      });
      else list.sort(function (a, b) {
        /* Our picks: badge score অনুযায়ী */
        var score = function (t) {
          return (t.badges.indexOf("trending") >= 0 ? 2 : 0) +
                 (t.badges.indexOf("recommended") >= 0 ? 1 : 0) +
                 (t.badges.indexOf("new") >= 0 ? 1 : 0);
        };
        return score(b) - score(a);
      });
      return list;
    }
    function chips() {
      var defs = [
        ["all", "All " + TEMPLATES.length],
        ["new", "New " + TEMPLATES.filter(function (t) { return t.badges.indexOf("new") >= 0; }).length],
        ["trending", "Trending " + TEMPLATES.filter(function (t) { return t.badges.indexOf("trending") >= 0; }).length],
        ["recommended", "Recommended " + TEMPLATES.filter(function (t) { return t.badges.indexOf("recommended") >= 0; }).length]
      ].concat(CATEGORIES.map(function (c) {
        return [c.id, c.emoji + " " + c.name + " " + templatesInCategory(c.id).length];
      }));
      return defs.map(function (d) {
        return '<button class="chip' + (state.filter === d[0] ? " active" : "") +
          '" data-filter="' + d[0] + '">' + esc(d[1]) + "</button>";
      }).join("");
    }
    function render() {
      var list = filtered();
      container.innerHTML =
        '<div class="gallery-tools">' +
          '<input class="search-input" type="search" placeholder="🔍 Search templates…" value="' + esc(state.q) + '">' +
          '<select class="sort-select" aria-label="Sort templates">' +
            '<option value="newest"' + (state.sort === "newest" ? " selected" : "") + ">Newest first</option>" +
            '<option value="picks"' + (state.sort === "picks" ? " selected" : "") + ">Our picks</option>" +
            '<option value="new"' + (state.sort === "new" ? " selected" : "") + ">New first</option>" +
            '<option value="az"' + (state.sort === "az" ? " selected" : "") + ">A to Z</option>" +
          "</select></div>" +
        ((document.body.classList.contains('kitty-app') || window.innerWidth <= 640)
          ? '<select class="sort-select" id="filterSelect" style="width:100%;margin:10px 0;padding:14px;font-size:15px">' +
            [["all","All " + TEMPLATES.length],["new","New"],["trending","Trending"],["recommended","Recommended"]].concat(CATEGORIES.map(function(c){return [c.id,c.emoji+" "+c.name+" "+templatesInCategory(c.id).length];})).map(function(d){return '<option value="'+d[0]+'"'+(state.filter===d[0]?' selected':'')+'>'+esc(d[1])+'</option>';}).join("") + '</select>'
          : '<div class="chip-row">' + chips() + "</div>") +
        (state.q ? '<p class="muted">' + list.length + ' template' +
          (list.length === 1 ? "" : "s") + ' for "' + esc(state.q) + '"</p>' : "") +
        (list.length
          ? '<div class="tpl-grid">' + list.slice(0, state.shown).map(cardHTML).join("") + "</div>"
          : '<div class="empty-state"><div class="scene-emoji">🐾</div>' +
            (state.q
              ? "<h3>No templates found</h3><p>Try another word.</p>"
              : "<h3>Coming soon</h3><p>New designs for this feeling are on the way. " +
                "Peek at the templates we have today!</p>") + "</div>") +
        (list.length > state.shown
          ? '<div class="center"><button class="btn btn-ghost btn-big" id="loadMore">' +
            "See more designs (" + (list.length - state.shown) + " more)</button></div>"
          : "");
      var search = container.querySelector(".search-input");
      search.addEventListener("input", function () {
        state.q = search.value; state.shown = 18;
        var pos = search.selectionStart;
        render();
        var again = container.querySelector(".search-input");
        again.focus(); again.setSelectionRange(pos, pos);
      });
      container.querySelector(".sort-select").addEventListener("change", function (e) {
        state.sort = e.target.value; render();
      });
      var fs = container.querySelector("#filterSelect");
      if (fs) { var tools = container.querySelector(".gallery-tools"); tools.appendChild(fs); fs.style.cssText = "flex:1 1 45%;width:auto;margin:0;height:52px;box-sizing:border-box;font-size:15px"; }
      if (fs) fs.addEventListener("change", function () { state.filter = fs.value; state.shown = 18; render(); });
      container.querySelectorAll("[data-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.filter = btn.dataset.filter; state.shown = 18; render();
        });
      });
      var more = container.querySelector("#loadMore");
      if (more) more.addEventListener("click", function () {
        state.shown += 18; render();
      });
    }
    render();
  }

  /* ---------- Guides + FAQ data (original লেখা) ---------- */
  var GUIDES = [
    { slug: "valentines-website-guide", emoji: "🎂", category: "birthday",
      title: "A birthday page she will keep reopening",
      intro: "A birthday page is a tiny gift she opens with one tap: your photos, a letter in your words, maybe a song. Here is how to make one in a few minutes — and how to make it land.",
      steps: ["Pick a design that feels like her: cute, dreamy, funny or romantic.",
        "Write your letter. Use her nickname and one memory only the two of you share.",
        "Add photos from different times: your first trip, a silly selfie, a recent one.",
        "Set the extras: a passcode (her birthday works well), a countdown, or a song.",
        "Send the link at exactly midnight on WhatsApp, or hide the QR code in her gift."],
      tips: ["Keep the letter personal rather than long — three short parts beat one long essay.",
        "Write the way you actually talk to her. Inside jokes make it unmistakably yours."] },
    { slug: "birthday-surprise-for-boyfriend", emoji: "🎁", category: "birthday",
      title: "Birthday surprise ideas for him, step by step",
      intro: "He says he doesn't want anything. He is lying — he wants this. A playful page with your photos and a cake he has to blow out.",
      steps: ["Choose a fun template — balloon popping and cake candles work great.",
        "Add your funniest photos together, not just the posed ones.",
        "Write one line for each year you've known him.",
        "Add his favourite song with a Spotify link.",
        "Send it when he wakes up, with zero context. Let him tap."],
      tips: ["A passcode he has to guess (your anniversary date) makes it a mini game.",
        "End with a plan: dinner, a trip, or his favourite snack waiting."] },
    { slug: "wedding-invitation-website", emoji: "💍", category: "wedding",
      title: "One wedding link for every guest",
      intro: "A wedding invitation your guests open like a gift: your photos, the venue, a countdown to the big day — all in one cute link you can send on WhatsApp.",
      steps: ["Pick the wedding template and add your names and a favourite photo of you two.",
        "Write the invitation letter: date, time, venue and a warm line for your guests.",
        "Set the countdown to your wedding day so everyone feels it coming closer.",
        "Add your song, then send the link to family groups — or print the QR code on the card.",
        "Guests reply right on the page, and their wishes land in your mailbox."],
      tips: ["Use a soft, bright couple photo on the first screen — it sets the whole mood.",
        "Send the link again one week before, with the venue location, as a gentle reminder."] },
    { slug: "anniversary-website-ideas", emoji: "🌹", category: "anniversary",
      title: "Anniversary pages that tell your story",
      intro: "Years together deserve more than a caption. Build a small page that walks through your story, photo by photo.",
      steps: ["Pick an anniversary template and add photos in order, oldest first.",
        "Caption each photo with where you were and what you remember.",
        "Write about one hard season you survived together — honesty melts people.",
        "Set a countdown to your next anniversary or a trip you're planning.",
        "Share the link over dinner, or print the QR code inside a card."],
      tips: ["Mention a tiny habit of theirs you love. Specific beats grand.",
        "Promise one concrete thing for the year ahead."] },
    { slug: "birthday-website-for-best-friend", emoji: "👯", category: "friendship",
      title: "A birthday page for your favourite bestie",
      intro: "Your bestie has seen every version of you. Celebrate them with a page full of evidence.",
      steps: ["Pick a friendship or birthday template with lots of photo slots.",
        "Use the embarrassing photos. That's the whole point.",
        "Caption them like a documentary narrator.",
        "Add the song you both scream-sing in the car.",
        "Drop the link in the group chat at midnight."],
      tips: ["Include one sincere line among the jokes — that's the part they'll screenshot.",
        "Make matching pages for each other every year. Traditions are cute."] }
  ];

  var FAQS = SITE_TEXT.faqs.map(function (f) {
    return [f[0].replace("{name}", SITE_CONFIG.name), f[1]];
  });

  var MOST_MADE = [
    ["kitty-birthday-cake", 2089], ["kitty-love-letter", 1640],
    ["kitty-love-promise", 1133], ["kitty-wedding-invite", 980]
  ];

  /* ---------- Header / footer ---------- */
  function renderChrome() {
    document.title = SITE_CONFIG.name + " — " + SITE_CONFIG.tagline;
    var user = Backend.currentUser();
    var authNav = user
      ? '<a href="#/account">👤 Account</a>' +
        (user.isAdmin ? '<a href="#/admin">🛠 Admin</a>' : "") +
        '<a href="#/my-pages" class="nav-my-pages">My pages</a>' +
        '<button class="link-btn nav-logout" id="navLogout">Log out</button>'
      : '<a href="#/login">Log in</a>' +
        '<a class="nav-my-pages" href="#/signup">Sign up</a>';
    document.getElementById("siteHeader").innerHTML =
      '<a class="logo" href="#/"><img src="assets/kittylove-logo-small.webp" alt="KittyLove" style="height:44px;width:auto;display:block"></a>' +
      '<nav class="main-nav">' +
        '<a href="#/templates">Templates</a><a href="#/pricing">Pricing</a>' +
        '<a href="#/guides">Guides</a><a href="#/about">About</a>' +
         '<a href="#/contact">Contact</a><button class="link-btn kitty-bell-btn" onclick="kittyBell()" style="padding:4px"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3a6 6 0 0 0-6 6v3.5L4 17h16l-2-4.5V9a6 6 0 0 0-6-6Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0" fill="#ec4899" stroke="#be185d" stroke-width="1.2"/><circle cx="12" cy="5.2" r="1.4" fill="#fff7ed"/><circle cx="18.5" cy="5.5" r="3" fill="#ec4899" stroke="#fff" stroke-width="1.4"/></svg></button>' + authNav +
      "</nav>";
    var logout = document.getElementById("navLogout");
    if (logout) logout.addEventListener("click", function () {
      Backend.signOut().then(function () {
        TL.toast("Logged out. See you soon 🐱");
        location.hash = "#/";
        route();
      });
    });
    document.getElementById("siteFooter").innerHTML =
      '<div class="footer-grid">' +
        "<div><img src=\"assets/kittylove-logo-small.webp\" alt=\"KittyLove\" style=\"height:40px;width:auto\">" +
        "<p>" + esc(SITE_CONFIG.tagline) + esc(SITE_TEXT.footer.taglineSuffix) + "</p>" +
        TL.socialIconsHTML(SITE_CONFIG.socialLinks) + "</div>" +
        "<div><h4>Templates</h4>" + CATEGORIES.map(function (c) {
          return '<a href="#/category/' + c.id + '">' + c.emoji + " " + esc(c.name) + "</a>";
        }).join("") + '<a href="#/templates">All templates</a></div>' +
        "<div><h4>More</h4>" +
          '<a href="#/flowers">🌸 Send flowers</a><a href="#/tree">🎄 Wish tree</a>' +
          '<a href="#/pricing">💳 Pricing</a><a href="#/guides">Guides</a>' +
          '<a href="#/my-pages">My pages</a></div>' +
        "<div><h4>Site</h4>" +
          '<a href="#/about">About</a><a href="#/privacy">Privacy</a><a href="#/terms">Terms & Refund</a>' +
          '<a href="#/contact">Contact</a></div>' +
      "</div>" +
      '<p class="footer-note">' + esc(SITE_TEXT.footer.notePrefix) + TL.totalMade().toLocaleString() +
      esc(SITE_TEXT.footer.noteSuffix) + "</p>" +
      '<p class="footer-note">© 2027 Dev MosabbiR · KittyLove. All rights reserved. Unauthorized copying or use is prohibited.</p>';
  }

  var announcements = SITE_TEXT.announcements;
  var annIdx = 0;
  setInterval(function () {
    var bar = document.getElementById("announceBar");
    if (bar) { annIdx = (annIdx + 1) % announcements.length; bar.textContent = announcements[annIdx]; }
    creatingNow = Math.max(14, Math.min(34, creatingNow + Math.round(Math.random() * 4 - 2)));
    var el = document.getElementById("creatingNow");
    if (el) el.textContent = creatingNow;
  }, 4000);

  /* ---------- Pages ---------- */
  function homePage() {
    var newOnes = TEMPLATES.filter(function (t) { return t.badges.indexOf("new") >= 0; });
    var occasions = SITE_TEXT.hero.occasions;
    app.innerHTML =
      '<section class="hero">' +
        '<span class="sticker s1" aria-hidden="true">🎂</span>' +
        '<span class="sticker s2" aria-hidden="true">💌</span>' +
        '<span class="sticker s3" aria-hidden="true">🌸</span>' +
        '<span class="sticker s4" aria-hidden="true">🎈</span>' +
        '<span class="sticker s5" aria-hidden="true">⭐</span>' +
        '<span class="sticker s6" aria-hidden="true">🐾</span>' +
        '<p class="live-line">● <span id="creatingNow">' + creatingNow +
          "</span> " + esc(SITE_TEXT.hero.liveSuffix) + " · " + TL.totalMade().toLocaleString() +
          " " + esc(SITE_TEXT.hero.pagesMadeSuffix) + "</p>" +
        "<h1>" + SITE_TEXT.hero.headlineHTML + "</h1>" +
        "<p class=\"hero-sub\">" + esc(SITE_TEXT.hero.sub) + "</p>" +
        '<p class="hero-perfect">' + esc(SITE_TEXT.hero.perfectFor) + ' <strong id="occasion">' + occasions[0] + "</strong></p>" +
        '<div class="hero-badges"><span>🎨 ' + TEMPLATES.length + ' cute designs</span>' +
          SITE_TEXT.hero.badges.map(function (b) { return "<span>" + esc(b) + "</span>"; }).join("") + "</div>" +
        '<div class="hero-cta">' +
          '<a class="btn btn-primary btn-big" href="#templates-gallery">' + esc(SITE_TEXT.hero.ctaPrimary) + '</a>' +
          '<a class="btn btn-ghost btn-big" href="#/templates">' + esc(SITE_TEXT.hero.ctaSecondary) + '</a>' +
        "</div>" +
        '<div class="hero-duo">' +
        '<a class="hero-app-card" href="#/tree"><span class="hero-app-art">🎄</span><span><strong>' + esc(SITE_TEXT.seasonPromo.title) + '</strong><small>' + esc(SITE_TEXT.seasonPromo.small) + '</small></span><span>' + esc(SITE_TEXT.seasonPromo.cta) + '</span></a>' +
        '<a class="hero-app-card" href="#/flowers"><span class="hero-app-art">💐</span><span><strong>' + esc(SITE_TEXT.hero.appCard.title) + '</strong><small>' + esc(SITE_TEXT.hero.appCard.small) + '</small></span><span>' + esc(SITE_TEXT.hero.appCard.cta) + '</span></a></div>' +
      "</section>" +

      '<section class="section"><p class="eyebrow">' + esc(SITE_TEXT.sections.feeling.eyebrow) + '</p>' +
        "<h2>" + SITE_TEXT.sections.feeling.headingHTML + "</h2>" +
        '<p class="muted">' + esc(SITE_TEXT.sections.feeling.sub) + '</p>' +
        '<div class="category-grid">' +
          CATEGORIES.map(function (c) {
            var catCover = {birthday:"kitty-balloon-birthday",valentine:"kitty-rosy-us",wedding:"kitty-dream-wedding",anniversary:"kitty-candle-cuddles",apology:"kitty-forgive-me",friendship:"kitty-day-one-bestie",eid:"kitty-night-sky","islamic-mahfil":"kitty-night-sky",tour:"kitty-sunny-wish","new-year":"kitty-new-year-2027",other:"kitty-you-shine"}[c.id];
            return '<a class="category-card" href="#/category/' + c.id + '">' +
              (catCover ? '<img class="category-cover" src="assets/covers/' + catCover + '.webp" alt="" loading="lazy" onerror="this.remove()">' : "") +
              '<span class="category-emoji">' + c.emoji +
              "</span><strong>" + esc(c.name) + "</strong><small>" +
              (templatesInCategory(c.id).length
                ? templatesInCategory(c.id).length + " designs"
                : SITE_TEXT.sections.feeling.comingSoon) + "</small></a>";
          }).join("") +
          '<a class="category-card" href="#/templates"><img class="category-cover" src="assets/covers/kitty-birthday-sparkle.webp" alt="" loading="lazy" onerror="this.remove()"><span class="category-emoji">✨</span><strong>' + esc(SITE_TEXT.sections.feeling.justAdded) + '</strong>' +
            "<small>" + newOnes.length + " designs</small></a>" +
          '<a class="category-card" href="#/flowers"><img class="category-cover" src="assets/covers/kitty-rosy-us.webp" alt="" loading="lazy" onerror="this.remove()"><span class="category-emoji">🌸</span><strong>' + esc(SITE_TEXT.sections.feeling.flowers) + '</strong>' +
            "<small>" + esc(SITE_TEXT.sections.feeling.flowersSmall) + "</small></a>" +
          '<a class="category-card" href="#/tree"><img class="category-cover" src="assets/covers/kitty-snow-globe.webp" alt="" loading="lazy" onerror="this.remove()"><span class="category-emoji">🎄</span><strong>' + esc(SITE_TEXT.sections.feeling.tree) + '</strong>' +
            "<small>" + esc(SITE_TEXT.sections.feeling.treeSmall) + "</small></a>" +
        "</div></section>" +

      '<section class="section fresh-section"><p class="eyebrow">' + esc(SITE_TEXT.sections.fresh.eyebrow) + '</p>' +
        "<h2>" + SITE_TEXT.sections.fresh.headingHTML + "</h2>" +
        '<div class="carousel">' + newOnes.map(function (t) {
          return '<a class="carousel-card" href="#/template/' + t.id + '">' +
            phoneMock(t, true) + "<strong>" + esc(t.name) + "</strong></a>";
        }).join("") + "</div></section>" +

      '<section class="section app-duo" aria-label="More ways to surprise">' +
        '<a class="app-card app-card-flowers" href="#/flowers"><img class="app-card-illus" src="assets/illustrations/flowers.jpg" alt="" loading="lazy"><span class="app-card-copy"><small>' + esc(SITE_TEXT.sections.appDuo.flowers.eyebrow) + '</small><strong>' + esc(SITE_TEXT.sections.appDuo.flowers.title) + '</strong><span>' + esc(SITE_TEXT.sections.appDuo.flowers.body) + '</span><b>' + esc(SITE_TEXT.sections.appDuo.flowers.cta) + '</b></span></a>' +
        '<a class="app-card app-card-tree" href="#/tree"><img class="app-card-illus" src="assets/illustrations/tree.jpg" alt="" loading="lazy"><span class="app-card-copy"><small>' + esc(SITE_TEXT.sections.appDuo.tree.eyebrow) + '</small><strong>' + esc(SITE_TEXT.sections.appDuo.tree.title) + '</strong><span>' + esc(SITE_TEXT.sections.appDuo.tree.body) + '</span><b>' + esc(SITE_TEXT.sections.appDuo.tree.cta) + '</b></span></a>' +
      '</section>' +

      '<section class="section steps-section"><p class="eyebrow">' + esc(SITE_TEXT.sections.steps.eyebrow) + '</p>' +
        "<h2>" + SITE_TEXT.sections.steps.headingHTML + "</h2>" +
        '<div class="steps-grid">' +
          SITE_TEXT.sections.steps.items.map(function (s, i) {
            return '<div class="step-card"><img class="step-illus" src="assets/illustrations/step' + (i + 1) + '.jpg" alt="" loading="lazy"><span>' + (i + 1) + '</span><h3>' +
              esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>';
          }).join("") +
        "</div></section>" +

      '<section class="section" id="templates-gallery"><p class="eyebrow">' + esc(SITE_TEXT.sections.gallery.eyebrow) + '</p>' +
        "<h2>" + SITE_TEXT.sections.gallery.headingHTML + "</h2><p class=\"muted\">" + esc(SITE_TEXT.sections.gallery.sub) + "</p>" +
        '<div id="homeGallery"></div></section>' +

      '<section class="banner cta-banner"><p class="eyebrow">' + esc(SITE_TEXT.finalCta.eyebrow) + '</p>' +
        "<h2>" + SITE_TEXT.finalCta.headingHTML + "</h2>" +
        "<p>" + esc(SITE_TEXT.finalCta.body) + "</p>" +
        '<a class="btn btn-primary btn-big" href="#templates-gallery">' + esc(SITE_TEXT.finalCta.button) + '</a>' +
        '<div class="hero-badges">' + SITE_TEXT.finalCta.badges.map(function (b) { return "<span>" + esc(b) + "</span>"; }).join("") + '</div>' +
      "</section>" +

      '<section class="section"><h2>What is ' + esc(SITE_CONFIG.name) + "?</h2>" +
        "<p>" + esc(SITE_TEXT.about.body) + "</p>" +
        '<div class="stats-grid">' +
          "<div><strong>" + TL.totalMade().toLocaleString() + "</strong><small>" + esc(SITE_TEXT.about.statsLabels[0]) + "</small></div>" +
          "<div><strong>" + TEMPLATES.length + "</strong><small>" + esc(SITE_TEXT.about.statsLabels[1]) + "</small></div>" +
          "<div><strong>" + Math.round(TL.totalMade() * 0.14).toLocaleString() + "</strong><small>" + esc(SITE_TEXT.about.statsLabels[2]) + "</small></div>" +
          "<div><strong>৳49</strong><small>" + esc(SITE_TEXT.about.statsLabels[3]) + "</small></div>" +
        "</div>" +
        "<h3>" + esc(SITE_TEXT.about.mostMadeHeading) + "</h3><ol class=\"most-made\">" +
          MOST_MADE.map(function (m) {
            var t = getTemplate(m[0]);
            return t ? '<li><a href="#/template/' + t.id + '">' + esc(t.name) + "</a>" +
              "<span>" + m[1].toLocaleString() + " pages</span></li>" : "";
          }).join("") + "</ol><p class=\"muted small\">" + esc(SITE_TEXT.about.mostMadeNote) + "</p></section>" +

      '<section class="section"><h2>' + SITE_TEXT.sections.guidesHeadingHTML + '</h2><div class="guide-list">' +
        GUIDES.map(function (g) {
          return '<a href="#/guide/' + g.slug + '">' + g.emoji + " " + esc(g.title) + "</a>";
        }).join("") + "</div></section>" +

      '<section class="section browse-all"><h2>' + SITE_TEXT.sections.browseHeadingHTML + '</h2>' +
        CATEGORIES.map(function (c) {
          var list = templatesInCategory(c.id);
          return '<div class="browse-group"><h3 class="browse-head" role="button" tabindex="0">' + c.emoji + " " + esc(c.name) + ' templates <span class="browse-arrow">▾</span></h3>' +
            (list.length ? '<div class="browse-links">' + list.map(function (t) {
              return '<a href="#/template/' + t.id + '">' + esc(t.name) + "</a>";
            }).join("") + "</div>" : '<p class="muted">' + esc(SITE_TEXT.sections.browseEmpty) + '</p>') + "</div>";
        }).join("") + "</section>" +

      '<section class="section faq-section"><h2>' + SITE_TEXT.sections.faqHeadingHTML + '</h2>' +
        FAQS.map(function (f) {
          return '<details class="faq"><summary>' + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>";
        }).join("") + "</section>";

    mountGallery(document.getElementById("homeGallery"), "all");
    document.querySelectorAll(".browse-head").forEach(function (h) {
      h.addEventListener("click", function () {
        if (window.innerWidth > 640) return;
        h.parentElement.classList.toggle("open");
      });
    });
    var occ = 0;
    var occTimer = setInterval(function () {
      var el = document.getElementById("occasion");
      if (!el) { clearInterval(occTimer); return; }
      occ = (occ + 1) % occasions.length;
      el.textContent = occasions[occ];
    }, 2200);
    if (location.hash === "#templates-gallery") {
      document.getElementById("templates-gallery").scrollIntoView();
    }
  }

  function templatesPage() {
    app.innerHTML = '<section class="section"><h1>All ' + TEMPLATES.length +
      ' website templates</h1><p class="muted">Every design, one gallery. ' +
      'Search, filter, preview — then make it yours.</p><div id="allGallery"></div></section>';
    mountGallery(document.getElementById("allGallery"), "all");
  }

  function categoryPage(id) {
    var cat = getCategory(id);
    var count = templatesInCategory(id).length;
    app.innerHTML = '<section class="section"><p class="eyebrow">' + cat.emoji +
      ' Category</p><h1>' + esc(cat.name) + ' templates</h1><p class="muted">' +
      esc(cat.description) + (count
        ? ' (' + count + ' designs)'
        : ' Fresh designs are coming soon 🐾') +
      '</p><div id="catGallery"></div></section>';
    mountGallery(document.getElementById("catGallery"), id);
  }

  function detailPage(id) {
    var tpl = getTemplate(id);
    if (!tpl) return notFound();
    var cat = getCategory(tpl.category);
    var d = TL.templateDefaults(tpl);
    var related = templatesInCategory(tpl.category)
      .filter(function (t) { return t.id !== tpl.id; }).slice(0, 4);
    var others = TEMPLATES.filter(function (t) { return t.category !== tpl.category; }).slice(0, 4);
    app.innerHTML =
      '<section class="section detail">' +
        '<p class="breadcrumb"><a href="#/templates">Templates</a> / ' +
          '<a href="#/category/' + cat.id + '">' + esc(cat.name) + "</a> / " + esc(tpl.name) + "</p>" +
        '<div class="detail-grid"><div class="detail-mock">' + phoneMock(tpl) + "</div>" +
        "<div><p class=\"eyebrow\">" + esc(cat.name) + " website template</p>" +
        "<h1>" + esc(tpl.name) + "</h1><p>" + esc(tpl.tagline) + " It has room for " +
          tpl.photoCount + " of your photos" + (tpl.music ? " and plays music" : "") +
          ". Change every line to your own words and share it with one link.</p>" +
        '<div class="chip-row static">' +
          "<span class=\"chip\">✍️ Your own words</span>" +
          "<span class=\"chip\">📸 " + tpl.photoCount + " photos</span>" +
          (tpl.music ? "<span class=\"chip\">🎵 Music</span>" : "") +
          (tpl.lock ? "<span class=\"chip\">🔐 Passcode lock</span>" : "") +
          (tpl.countdown ? "<span class=\"chip\">⏳ Countdown</span>" : "") +
          "<span class=\"chip\">💳 Plans from ৳49/week</span></div>" +
        '<div class="detail-actions">' +
          '<a class="btn btn-primary btn-big" href="#/customize/' + tpl.id + '">Make it yours</a>' +
          '<a class="btn btn-ghost btn-big" href="#/preview/' + tpl.id + '">See a live preview ↗</a>' +
        "</div></div></div>" +

        "<h2>Parts you can personalise</h2><ul class=\"check-list\">" +
          TL.editableParts(tpl).map(function (p) { return "<li>✔ " + esc(p) + "</li>"; }).join("") +
          "<li>✔ " + tpl.photoCount + " photos from your phone or computer</li></ul>" +

        "<h2>Starter wording</h2><p class=\"muted\">This is only the opening draft — rewrite every line in your voice.</p>" +
          '<blockquote class="sample-words">' + esc(d.title) + "<br>" + esc(d.subtitle) +
          "<br><em>" + esc(d.buttonText) + "</em></blockquote>" +

        "<h2>From template to link</h2><ol class=\"how-list\">" +
          "<li><strong>Open it.</strong> Tap “Make it yours” and log in. Nothing to install.</li>" +
          "<li><strong>Make it yours.</strong> Type over the sample words, add your photos. The preview updates as you go.</li>" +
          "<li><strong>Send it.</strong> Press “Create my page” and share the link on WhatsApp or Instagram, or show the QR code.</li></ol>" +

        "<h2>Ideas to make it personal</h2><ul class=\"how-list\">" +
          "<li>Start with one small memory only the two of you would recognise.</li>" +
          "<li>Use photos where they look relaxed and happy, not only posed portraits.</li>" +
          "<li>End with a plan, promise or invitation so the page keeps going after the tap.</li></ul>" +
        "<div class=\"faq-section\"><h2>Template questions</h2>" +
          [['How much does ' + tpl.name + " cost?",
            "Previewing is free. Creating and sharing needs a plan: Weekly ৳49, Monthly ৳199 or Yearly ৳1999, paid with bKash."],
           ["Can I add my own photos?",
            "Yes. It has " + tpl.photoCount + " photo spots, and each one can be swapped for a photo from your phone or computer."],
           ["How do I send it?",
            "When you press “Create my page” you get a link, share buttons, and a QR code. Only people with the link can open it."],
           ["Can I change the page after I make it?",
            "Yes. Open My pages in your account, tap Edit, change what you like and save. Your link stays the same."]]
          .map(function (f) {
            return '<details class="faq"><summary>' + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>";
          }).join("") + "</div>" +

        (related.length
          ? "<h2>More " + esc(cat.name.toLowerCase()) + " templates</h2>" +
            '<div class="tpl-grid">' + related.map(cardHTML).join("") + "</div>"
          : "") +
          '<p><a href="#/category/' + cat.id + '">See all ' + esc(cat.name.toLowerCase()) + " templates →</a></p>" +
        "<h2>More designs to explore</h2>" +
          '<div class="tpl-grid">' + others.map(cardHTML).join("") + "</div>" +
          '<p><a href="#/templates">See all ' + TEMPLATES.length + " templates →</a></p>" +
      "</section>";
  }

  function previewPage(id) {
    var tpl = getTemplate(id);
    if (!tpl) return notFound();
    app.innerHTML =
      '<section class="recipient-standalone">' +
      '<div id="previewMount"></div>' +
      '<p class="recipient-brand preview-brand">👀 Live preview · <img src="assets/kittylove-favicon-small.png" alt="" style="height:22px;width:22px;vertical-align:middle;border-radius:6px"> Made with <a href="#/">' +
      esc(SITE_CONFIG.name) + "</a> · heykitty.site</p></section>";
    TL.renderTemplate(document.getElementById("previewMount"), tpl, null, {});
  }


  /* Share button গুলো — WhatsApp, Facebook, Instagram, X, YouTube, QR সব এক জায়গায় */
  function shareButtonsHTML(link, msg) {
    var text = encodeURIComponent(msg + " " + link);
    var url = encodeURIComponent(link);
    return '<div class="share-actions">' +
      '<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text=' + text + '">💬 WhatsApp</a>' +
      '<a class="btn btn-facebook" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + url + '">f Facebook</a>' +
      '<button class="btn btn-instagram js-share-insta" data-link="' + esc(link) + '">📸 Instagram</button>' +
      '<a class="btn btn-x" target="_blank" rel="noopener" href="https://x.com/intent/tweet?text=' + text + '">𝕏 Post</a>' +
      '<button class="btn btn-youtube js-share-yt" data-link="' + esc(link) + '">▶ YouTube</button>' +
      '<a class="btn btn-linkedin" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '">in LinkedIn</a>' +
      '<button class="btn btn-ghost js-share-qr" data-link="' + esc(link) + '">⬛ QR code</button>' +
    "</div>" +
    '<div class="follow-row"><span>Follow ' + esc(SITE_CONFIG.name) + ' 💖</span>' +
      TL.socialIconsHTML(SITE_CONFIG.socialLinks) + "</div>";
  }
  document.addEventListener("click", function (e) {
    var insta = e.target.closest(".js-share-insta");
    if (insta) {
      TL.copyText(insta.getAttribute("data-link"));
      TL.toast("Link copied — paste it in your Instagram DM or story 📸");
      window.open("https://www.instagram.com/", "_blank");
      return;
    }
    var yt = e.target.closest(".js-share-yt");
    if (yt) {
      TL.copyText(yt.getAttribute("data-link"));
      TL.toast("Link copied — paste it in your YouTube post or description ▶");
      window.open("https://www.youtube.com/", "_blank");
      return;
    }
    var qr = e.target.closest(".js-share-qr");
    if (qr) TL.openQR(qr.getAttribute("data-link"), SITE_CONFIG.name);
  });

  function sharePage(pageId) {
    app.innerHTML = '<section class="section center"><p class="muted">Loading your page… 🐱</p></section>';
    Backend.getPage(pageId).then(function (page) {
      if (!page) {
        app.innerHTML = '<section class="section center"><h1>Page not found 🥺</h1>' +
          '<p class="muted">It may have been deleted.</p>' +
          '<a class="btn btn-primary" href="#/my-pages">Go to My pages</a></section>';
        return;
      }
      var tpl = getTemplate(page.template_id);
      var link = TL.pageLink(page.id);
      var wa = "https://wa.me/?text=" + encodeURIComponent(
        "I made something for you 💌 Open it: " + link);
      var waText = encodeURIComponent("I made something for you 💌 Open it: " + link);
      app.innerHTML =
        '<section class="section share-final">' +
          '<div class="share-final-grid">' +
            '<div class="share-final-main">' +
              '<div class="share-mail-icon">💌</div>' +
              "<h1>Your page is ready!</h1>" +
              '<p class="muted">Send this link to them. Anyone who has it can open your page.</p>' +
              '<div class="share-link-pill"><span>' + esc(link) + '</span>' +
                '<button id="copyLink">Copy</button></div>' +
              '<div class="share-big-row">' +
                '<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text=' + waText + '">💬 Send on WhatsApp</a>' +
                '<button class="btn btn-instagram js-share-insta" data-link="' + esc(link) + '">📸 Share on Instagram</button>' +
              "</div>" +
              '<a class="share-open-btn" href="' + esc(link) + '">↗ Open my page</a>' +
              '<div class="share-big-row">' +
                '<a class="share-soft-btn pink" target="_blank" rel="noopener" href="' + esc(SITE_CONFIG.socialLinks.instagram) + '">📸 Follow me on Instagram</a>' +
                '<a class="share-soft-btn violet" target="_blank" rel="noopener" href="' + esc(SITE_CONFIG.socialLinks.whatsapp) + '">💬 Send feedback</a>' +
              "</div>" +
              '<h3 class="share-extra-title">Make it extra special</h3>' +
              '<a class="share-extra-card" href="#/flowers"><span class="share-extra-emoji">🌹</span>' +
                "<span><strong>Flowers Bloom</strong><small>Free digital bouquet with a note and a song</small></span>" +
                '<span class="share-extra-cta">Make one</span></a>' +
              '<a class="share-extra-card violet-card" href="#/tree"><span class="share-extra-emoji">🎄</span>' +
                "<span><strong>Wish Tree</strong><small>Hang a wish on a cute tree and share it</small></span>" +
                '<span class="share-extra-cta">Open</span></a>' +
              '<p class="share-trust">✔ Trusted by ' + esc(SITE_CONFIG.name) + ' · Fully secure</p>' +
            "</div>" +
            '<aside class="share-qr-panel">' +
              '<div class="share-qr-card"><div class="share-qr-hearts">💗 💖 💕</div>' +
                '<div class="qr-box share-qr-box" id="shareQrBox"></div>' +
                '<div class="share-qr-script">For you 💌</div>' +
                '<div class="qr-watermark">heykitty.site</div></div>' +
              '<button class="share-qr-design-btn js-share-qr" data-link="' + esc(link) + '">🎨 Change design &amp; download</button>' +
              '<p class="muted">Scan to open it on a phone</p>' +
            "</aside>" +
          "</div>" +
          '<h3 class="share-extra-title">More ways to share</h3>' +
          shareButtonsHTML(link, "I made something for you 💌 Open it:") +
          '<div class="share-actions">' +
            (tpl ? '<a class="btn btn-ghost" href="#/customize/' + tpl.id + "/edit/" + page.id + '">✏️ Edit page</a>' : "") +
            '<a class="btn btn-ghost" href="#/my-pages">My pages</a>' +
          "</div>" +
          (tpl ? "<h2>Preview</h2>" +
            '<div class="phone-frame"><div class="phone-notch"></div><div id="sharePreview"></div></div>'
            : "") +
        "</section>";
      if (tpl) {
        TL.renderTemplate(document.getElementById("sharePreview"), tpl,
          page.data && page.data.values, {});
      }
      var qrBox = document.getElementById("shareQrBox");
      if (qrBox && window.QRCode) {
        new QRCode(qrBox, { text: link, width: 190, height: 190,
          colorDark: "#a21caf", colorLight: "#ffffff",
          correctLevel: QRCode.CorrectLevel.H });
        var wm = document.createElement("div");
        wm.className = "qr-center-logo"; wm.textContent = "🐱";
        qrBox.appendChild(wm);
      } else if (qrBox) {
        qrBox.innerHTML = '<p class="qr-offline">QR could not load — copy the link instead 💌</p>';
      }
      document.getElementById("copyLink").addEventListener("click", function () {
        TL.copyText(link);
        this.textContent = "✔ Copied";
      });
      renderChrome();
    }).catch(function (err) {
      app.innerHTML = '<section class="section center"><h1>Oops 🥺</h1><p class="muted">' +
        esc(err.message) + '</p></section>';
    });
  }

  function recipientPage(idOrData) {
    /* পুরনো encode করা link-ও খুলবে (backward compatible) */
    var decoded = idOrData.length > 20 ? TL.decodeData(idOrData) : null;
    if (decoded && decoded.t) {
      return renderRecipient(getTemplate(decoded.t), decoded.v || {}, null);
    }
    app.innerHTML = '<section class="section center"><p class="muted">Opening your surprise… 💌</p></section>';
    Backend.getPage(idOrData).then(function (page) {
      if (!page) return renderRecipient(null, {}, null);
      renderRecipient(getTemplate(page.template_id),
        (page.data && page.data.values) || {}, page);
    }).catch(function () { renderRecipient(null, {}, null); });
  }
  function renderRecipient(tpl, values, page) {
    if (!tpl) {
      app.innerHTML = '<section class="section center"><div class="scene-emoji">💔</div>' +
        "<h1>This link looks broken</h1><p class=\"muted\">Ask them to copy the full link " +
        'and send it again.</p><a class="btn btn-primary" href="#/">Make your own page</a></section>';
      return;
    }
    app.innerHTML =
      '<section class="recipient-standalone">' +
      '<div id="recipientMount"></div>' +
      '<p class="recipient-brand"><img src="assets/kittylove-favicon-small.png" alt="" style="height:22px;width:22px;vertical-align:middle;border-radius:6px"> Made with <a href="#/">' + esc(SITE_CONFIG.name) +
      "</a> · heykitty.site</p></section>";
    var mount = document.getElementById("recipientMount");
    var opts = { recipient: true,
      pageId: page && page.id, ownerId: page && page.owner_id };
    if (tpl.lock && values.passcode) {
      TL.renderLockGate(mount, tpl, values.passcode, function () {
        TL.renderTemplate(mount, tpl, values, opts);
      });
    } else {
      TL.renderTemplate(mount, tpl, values, opts);
    }
  }

  var myPagesTab = "pages";
  function pageDisplay(p) {
    if (p.template_id === "__flowers") {
      return { name: "Digital bouquet 🌸", emoji: "🌸",
        gradient: ["#ffe4ec", "#dcfce7"], accent: "#e75480",
        link: TL.bouquetLink(p.id), edit: "#/flowers" };
    }
    if (p.template_id === "__tree") {
      return { name: "Wish tree 🎄", emoji: "🎄",
        gradient: ["#dcfce7", "#fef3c7"], accent: "#16a34a",
        link: TL.treeLink(p.id), edit: "#/tree" };
    }
    var tpl = getTemplate(p.template_id) || { name: p.title || p.template_id,
      emoji: "💌", gradient: ["#ffe4ec", "#e0e7ff"], accent: "#e75480" };
    return { name: tpl.name, emoji: tpl.emoji, gradient: tpl.gradient,
      accent: tpl.accent, link: TL.pageLink(p.id),
      edit: "#/customize/" + p.template_id + "/edit/" + p.id, tpl: tpl };
  }
  function myPagesPage() {
    if (!Backend.currentUser()) {
      app.innerHTML = '<section class="section center"><div style="text-align:center"><img src="assets/kittylove-logo-small.webp" alt="KittyLove" style="height:64px;width:auto"></div>' +
        "<h1>Log in to see your pages</h1>" +
        '<p class="muted">Your pages live in your account, safe on every device.</p>' +
        '<div class="detail-actions center-actions">' +
        '<a class="btn btn-primary btn-big" href="#/login">Log in</a>' +
        '<a class="btn btn-ghost btn-big" href="#/signup">Sign up</a></div></section>';
      return;
    }
    app.innerHTML = '<section class="section"><h1>My pages</h1>' +
      '<p class="muted">Loading… 🐱</p></section>';
    Promise.all([Backend.listMyPages(), Backend.listMessages()])
      .then(function (results) {
        var pages = results[0], mail = results[1];
        var body = "";
        if (myPagesTab === "pages") {
          body = pages.length ? '<div class="my-pages-grid">' + pages.map(function (p) {
            var d = pageDisplay(p);
            return '<article class="my-page-card">' +
              phoneMock({ id: p.template_id, name: d.name, emoji: d.emoji, gradient: d.gradient,
                accent: d.accent }, true) +
              "<h3>" + esc(d.name) + "</h3>" +
              '<p class="muted small">Made ' + new Date(p.created_at).toLocaleDateString() + "</p>" +
              '<input class="share-mini" readonly value="' + esc(d.link) + '">' +
              '<div class="tpl-actions wrap">' +
                '<button class="btn btn-primary" data-copy="' + esc(d.link) + '">📋 Copy link</button>' +
                (d.tpl ? '<a class="btn btn-ghost" href="' + d.edit + '">Edit page</a>' : "") +
                '<button class="btn btn-ghost" data-qr="' + esc(d.link) + '" data-title="' + esc(d.name) + '">QR code</button>' +
                '<button class="btn btn-danger" data-delete="' + p.id + '">Delete</button>' +
              "</div></article>";
          }).join("") + "</div>"
          : '<div class="empty-state"><div class="scene-emoji">💌</div>' +
            "<h3>No pages yet</h3><p>Make your first tiny website for someone you love.</p>" +
            '<a class="btn btn-primary btn-big" href="#/templates">Choose a template</a></div>';
        } else {
          body = mail.length ? '<div class="mail-list">' + mail.map(function (m) {
            return '<article class="mail-card"><p>“' + esc(m.body) + '”</p>' +
              '<small class="muted">From ' + esc(m.sender_name || "Someone") + " · " +
              new Date(m.created_at).toLocaleString() + "</small></article>";
          }).join("") + "</div>"
          : '<div class="empty-state"><div class="scene-emoji">📭</div>' +
            "<h3>No replies yet</h3><p>When someone replies on your page, " +
            "it will show up here in your mailbox.</p></div>";
        }
        app.innerHTML =
          '<section class="section"><h1>My pages</h1>' +
          '<p class="muted">' + pages.length + " page" +
          (pages.length === 1 ? "" : "s") + " in your account" +
          (SITE_CONFIG.maxMyPages
            ? " (max " + SITE_CONFIG.maxMyPages + ")." : ".") + "</p>" +
          '<div class="tab-row">' +
            '<button class="chip' + (myPagesTab === "pages" ? " active" : "") + '" data-tab="pages">My pages</button>' +
            '<button class="chip' + (myPagesTab === "mailbox" ? " active" : "") + '" data-tab="mailbox">Mailbox' +
              (mail.length ? " (" + mail.length + ")" : "") + "</button>" +
          "</div>" + body + "</section>";
        app.querySelectorAll("[data-tab]").forEach(function (b) {
          b.addEventListener("click", function () { myPagesTab = b.dataset.tab; myPagesPage(); });
        });
        app.querySelectorAll("[data-copy]").forEach(function (b) {
          b.addEventListener("click", function () { TL.copyText(b.dataset.copy); });
        });
        app.querySelectorAll("[data-qr]").forEach(function (b) {
          b.addEventListener("click", function () { TL.openQR(b.dataset.qr, b.dataset.title); });
        });
        app.querySelectorAll("[data-delete]").forEach(function (b) {
          b.addEventListener("click", function () {
            if (!confirm("Delete this page? Its link will stop working.")) return;
            Backend.deletePage(b.dataset.delete).then(function () {
              TL.toast("Page deleted.");
              myPagesPage();
            }).catch(function (err) { TL.toast(err.message); });
          });
        });
      })
      .catch(function (err) {
        app.innerHTML = '<section class="section center"><h1>Oops 🥺</h1><p class="muted">' +
          esc(err.message) + "</p></section>";
      });
  }

  /* Creator-এর social link input (flowers/tree-র শেষে দেখায়) */
  function socialInputsHTML() {
    return '<details class="editor-section social-inputs"><summary>Your social links (optional)</summary>' +
      '<p class="muted small">Shown as icons at the very end. Leave empty to hide.</p>' +
      [["socialFacebook", "Facebook link"], ["socialInstagram", "Instagram link"],
       ["socialX", "X (Twitter) link"], ["socialYoutube", "YouTube link"]]
      .map(function (f) {
        return '<label class="field-label">' + f[1] + "</label>" +
          '<input class="text-input" id="' + f[0] + '" type="url" placeholder="https://…">';
      }).join("") + "</details>";
  }
  function readSocialInputs() {
    var get = function (id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    };
    return { facebook: get("socialFacebook"), instagram: get("socialInstagram"),
      x: get("socialX"), youtube: get("socialYoutube") };
  }

  /* ---------- Flowers mini-app ---------- */
  var FLOWERS = [
    ["🌹","Red Rose","roses red"],["🌹","Rose","roses red"],["🥀","Wilted Rose","roses red"],
    ["🌷","Tulip","red sunny"],["🌸","Cherry Blossom","red white"],["🌺","Hibiscus","red"],
    ["🌻","Sunflower","sunny"],["🌼","Daisy","sunny white"],["💐","Bouquet Mix","red sunny purple"],
    ["🪷","Lotus","red white"],["🪻","Hyacinth","purple"],["💜","Violet Heart","purple"],
    ["🤍","White Heart","white"],["💛","Yellow Heart","sunny"],["🧡","Orange Heart","sunny red"],
    ["🩷","Pink Heart","red"],["💙","Blue Heart","purple"],["🌿","Fern","leaves"],
    ["🍃","Leaves","leaves"],["🌱","Sprout","leaves"],["🌾","Wheat","sunny leaves"],
    ["🍀","Clover","leaves"],["🌵","Cactus","leaves"],["🎍","Bamboo","leaves"]
  ];
  function bouquetHTML(data) {
    var flowers = (data.flowers || []).map(function (f) {
      return '<span class="bouquet-flower">' + f + "</span>";
    }).join("");
    return '<div class="bouquet" style="background:' + esc(data.paper || "#ffe4ec") + '">' +
      '<div class="bouquet-flowers">' + (flowers || "🌸") + "</div>" +
      (data.leaves ? '<div class="bouquet-leaves">🌿🍃🌿</div>' : "") +
      '<div class="bouquet-wrap">🎀</div></div>';
  }
  function flowersPage() {
    var picked = [];
    var filter = "all";
    app.innerHTML =
      '<section class="section"><p class="eyebrow">Send flowers</p>' +
      "<h1>Make a digital bouquet 🌸</h1>" +
      '<p class="muted">Pick up to 12 blooms, add a card, and send the link. ' +
      "Lock it until midnight if it's for a special day.</p>" +
      '<div class="flowers-grid"><div>' +
        '<div class="chip-row" id="flowerFilters">' +
          [["all","All"],["roses","Roses"],["red","Red / pink"],["sunny","Sunny"],
           ["purple","Purple / blue"],["white","White"],["leaves","Leaves"]]
          .map(function (f) {
            return '<button class="chip' + (f[0] === "all" ? " active" : "") +
              '" data-ff="' + f[0] + '">' + f[1] + "</button>";
          }).join("") + "</div>" +
        '<div class="flower-picker" id="flowerPicker"></div>' +
        '<div class="flower-tools">' +
          '<button class="btn btn-ghost" id="surpriseMe">🎲 Surprise me</button>' +
          '<button class="btn btn-ghost" id="rearrange">🔀 Rearrange</button>' +
          '<button class="btn btn-ghost" id="clearFlowers">Clear</button>' +
        "</div>" +
        '<label class="field-label">Paper colour</label>' +
        '<div class="paper-row" id="paperRow">' +
          ["#ffe4ec","#fef3c7","#dcfce7","#dbeafe","#ede9fe","#fff1f2"].map(function (c, i) {
            return '<button class="paper-swatch' + (i === 0 ? " active" : "") +
              '" data-paper="' + c + '" style="background:' + c + '" aria-label="Paper colour"></button>';
          }).join("") + "</div>" +
        '<label class="check-label"><input type="checkbox" id="withLeaves" checked> Add leaves 🌿</label>' +
        '<label class="field-label">Card message</label>' +
        '<textarea class="text-input" id="cardMsg" rows="3">These flowers reminded me of you — bright, soft, and impossible to ignore. 🌸</textarea>' +
        '<label class="field-label">From</label>' +
        '<input class="text-input" id="cardFrom" value="With love">' +
        '<label class="field-label">Song (Spotify link, optional)</label>' +
        '<input class="text-input" id="cardSong" type="url" placeholder="https://open.spotify.com/track/…">' +
        '<label class="check-label"><input type="checkbox" id="lockMidnight"> ' +
          "Keep it locked until midnight 🔒</label>" +
        socialInputsHTML() +
        '<div class="detail-actions"><button class="btn btn-primary btn-big" id="wrapUp" disabled>' +
          "Wrap it up 🎀</button></div>" +
        '<div id="bouquetShare"></div>' +
      "</div>" +
      '<div class="bouquet-preview"><h3>Your bouquet</h3><div id="bouquetMount"></div>' +
      '<p class="muted small" id="pickedCount">Pick a flower to begin</p></div>' +
      "</div></section>";

    var paper = "#ffe4ec";
    function current() {
      return { flowers: picked, paper: paper,
        leaves: document.getElementById("withLeaves").checked };
    }
    function drawBouquet() {
      document.getElementById("bouquetMount").innerHTML = bouquetHTML(current());
      document.getElementById("pickedCount").textContent = picked.length
        ? picked.length + " / 12 blooms picked" : "Pick a flower to begin";
      document.getElementById("wrapUp").disabled = picked.length === 0;
    }
    function drawPicker() {
      var list = FLOWERS.filter(function (f) {
        return filter === "all" || f[2].split(" ").indexOf(filter) >= 0;
      });
      document.getElementById("flowerPicker").innerHTML = list.map(function (f) {
        return '<button class="flower-btn" data-flower="' + f[0] + '" title="' +
          esc(f[1]) + '">' + f[0] + "<small>" + esc(f[1]) + "</small></button>";
      }).join("");
      app.querySelectorAll("[data-flower]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (picked.length >= 12) { TL.toast("That's a full bouquet! (12 max)"); return; }
          picked.push(b.dataset.flower); drawBouquet();
        });
      });
    }
    drawPicker(); drawBouquet();
    app.querySelectorAll("[data-ff]").forEach(function (b) {
      b.addEventListener("click", function () {
        app.querySelectorAll("[data-ff]").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active"); filter = b.dataset.ff; drawPicker();
      });
    });
    app.querySelectorAll("[data-paper]").forEach(function (b) {
      b.addEventListener("click", function () {
        app.querySelectorAll("[data-paper]").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active"); paper = b.dataset.paper; drawBouquet();
      });
    });
    document.getElementById("withLeaves").addEventListener("change", drawBouquet);
    document.getElementById("surpriseMe").addEventListener("click", function () {
      picked = [];
      var pool = FLOWERS.filter(function (f) { return f[2].indexOf("leaves") < 0; });
      for (var i = 0; i < 9; i++) picked.push(pool[Math.floor(Math.random() * pool.length)][0]);
      drawBouquet();
    });
    document.getElementById("rearrange").addEventListener("click", function () {
      picked.sort(function () { return Math.random() - 0.5; }); drawBouquet();
    });
    document.getElementById("clearFlowers").addEventListener("click", function () {
      picked = []; drawBouquet();
    });
    document.getElementById("wrapUp").addEventListener("click", function () {
      var btn = this;
      var unlockAt = null;
      if (document.getElementById("lockMidnight").checked) {
        var d = new Date(); d.setHours(24, 0, 0, 0); unlockAt = d.getTime();
      }
      var data = { flowers: picked, paper: paper,
        leaves: document.getElementById("withLeaves").checked,
        message: document.getElementById("cardMsg").value,
        from: document.getElementById("cardFrom").value,
        song: document.getElementById("cardSong").value, unlockAt: unlockAt,
        social: readSocialInputs() };
      btn.disabled = true;
      Backend.savePage({ templateId: "__flowers",
        title: "Digital bouquet", data: data })
        .then(function (page) {
          TL.bumpMade();
          var link = TL.bouquetLink(page.id);
          document.getElementById("bouquetShare").innerHTML =
            '<p class="muted">Last step — copy your link and send it 🌸</p>' +
            '<div class="share-link-box big-copy"><input readonly value="' + esc(link) + '">' +
            '<button class="btn btn-primary btn-big" id="copyBouquet">📋 Copy link</button></div>' +
            shareButtonsHTML(link, "I sent you flowers 🌸");
          document.getElementById("copyBouquet").addEventListener("click", function () {
            TL.copyText(link); this.textContent = "✔ Copied!";
          });
          TL.toast("Bouquet wrapped! 🎀");
        })
        .catch(function (err) { TL.toast(err.message); })
        .then(function () { btn.disabled = false; });
    });
  }
  function bouquetPage(idOrData) {
    var decoded = idOrData.length > 20 ? TL.decodeData(idOrData) : null;
    if (decoded) return renderBouquet(decoded, idOrData);
    app.innerHTML = '<section class="section center"><p class="muted">Opening your flowers… 🌸</p></section>';
    Backend.getPage(idOrData).then(function (page) {
      if (!page) return notFound();
      renderBouquet(page.data || {}, idOrData);
    }).catch(function () { notFound(); });
  }
  function renderBouquet(b, data) {
    if (b.unlockAt && Date.now() < b.unlockAt) {
      app.innerHTML = '<section class="section center"><div class="scene-emoji bounce">🔒</div>' +
        "<h1>Your flowers are sleeping</h1>" +
        '<p class="muted">They open at midnight, when your day begins. 🌙</p>' +
        '<div class="countdown-grid" id="bouquetCd"></div></section>';
      var tick = function () {
        var el = document.getElementById("bouquetCd");
        if (!el) return;
        var diff = Math.max(0, b.unlockAt - Date.now());
        if (diff === 0) { renderBouquet(b, data); return; }
        var h = Math.floor(diff / 36e5), m = Math.floor(diff / 6e4) % 60,
            s = Math.floor(diff / 1e3) % 60;
        el.innerHTML = [[h, "hours"], [m, "mins"], [s, "secs"]].map(function (u) {
          return '<div class="cd-box"><strong>' + u[0] + "</strong><small>" + u[1] + "</small></div>";
        }).join("");
        setTimeout(tick, 1000);
      };
      tick(); return;
    }
    var embed = null;
    var m = String(b.song || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/);
    if (m) embed = "https://open.spotify.com/embed/track/" + m[1];
    app.innerHTML =
      '<section class="section center"><p class="eyebrow">Flowers, for you 🌸</p>' +
      bouquetHTML(b) +
      '<div class="letter-card bouquet-card"><p>' + esc(b.message || "") + "</p>" +
      '<p class="scene-sign">— ' + esc(b.from || "With love") + "</p></div>" +
      (embed ? '<iframe class="spotify-embed wide" src="' + embed +
        '" height="80" frameborder="0" allow="encrypted-media" loading="lazy"></iframe>' : "") +
      TL.socialIconsHTML(b.social) +
      '<p class="muted small">Made with <a href="#/flowers">' + esc(SITE_CONFIG.name) +
      " flowers</a> — send one back?</p></section>";
  }

  /* ---------- Wish tree mini-app ---------- */
  function treePage() {
    app.innerHTML =
      '<section class="section center"><div class="scene-emoji bounce">🎄</div>' +
      "<h1>Make a wish tree</h1>" +
      '<p class="muted">Create a tree, share the link, and let friends hang ' +
      "ornaments and letters on it.</p>" +
      '<div class="form-card">' +
        '<label class="field-label">Tree title</label>' +
        '<input class="text-input" id="treeTitle" value="Our Wish Tree 🎄">' +
        '<label class="field-label">Welcome message</label>' +
        '<textarea class="text-input" id="treeMsg" rows="3">Hang an ornament and leave a wish for the new year!</textarea>' +
        '<label class="field-label">From</label>' +
        '<input class="text-input" id="treeFrom" value="With love">' +
        socialInputsHTML() +
        '<button class="btn btn-primary btn-big" id="makeTree">Make my tree 🎄</button>' +
        '<div id="treeShare"></div>' +
      "</div></section>";
    document.getElementById("makeTree").addEventListener("click", function () {
      var btn = this;
      var data = { title: document.getElementById("treeTitle").value,
        message: document.getElementById("treeMsg").value,
        from: document.getElementById("treeFrom").value,
        social: readSocialInputs() };
      btn.disabled = true;
      Backend.savePage({ templateId: "__tree",
        title: data.title, data: data })
        .then(function (page) {
          TL.bumpMade();
          var link = TL.treeLink(page.id);
          document.getElementById("treeShare").innerHTML =
            '<p class="muted">Last step — copy your link and share it 🎄</p>' +
            '<div class="share-link-box big-copy"><input readonly value="' + esc(link) + '">' +
            '<button class="btn btn-primary btn-big" id="copyTree">📋 Copy link</button></div>' +
            shareButtonsHTML(link, "Decorate my wish tree 🎄") +
            '<div class="share-actions"><a class="btn btn-ghost" href="' + link + '">Open my tree</a></div>';
          document.getElementById("copyTree").addEventListener("click", function () {
            TL.copyText(link); this.textContent = "✔ Copied!";
          });
        })
        .catch(function (err) { TL.toast(err.message); })
        .then(function () { btn.disabled = false; });
    });
  }
  function treeViewPage(idOrData) {
    var decoded = idOrData.length > 20 ? TL.decodeData(idOrData) : null;
    if (decoded) return renderTree(decoded, null);
    app.innerHTML = '<section class="section center"><p class="muted">Opening the wish tree… 🎄</p></section>';
    Backend.getPage(idOrData).then(function (page) {
      if (!page) return notFound();
      renderTree(page.data || {}, page);
    }).catch(function () { notFound(); });
  }
  function renderTree(tree, page) {
    var key = "tree_" + (page ? page.id : tree.id);
    var ornaments = TL.store.get(key, []);
    var chosen = "🔴";
    function draw() {
      app.innerHTML =
        '<section class="section center"><h1>' + esc(tree.title || "Wish Tree") + "</h1>" +
        '<p class="muted">' + esc(tree.message || "") + "</p>" +
        '<div class="wish-tree"><div class="tree-star">⭐</div>' +
          '<div class="tree-body">🎄</div>' +
          '<div class="tree-ornaments">' + ornaments.map(function (o) {
            return '<span title="' + esc(o.name + ": " + o.message) + '">' + o.emoji + "</span>";
          }).join("") + "</div></div>" +
        '<p class="muted small">' + ornaments.length + " ornament" +
          (ornaments.length === 1 ? "" : "s") + " · from " + esc(tree.from || "") + "</p>" +
        '<div class="form-card"><h3>Hang an ornament</h3>' +
          '<div class="ornament-row">' +
            ["🔴","🟡","🔵","🟣","⭐","🎁","🔔","🍬","❄️","💖"].map(function (e) {
              return '<button class="ornament-btn' + (e === chosen ? " active" : "") +
                '" data-orn="' + e + '">' + e + "</button>";
            }).join("") + "</div>" +
          '<label class="field-label">Your name</label>' +
          '<input class="text-input" id="ornName" placeholder="Your name">' +
          '<label class="field-label">Your wish / letter</label>' +
          '<textarea class="text-input" id="ornMsg" rows="2" placeholder="Wishing you…"></textarea>' +
          '<button class="btn btn-primary btn-big" id="hangOrn">Hang it 🎄</button>' +
          '<p class="muted small">Your wish also lands in the tree owner\'s mailbox 💌</p></div>' +
        TL.socialIconsHTML(tree.social) +
        (ornaments.length
          ? "<h2>Letters on the tree</h2><div class=\"mail-list\">" +
            ornaments.slice().reverse().map(function (o) {
              return '<article class="mail-card"><p>' + o.emoji + " “" + esc(o.message) +
                '”</p><small class="muted">— ' + esc(o.name) + "</small></article>";
            }).join("") + "</div>"
          : "") +
        "</section>";
      app.querySelectorAll("[data-orn]").forEach(function (b) {
        b.addEventListener("click", function () { chosen = b.dataset.orn; draw(); });
      });
      document.getElementById("hangOrn").addEventListener("click", function () {
        var name = document.getElementById("ornName").value.trim() || "A friend";
        var msg = document.getElementById("ornMsg").value.trim();
        if (!msg) { TL.toast("Write a little wish first 🎄"); return; }
        ornaments.push({ emoji: chosen, name: name, message: msg });
        TL.store.set(key, ornaments);
        if (page && window.Backend) {
          Backend.sendMessage(page.id, page.owner_id, name,
            chosen + " " + msg).catch(function () {});
        }
        draw();
        TL.toast("Ornament hung! 🎄");
      });
    }
    draw();
  }


  /* ---------- Account / Pricing / Payment / Admin ---------- */
  var gateMessage = "";
  function requireCreate(nextHash) {
    return Backend.canCreate().then(function (res) {
      if (res.ok) return true;
      if (res.reason === "login") {
        gateMessage = "Log in first, then your page is yours forever 🐱";
        location.hash = "#/login";
      } else if (res.reason === "paused") {
        gateMessage = "Your plan is paused right now. Please contact us on WhatsApp and we will sort it out 💖";
        location.hash = "#/account";
      } else {
        gateMessage = "Pick a plan to start creating — browsing and previews stay free 💖";
        location.hash = "#/pricing";
      }
      return false;
    });
  }
  function planCardHTML(plan) {
    return '<article class="plan-card' + (plan.popular ? " popular" : "") + '">' +
      (plan.popular ? '<span class="plan-badge">⭐ Most popular</span>' : "") +
      '<div class="plan-emoji">' + plan.emoji + "</div>" +
      "<h3>" + esc(plan.name) + "</h3>" +
      '<p class="plan-price">৳' + plan.price +
        "<small> / " + plan.days + " days</small></p>" +
      '<p class="muted">' + esc(plan.blurb) + "</p>" +
      '<ul class="check-list plan-features">' +
        "<li>✔ Create unlimited pages</li>" +
        "<li>✔ Flowers + wish tree included</li>" +
        "<li>✔ Short share links + QR codes</li>" +
        "<li>✔ Mailbox replies from loved ones</li></ul>" +
      '<a class="btn btn-primary btn-big plan-btn" href="#/pay/' + plan.id +
        '">Choose ' + esc(plan.name) + "</a></article>";
  }
  function pricingPage() {
    var msg = gateMessage; gateMessage = "";
    app.innerHTML =
      '<section class="section center"><p class="eyebrow">Pricing</p>' +
      "<h1>One account, <em>every surprise</em></h1>" +
      '<p class="muted lead">Preview every design for free. ' +
      "Pick a plan to create and share your own pages — pay with bKash, " +
      "no card needed.</p>" +
      (msg ? '<p class="gate-note">' + esc(msg) + "</p>" : "") +
      '<div class="plan-grid">' + Backend.PLANS.map(planCardHTML).join("") + "</div>" +
      '<p class="muted small">Pay to our bKash number, enter your Transaction ID, ' +
      "and we unlock your account after a quick check. " +
      "Already paid? <a href=\"#/account\">Check your account</a>.</p></section>";
  }
  function payPage(planId) {
    var plan = Backend.planById(planId);
    if (!plan) return notFound();
    if (!Backend.currentUser()) {
      gateMessage = "Log in (or sign up) first, then pay — so the plan lands on your account 🐱";
      location.hash = "#/login";
      return;
    }
    app.innerHTML =
      '<section class="section center"><p class="eyebrow">bKash payment</p>' +
      "<h1>" + plan.emoji + " " + esc(plan.name) + " plan — ৳" + plan.price + "</h1>" +
      '<div class="form-card pay-card">' +
        '<ol class="how-list pay-steps">' +
          "<li>Open your <strong>bKash</strong> app and choose <strong>Send Money</strong>.</li>" +
          '<li>Send <strong>৳' + plan.price + "</strong> to this number:</li></ol>" +
        '<div class="bkash-box"><span class="bkash-number">' +
          esc(SITE_CONFIG.bkashNumber) + "</span>" +
          '<button class="btn btn-ghost" id="copyBkash">Copy number</button>' +
          '<small class="muted">bKash ' + esc(SITE_CONFIG.bkashAccountType || "Personal") +
          " · Amount: ৳" + plan.price + "</small></div>" +
        '<ol class="how-list pay-steps" start="3">' +
          "<li>After sending, bKash shows a <strong>Transaction ID</strong> " +
          "(also in your SMS). Paste it below.</li></ol>" +
        '<form id="payForm">' +
          '<label class="field-label">Transaction ID</label>' +
          '<input class="text-input" id="payTrxid" required ' +
            'placeholder="e.g. 9HX7K2LMNP" autocomplete="off">' +
          '<label class="field-label">Your bKash number (the one you sent from)</label>' +
          '<input class="text-input" id="paySender" required inputmode="tel" ' +
            'placeholder="01XXXXXXXXX" autocomplete="tel">' +
          '<button class="btn btn-primary btn-big plan-btn" type="submit" id="paySubmit">' +
            "Submit Transaction ID →</button>" +
          '<p class="muted small">🔒 Your plan turns ON only after we match this ' +
          "Transaction ID with the ৳" + plan.price + " received in our bKash. " +
          "Then your " + plan.days + " days start. " +
          'Watch the status on your account page.</p>' +
        "</form>" +
      "</div></section>";
    document.getElementById("copyBkash").addEventListener("click", function () {
      TL.copyText(SITE_CONFIG.bkashNumber);
    });
    document.getElementById("payForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("paySubmit");
      btn.disabled = true; btn.textContent = "Submitting… 🐱";
      Backend.submitPayment(plan.id,
        document.getElementById("payTrxid").value,
        document.getElementById("paySender").value)
        .then(function () {
          try{var cfg=window.SUPABASE_CONFIG;var hd={apikey:cfg.anonKey,Authorization:"Bearer "+cfg.anonKey,"Content-Type":"application/json"};
          fetch(cfg.url+"/rest/v1/announcements",{method:"POST",headers:hd,body:JSON.stringify({title:"নতুন payment request 💳",body:plan.id+" plan, TXID check করো admin panel-এ",target_email:"mosabbir.design@gmail.com"})});
          fetch(cfg.url+"/functions/v1/send-push",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:"নতুন payment request 💳",body:plan.id+" plan, TXID check করো"})});}catch(e){}
          TL.toast("Transaction ID received! We will unlock your account after checking 💖");
          location.hash = "#/account";
        })
        .catch(function (err) {
          btn.disabled = false;
          btn.textContent = "Submit Transaction ID →";
          TL.toast(err.message);
        });
    });
  }
  function authPage(mode) {
    var isSignup = mode === "signup";
    var msg = gateMessage; gateMessage = "";
    app.innerHTML =
      '<section class="section center"><div class="scene-emoji bounce">' +
        SITE_CONFIG.logoEmoji + "</div>" +
      "<h1>" + (isSignup ? "Create your account" : "Welcome back") + "</h1>" +
      '<p class="muted">' + (isSignup
        ? "One account for all your pages, on every device."
        : "Log in to your pages, mailbox and plan.") + "</p>" +
      (msg ? '<p class="gate-note">' + esc(msg) + "</p>" : "") +
      '<form class="form-card auth-card" id="authForm">' +
        '<label class="field-label">Email</label>' +
        '<input class="text-input" id="authEmail" type="email" required ' +
          'placeholder="you@example.com" autocomplete="email">' +
        '<label class="field-label">Password</label>' +
        '<input class="text-input" id="authPassword" type="password" required ' +
          'minlength="6" placeholder="At least 6 characters" autocomplete="' +
          (isSignup ? "new-password" : "current-password") + '">' +
        '<button class="btn btn-primary btn-big plan-btn" type="submit" id="authSubmit">' +
          (isSignup ? "Sign up 🐱" : "Log in 🐱") + "</button>" +
        '<p class="muted small">' + (isSignup
          ? 'Already have an account? <a href="#/login">Log in</a>'
          : 'New here? <a href="#/signup">Create an account</a>') + "</p>" +
      "</form></section>";
    document.getElementById("authForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("authSubmit");
      btn.disabled = true; btn.textContent = "Please wait… 🐱";
      var email = document.getElementById("authEmail").value;
      var password = document.getElementById("authPassword").value;
      (isSignup ? Backend.signUp(email, password)
                : Backend.signIn(email, password))
        .then(function (user) {
          TL.toast("Welcome, " + user.email + " 🐱");
          try{localStorage.setItem("kitty-email",user.email);var cfg=window.SUPABASE_CONFIG;
          var hd={apikey:cfg.anonKey,Authorization:"Bearer "+cfg.anonKey,"Content-Type":"application/json"};
          fetch(cfg.url+"/rest/v1/announcements",{method:"POST",headers:hd,body:JSON.stringify({title:isSignup?"KittyLove-এ স্বাগতম 💌":"আবার স্বাগতম, ভালোবাসা রইল 💌",body:"তুমি এসেছো বলেই দিনটা সুন্দর। প্রিয় মানুষটাকে আজই চমকে দাও ❤️",target_email:user.email})});
          fetch(cfg.url+"/rest/v1/announcements",{method:"POST",headers:hd,body:JSON.stringify({title:isSignup?"নতুন user signup করেছে":"User login করেছে",body:user.email,target_email:"mosabbir.design@gmail.com"})});}catch(e){}
          location.hash = user.isAdmin ? "#/admin" : "#/account";
          route();
        })
        .catch(function (err) {
          btn.disabled = false;
          btn.textContent = isSignup ? "Sign up 🐱" : "Log in 🐱";
          TL.toast(err.message);
        });
    });
  }
  function statusChip(status) {
    var label = { pending: "⏳ Pending check", approved: "✔ Approved",
      rejected: "✖ Rejected" }[status] || status;
    return '<span class="status-chip status-' + esc(status) + '">' + label + "</span>";
  }
  function accountPage() {
    var user = Backend.currentUser();
    if (!user) { location.hash = "#/login"; return; }
    app.innerHTML = '<section class="section"><h1>My account</h1>' +
      '<p class="muted">Loading… 🐱</p></section>';
    Promise.all([Backend.getSubscription(), Backend.getMyPayments()])
      .then(function (results) {
        var sub = results[0], payments = results[1];
        var active = Backend.isActive(sub);
        var plan = sub && Backend.planById(sub.plan);
        var paused = sub && sub.active === false;
        var subHTML = paused
          ? '<div class="account-card"><div class="plan-emoji">⏸️</div>' +
              "<h3>" + (plan ? esc(plan.name) + " " : "") + "plan paused</h3>" +
              '<p class="muted">Your plan is switched off for now, so creating ' +
              "is locked. Your expiry date stays saved until " +
              "<strong>" + new Date(sub.expires_at).toLocaleDateString() +
              "</strong>. Message us on WhatsApp and we will help.</p>" +
              '<a class="btn btn-primary btn-big" target="_blank" rel="noopener" href="' +
              esc(SITE_CONFIG.socialLinks.whatsapp) + '">💬 WhatsApp us</a></div>'
          : active
          ? '<div class="account-card active-sub"><div class="plan-emoji">' +
              (plan ? plan.emoji : "💖") + "</div>" +
              "<h3>" + (plan ? esc(plan.name) : "") + " plan active</h3>" +
              '<p class="muted">Unlocked until <strong>' +
              new Date(sub.expires_at).toLocaleDateString() + "</strong> · " +
              Backend.daysLeft(sub) + " day" +
              (Backend.daysLeft(sub) === 1 ? "" : "s") + " left</p>" +
              '<div class="detail-actions center-actions">' +
              '<a class="btn btn-primary" href="#/templates">Create a page</a>' +
              '<a class="btn btn-ghost" href="#/pricing">Extend my plan</a></div></div>'
          : '<div class="account-card"><div class="plan-emoji">🔒</div>' +
              "<h3>No active plan</h3>" +
              '<p class="muted">Browsing and previews are free. Pick a plan ' +
              "to create and share your own pages.</p>" +
              '<a class="btn btn-primary btn-big" href="#/pricing">See plans — from ৳49</a></div>';
        app.innerHTML =
          '<section class="section"><p class="eyebrow">My account</p>' +
          "<h1>" + esc(user.email) + "</h1>" +
          (user.isAdmin
            ? '<p><a class="btn btn-ghost" href="#/admin">🛠 Open admin panel</a></p>' : "") +
          subHTML +
          "<h2>Payment history</h2>" +
          (payments.length
            ? '<div class="table-wrap"><table class="data-table"><thead><tr>' +
              "<th>Date</th><th>Plan</th><th>Amount</th><th>Transaction ID</th>" +
              "<th>From</th><th>Status</th></tr></thead><tbody>" +
              payments.map(function (p) {
                var pl = Backend.planById(p.plan);
                return "<tr><td>" + new Date(p.created_at).toLocaleDateString() +
                  "</td><td>" + esc(pl ? pl.name : p.plan) + "</td><td>৳" + p.amount +
                  "</td><td class=\"mono\">" + esc(p.trxid) + "</td><td>" +
                  esc(p.sender_number) + "</td><td>" + statusChip(p.status) +
                  "</td></tr>";
              }).join("") + "</tbody></table></div>"
            : '<p class="muted">No payments yet. <a href="#/pricing">Pick a plan</a> to get started.</p>') +
          '<div class="detail-actions"><a class="btn btn-ghost" href="#/my-pages">My pages</a>' +
          '<button class="btn btn-danger" id="accountLogout">Log out</button></div>' +
          "</section>";
        document.getElementById("accountLogout").addEventListener("click", function () {
          Backend.signOut().then(function () {
            location.hash = "#/"; route();
          });
        });
      })
      .catch(function (err) {
        app.innerHTML = '<section class="section center"><h1>Oops 🥺</h1><p class="muted">' +
          esc(err.message) + "</p></section>";
      });
  }
  function adminPage() {
    var user = Backend.currentUser();
    if (!user) { location.hash = "#/login"; return; }
    if (!user.isAdmin) {
      app.innerHTML = '<section class="section center"><div class="scene-emoji">🔒</div>' +
        "<h1>Admin only</h1><p class=\"muted\">This corner is for the site owner.</p>" +
        '<a class="btn btn-primary" href="#/account">My account</a></section>';
      return;
    }
    app.innerHTML = '<section class="section"><h1>Admin panel 🛠</h1>' +
      '<p class="muted">Loading… 🐱</p></section>';
    Backend.adminOverview().then(function (data) {
      var pending = data.payments.filter(function (p) { return p.status === "pending"; });
      var approved = data.payments.filter(function (p) { return p.status === "approved"; });
      var totalApproved = approved.reduce(function (n, p) { return n + p.amount; }, 0);
      var activeSubs = Object.keys(data.subscriptions).filter(function (id) {
        return Backend.isActive(data.subscriptions[id]);
      }).length;
      function paymentRows(list, withActions) {
        if (!list.length) {
          return '<p class="muted">Nothing here yet.</p>';
        }
        return '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          "<th>Date</th><th>User</th><th>Plan</th><th>Amount</th>" +
          "<th>Transaction ID</th><th>From bKash</th><th>Status</th>" +
          (withActions ? "<th>Action</th>" : "") + "</tr></thead><tbody>" +
          list.map(function (p) {
            var pl = Backend.planById(p.plan);
            return "<tr><td>" + new Date(p.created_at).toLocaleString() +
              "</td><td>" + esc(p.email || p.user_id) + "</td><td>" +
              esc(pl ? pl.name : p.plan) + "</td><td>৳" + p.amount +
              "</td><td class=\"mono\">" + esc(p.trxid) + "</td><td>" +
              esc(p.sender_number) + "</td><td>" + statusChip(p.status) + "</td>" +
              (withActions
                ? '<td><div class="tpl-actions wrap">' +
                  '<button class="btn btn-primary" data-approve="' + p.id + '">✔ Approve</button>' +
                  '<button class="btn btn-danger" data-reject="' + p.id + '">✖ Reject</button>' +
                  "</div></td>"
                : "") + "</tr>";
          }).join("") + "</tbody></table></div>";
      }
      app.innerHTML =
        '<section class="section wide"><p class="eyebrow">Site owner</p>' +
        "<h1>Admin panel 🛠</h1>" +
        '<div class="stats-grid admin-stats">' +
          "<div><strong>" + data.users.length + "</strong><small>total users</small></div>" +
          "<div><strong>" + activeSubs + "</strong><small>active subscriptions</small></div>" +
          "<div><strong>" + pending.length + "</strong><small>pending payments</small></div>" +
          "<div><strong>৳" + totalApproved.toLocaleString() + "</strong><small>total approved</small></div>" +
        "</div>" +
        "<h2>🔔 Send announcement</h2>" +
        '<form id="annForm" class="grant-form">' +
          '<input class="text-input" id="annTitle" required placeholder="Title">' +
          '<input class="text-input" id="annBody" required placeholder="Message">' +
          '<input class="text-input" id="annEmail" type="email" placeholder="One user Gmail (blank = everyone)">' +
          '<button class="btn btn-primary" type="submit">Send notice</button></form>' +
        "<h2>🎁 Give a plan by Gmail</h2>" +
        '<p class="muted">Gmail আর plan select করে দিলেই ওই account pro হয়ে যাবে। ' +
        "Account এখনো না থাকলে grant জমা থাকবে — ওই Gmail দিয়ে sign up/login করলেই চালু হবে।</p>" +
        '<form id="grantForm" class="grant-form">' +
          '<input class="text-input" id="grantEmail" type="email" required ' +
            'placeholder="user@gmail.com" autocomplete="off">' +
          '<select class="sort-select" id="grantPlan">' +
            Backend.PLANS.map(function (pl) {
              return '<option value="' + pl.id + '">' + pl.emoji + " " + esc(pl.name) +
                " — ৳" + pl.price + " / " + pl.days + " days</option>";
            }).join("") +
          "</select>" +
          '<button class="btn btn-primary" id="grantBtn" type="submit">Give plan 🎁</button>' +
        "</form>" +
        ((data.grants && data.grants.length)
          ? "<h3>⏳ Pending grants (" + data.grants.length + ")</h3>" +
            '<div class="table-wrap"><table class="data-table"><thead><tr>' +
            "<th>Gmail</th><th>Plan</th><th>Expires</th><th>Action</th>" +
            "</tr></thead><tbody>" +
            data.grants.map(function (g) {
              var gp = Backend.planById(g.plan);
              return "<tr><td>" + esc(g.email) + "</td><td>" +
                esc(gp ? gp.name : g.plan) + "</td><td>" +
                new Date(g.expires_at).toLocaleDateString() + "</td>" +
                '<td><button class="btn btn-danger" data-remove-grant="' + g.id +
                '">Remove</button></td></tr>';
            }).join("") + "</tbody></table></div>"
          : '<p class="muted">No pending grants. (প্রথমবার হলে Supabase SQL Editor-এ ' +
            "supabase/plan-grants.sql run করতে হবে।)</p>") +
        "<h2>⏳ Pending payments (" + pending.length + ")</h2>" +
        '<p class="muted">Check the Transaction ID in your bKash app first, ' +
        "then approve — the account unlocks instantly.</p>" +
        paymentRows(pending, true) +
        "<h2>All payments</h2>" + paymentRows(data.payments, false) +
        "<h2>Users & subscriptions</h2>" +
        '<p class="muted">প্রতিটা user-এর plan এখান থেকে ON/OFF, remove, ' +
        "আর দরকার হলে user-টাই remove করা যাবে। " +
        "(প্রথমবার হলে Supabase SQL Editor-এ supabase/admin-users.sql run করো।)</p>" +
        (data.users.length
          ? '<div class="table-wrap"><table class="data-table"><thead><tr>' +
            "<th>Email</th><th>Plan</th><th>Expires</th><th>Status</th><th>Action</th>" +
            "</tr></thead><tbody>" +
            data.users.map(function (u) {
              var sub = data.subscriptions[u.id];
              var pl = sub && Backend.planById(sub.plan);
              var isOff = sub && sub.active === false;
              var status = u.isAdmin
                ? '<span class="status-chip status-approved">🛠 Admin</span>'
                : Backend.isActive(sub)
                  ? '<span class="status-chip status-approved">✔ Active</span>'
                  : isOff
                    ? '<span class="status-chip status-pending">⏸ Off</span>'
                    : '<span class="status-chip status-rejected">No plan</span>';
              var canRemoveUser = !u.isAdmin && u.id !== user.id;
              return "<tr><td>" + esc(u.email) + "</td><td>" +
                esc(pl ? pl.name : "—") + "</td><td>" +
                (sub ? new Date(sub.expires_at).toLocaleDateString() : "—") +
                "</td><td>" + status + "</td>" +
                '<td><div class="admin-actions">' +
                  '<select class="sort-select admin-plan-select" id="planFor-' + u.id + '">' +
                    Backend.PLANS.map(function (pp) {
                      return '<option value="' + pp.id + '">' + esc(pp.name) + "</option>";
                    }).join("") +
                  "</select>" +
                  '<button class="btn btn-primary" data-give-plan="' + u.id +
                    '" data-email="' + esc(u.email) + '">🎁 Give</button>' +
                  (sub
                    ? '<button class="btn btn-ghost" data-toggle-plan="' + u.id +
                        '" data-active="' + (isOff ? "1" : "0") + '">' +
                        (isOff ? "▶ Turn ON" : "⏸ Turn OFF") + "</button>" +
                      '<button class="btn btn-danger" data-remove-plan="' + u.id +
                        '" data-email="' + esc(u.email) + '">Remove plan</button>'
                    : "") +
                  (canRemoveUser
                    ? '<button class="btn btn-danger" data-remove-user="' + u.id +
                        '" data-email="' + esc(u.email) + '">🗑 Remove user</button>'
                    : "") +
                "</div></td></tr>";
            }).join("") + "</tbody></table></div>"
          : '<p class="muted">No users yet.</p>') +
        "</section>";
      var grantForm = document.getElementById("grantForm");
      if (grantForm) grantForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var btn = document.getElementById("grantBtn");
        btn.disabled = true;
        Backend.grantPlan(document.getElementById("grantEmail").value,
          document.getElementById("grantPlan").value)
          .then(function (res) {
            TL.toast(res && res.status === "pending"
              ? "Grant saved 🎁 ওই Gmail দিয়ে sign up করলেই plan চালু হবে।"
              : "Done 🎉 Account এখন pro!");
            adminPage();
          })
          .catch(function (err) { TL.toast(err.message); btn.disabled = false; });
      });
      app.querySelectorAll("[data-remove-grant]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (!confirm("Remove this pending grant?")) return;
          b.disabled = true;
          Backend.removeGrant(b.dataset.removeGrant).then(function () {
            TL.toast("Grant removed.");
            adminPage();
          }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      app.querySelectorAll("[data-approve]").forEach(function (b) {
        b.addEventListener("click", function () {
          b.disabled = true;
          Backend.approvePayment(b.dataset.approve).then(function () {
            TL.toast("Approved — account unlocked 🎉");
            adminPage();
          }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      app.querySelectorAll("[data-reject]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (!confirm("Reject this payment?")) return;
          b.disabled = true;
          Backend.rejectPayment(b.dataset.reject).then(function () {
            TL.toast("Payment rejected.");
            adminPage();
          }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      /* Admin: user-এর plan Give / ON-OFF / Remove plan / Remove user */
      app.querySelectorAll("[data-give-plan]").forEach(function (b) {
        b.addEventListener("click", function () {
          var sel = document.getElementById("planFor-" + b.dataset.givePlan);
          b.disabled = true;
          Backend.grantPlan(b.dataset.email, sel ? sel.value : "monthly")
            .then(function () {
              TL.toast("Done 🎉 " + b.dataset.email + " এখন pro!");
              adminPage();
            }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      app.querySelectorAll("[data-toggle-plan]").forEach(function (b) {
        b.addEventListener("click", function () {
          var turnOn = b.dataset.active === "1";
          b.disabled = true;
          Backend.setPlanActive(b.dataset.togglePlan, turnOn)
            .then(function () {
              TL.toast(turnOn ? "Plan ON ▶ user আবার page বানাতে পারবে।"
                              : "Plan OFF ⏸ user এখন page বানাতে পারবে না।");
              adminPage();
            }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      app.querySelectorAll("[data-remove-plan]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (!confirm("Remove the plan of " + b.dataset.email +
              "?\nAccount থাকবে, শুধু plan মুছে যাবে।")) return;
          b.disabled = true;
          Backend.removePlan(b.dataset.removePlan)
            .then(function () {
              TL.toast("Plan removed. Account এখনো আছে।");
              adminPage();
            }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
      app.querySelectorAll("[data-remove-user]").forEach(function (b) {
        b.addEventListener("click", function () {
          var typed = prompt("⚠ এই user-এর account, plan, page, mailbox — সব মুছে যাবে।\n" +
            "নিশ্চিত হতে user-এর email-টা হুবহু লেখো:\n" + b.dataset.email);
          if (typed === null) return;
          if (typed.trim().toLowerCase() !== String(b.dataset.email).toLowerCase()) {
            TL.toast("Email মেলেনি — user remove হয়নি।");
            return;
          }
          b.disabled = true;
          Backend.removeUser(b.dataset.removeUser)
            .then(function () {
              TL.toast("User removed 🗑");
              adminPage();
            }).catch(function (err) { TL.toast(err.message); b.disabled = false; });
        });
      });
    }).catch(function (err) {
      app.innerHTML = '<section class="section center"><h1>Oops 🥺</h1><p class="muted">' +
        esc(err.message) + "</p></section>";
    });
  }

  /* ---------- Guides / static pages ---------- */
  function guidesPage() {
    app.innerHTML = '<section class="section"><h1>Guides: ideas and steps</h1>' +
      '<p class="muted">Small guides for big feelings.</p><div class="guide-grid">' +
      GUIDES.map(function (g) {
        return '<a class="guide-card" href="#/guide/' + g.slug + '"><span>' + g.emoji +
          "</span><h3>" + esc(g.title) + "</h3><p>" + esc(g.intro) + "</p></a>";
      }).join("") + "</div></section>";
  }
  function guidePage(slug) {
    var g = GUIDES.find(function (x) { return x.slug === slug; });
    if (!g) return notFound();
    var cat = getCategory(g.category);
    app.innerHTML =
      '<section class="section article"><p class="eyebrow">' + g.emoji + " " + esc(cat.name) +
      " guide</p><h1>" + esc(g.title) + "</h1><p class=\"lead\">" + esc(g.intro) + "</p>" +
      "<h2>Step by step</h2><ol class=\"how-list\">" +
        g.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
      "<h2>Ideas that make it feel special</h2><ul class=\"check-list\">" +
        g.tips.map(function (s) { return "<li>💡 " + esc(s) + "</li>"; }).join("") + "</ul>" +
      '<div class="banner cta-banner"><h2>Ready to make yours?</h2>' +
      '<a class="btn btn-primary btn-big" href="#/category/' + cat.id + '">See ' +
        esc(cat.name.toLowerCase()) + " templates →</a></div>" +
      "<h2>More guides</h2><div class=\"guide-list\">" +
        GUIDES.filter(function (x) { return x.slug !== slug; }).map(function (x) {
          return '<a href="#/guide/' + x.slug + '">' + x.emoji + " " + esc(x.title) + "</a>";
        }).join("") + "</div></section>";
  }
  function staticPage(kind) {
    var pages = {
      about: ["About " + SITE_CONFIG.name,
        "<p>" + esc(SITE_CONFIG.name) + " is a free maker for tiny personal websites. " +
        "Pick a design, add your own words and photos, and get a link you can send on " +
        "WhatsApp or Instagram — for birthdays, anniversaries, apologies, Valentine's, " +
        "or no reason at all.</p><p>No app, no code. Preview every design for free; " +
        "plans from ৳49/week (bKash) unlock creating and sharing. Most pages are ready " +
        "in about two minutes, and every one is made to be opened on a phone with a smile.</p>" +
        "<p>Founded by <strong>Dev MosabbiR</strong>, an AI UX designer for SaaS and AI startups. " +
        'Find him on <a href="https://www.linkedin.com/in/devmosabbir/" target="_blank" rel="noopener">LinkedIn</a>, ' +
        '<a href="https://github.com/DevMosabbiR" target="_blank" rel="noopener">GitHub</a> and ' +
        '<a href="https://www.instagram.com/dev.mosabbir" target="_blank" rel="noopener">Instagram</a>.</p>' +
        '<p><a class="btn btn-primary btn-big" href="#/templates">Make a page 💌</a></p>'],
      privacy: ["Privacy",
        "<p>Your pages are unlisted: only people who have the link can open them, and " +
        "they are not shown anywhere on this site.</p>" +
        "<p>Your account, pages, mailbox and plan are stored securely with our " +
        "database provider (Supabase). We never see your password, and we never " +
        "sell your data.</p>" +
        "<p>Photos you add are shrunk in your browser and stored with your page. " +
        "Anyone with the link can see them, so share it like you would a private message.</p>" +
        "<p>Payments are made by bKash Send Money. We store the Transaction ID you " +
        "submit so we can verify and unlock your plan.</p>"],
      terms: ["Terms & Refund Policy",
        "<p>KittyLove plans: Weekly ৳49 (7 days), Monthly ৳199 (30 days), Yearly ৳1999 (365 days). " +
        "Pay by bKash Send Money and submit your Transaction ID; your plan turns ON after we verify the payment, usually within a few hours.</p>" +
        "<p>One free template can be used without a plan. All other templates need an active plan to create and share pages. " +
        "Pages you create stay yours; do not upload photos or words you do not have the right to use, and do not use KittyLove for spam, scams or harassment — such accounts may be removed.</p>" +
        "<p><strong>Refunds:</strong> if your payment is verified but your plan does not turn ON within 24 hours, contact us and we will fix it or refund you in full via bKash. " +
        "Once a plan is active and used, it is non-refundable, because the service is delivered digitally and instantly. " +
        "If you paid by mistake to the wrong number, contact us with your Transaction ID and we will help as much as we can.</p>" +
        "<p>Questions: <a href=\"mailto:" + esc(SITE_CONFIG.contactEmail) + "\">" + esc(SITE_CONFIG.contactEmail) + "</a></p>"],
      contact: ["Contact",
        "<p>Questions, ideas, or a template you wish existed? We read everything.</p>" +
        '<p>📧 <a href="mailto:' + esc(SITE_CONFIG.contactEmail) + '">' +
        esc(SITE_CONFIG.contactEmail) + "</a></p>" +
        '<p><a class="btn btn-whatsapp" target="_blank" rel="noopener" href="' +
        esc(SITE_CONFIG.socialLinks.whatsapp) + '">💬 WhatsApp: ' +
        esc(SITE_CONFIG.whatsappNumber) + "</a></p>" +
        "<p class=\"muted\">Tip: if a link you received looks broken, ask the sender to " +
        "copy the full link and send it again — long links sometimes get cut in chat apps.</p>"]
    };
    var p = pages[kind];
    if (!p) return notFound();
    app.innerHTML = '<section class="section article"><h1>' + esc(p[0]) + "</h1>" + p[1] + "</section>";
  }
  function notFound() {
    app.innerHTML = '<section class="section center"><div class="scene-emoji">🧭</div>' +
      "<h1>Page not found</h1><p class=\"muted\">This corner of the internet is empty.</p>" +
      '<a class="btn btn-primary btn-big" href="#/">Back home</a></section>';
  }

  /* ---------- Router ---------- */

  function payApprovePage() {
    var q = new URLSearchParams(location.hash.split("?")[1] || "");
    app.innerHTML = '<section class="section"><div class="auth-card" style="text-align:center">' +
      '<div style="text-align:center"><img src="assets/kittylove-logo-small.webp" alt="KittyLove" style="height:64px;width:auto"></div><h1>Working…</h1><p class="muted">Please wait a moment.</p></div></section>';
    var url = "https://ycorjbfckivyuqucyegr.supabase.co/functions/v1/smart-service?action=" +
      encodeURIComponent(q.get("action") || "") + "&id=" + encodeURIComponent(q.get("id") || "") +
      "&token=" + encodeURIComponent(q.get("token") || "");
    fetch(url).then(function (r) { return r.text(); }).then(function (t) {
      var title = (t.match(/<h1>([^<]*)<\/h1>/) || [])[1] || "Done";
      var body = (t.match(/<p>([^<]*)<\/p>/) || [])[1] || "";
      app.innerHTML = '<section class="section"><div class="auth-card" style="text-align:center">' +
        '<div style="text-align:center"><img src="assets/kittylove-logo-small.webp" alt="KittyLove" style="height:64px;width:auto"></div><h1>' + title + '</h1><p class="muted">' + body + '</p>' +
        '<a class="btn btn-primary" href="#/admin">Open admin panel</a></div></section>';
    }).catch(function () {
      app.innerHTML = '<section class="section"><div class="auth-card" style="text-align:center">' +
        '<h1>Something went wrong</h1><p class="muted">Please approve from the admin panel instead.</p>' +
        '<a class="btn btn-primary" href="#/admin">Open admin panel</a></div></section>';
    });
  }

  function route() {
    renderChrome();
    var hash = location.hash || "#/";
    if (hash === "#templates-gallery") { homePage(); return; }
    var parts = hash.replace(/^#\/?/, "").split("/");
    var page = parts[0] || "";
    document.body.classList.toggle("standalone",
      ["g", "t", "bouquet", "tree-view", "preview"].indexOf(page) >= 0);
    window.scrollTo(0, 0);
    if (page === "") homePage();
    else if (page === "templates") templatesPage();
    else if (page === "category") categoryPage(parts[1]);
    else if (page === "template") detailPage(parts[1]);
    else if (page === "preview") previewPage(parts[1]);
    else if (page === "customize") {
      var tpl = getTemplate(parts[1]);
      if (!tpl) return notFound();
      (tpl.free ? Promise.resolve(true) : requireCreate()).then(function (ok) {
        if (!ok) return;
        app.innerHTML = '<section class="section wide"><div id="editorMount"></div></section>';
        TL.renderEditor(document.getElementById("editorMount"), tpl,
          parts[2] === "edit" ? parts[3] : null);
      });
    }
    else if (page === "share") sharePage(parts[1]);
    else if (page === "g" || page === "t") recipientPage(parts.slice(1).join("/"));
    else if (page === "my-pages") myPagesPage();
    else if (page === "pricing") pricingPage();
    else if (page === "pay") payPage(parts[1]);
    else if (page === "login") authPage("login");
    else if (page === "signup") authPage("signup");
    else if (page === "account") accountPage();
    else if (page === "admin") adminPage();
    else if (page === "pay-approve") payApprovePage();
    else if (page === "flowers") {
      requireCreate().then(function (ok) { if (ok) flowersPage(); });
    }
    else if (page === "bouquet") bouquetPage(parts.slice(1).join("/"));
    else if (page === "tree") {
      requireCreate().then(function (ok) { if (ok) treePage(); });
    }
    else if (page === "tree-view") treeViewPage(parts.slice(1).join("/"));
    else if (page === "guides") guidesPage();
    else if (page === "guide") guidePage(parts[1]);
    else if (page === "about" || page === "privacy" || page === "contact" || page === "terms") staticPage(page);
    else notFound();
  }
  window.addEventListener("hashchange", route);
  /* আগে backend (session) load, তারপর প্রথম page */
  Backend.init().then(function () { route(); })
    .catch(function () { route(); });
  Backend.onAuthChange(function () { renderChrome(); });
})();
