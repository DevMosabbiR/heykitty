/* ============================================================
   template-engine.js — যেকোনো template-কে tap-through
   phone mini-site হিসেবে চালায় (schema দেখে নিজে নিজে)।
   ------------------------------------------------------------
   Scene-এর ক্রম: Landing → Letter → Interactive moment
   (category অনুযায়ী cake / balloon / gift / hearts)
   → Photos → Songs (music থাকলে) → Countdown (থাকলে)
   → Final letter + reply box
   নতুন template যোগ করলে এখানে কিছু বদলাতে হয় না।
   ============================================================ */

window.TL = window.TL || {};

var CATEGORY_DEFAULTS = {
  birthday: {
    title: "Happy Birthday, Cutie! 🎂",
    subtitle: "Today the whole world gets to celebrate my favourite person. I tucked a few sweet surprises in here, just for you…",
    buttonText: "Let's gooo 🎉",
    letterTitle: "A letter for you 💌",
    letterBody: "Another year of you being wonderful. Thank you for every laugh, every late-night talk, and every tiny moment that made this year brighter. I hope this year gives you back even a little of the happiness you give everyone else.",
    momentText: "Make a wish and blow out the candles!",
    finalTitle: "Once more, happy birthday! 🎂",
    finalBody: "May your year be soft, bright and full of cake. You deserve all of it.",
    fromName: "With love, always"
  },
  valentine: {
    title: "Hey, I made this for you 💘",
    subtitle: "Some feelings are too big for a text message. So I built you a tiny website instead…",
    buttonText: "Open my heart 💗",
    letterTitle: "Dear you,",
    letterBody: "I don't say this enough, so here it is in writing: you make ordinary days feel special. Your laugh is my favourite sound, and your hand is my favourite place. Thank you for choosing me, again and again.",
    momentText: "Pop every balloon — each one hides a reason.",
    finalTitle: "So… will you be mine? 💐",
    finalBody: "Today, tomorrow, and every silly little day after that.",
    fromName: "Forever yours"
  },
  apology: {
    title: "I'm really sorry 🥺",
    subtitle: "I messed up, and a plain text didn't feel like enough. Please open this…",
    buttonText: "Okay, show me 🤍",
    letterTitle: "From my heart",
    letterBody: "I'm sorry for hurting you. You didn't deserve that, and I've been thinking about it a lot. You matter to me more than my pride, so here I am — no excuses, just sorry, and a promise to do better.",
    momentText: "Tap the hearts to collect my sorry hugs.",
    finalTitle: "Can we be okay again? 🤍",
    finalBody: "I'll bring the snacks, the patience, and a much better version of me.",
    fromName: "Sorry, truly"
  },
  friendship: {
    title: "For my day-one bestie 👯",
    subtitle: "Years of inside jokes deserved their own website, honestly.",
    buttonText: "Let's relive it ✨",
    letterTitle: "Dear partner in crime,",
    letterBody: "Thank you for every 2am call, every shared secret, and every time you showed up without being asked. Life is simply funnier and softer with you in it. Here's to us — still us, always us.",
    momentText: "Pop the balloons for our greatest hits!",
    finalTitle: "Besties forever, deal? 🎀",
    finalBody: "No refunds. No exchanges. You're stuck with me.",
    fromName: "Your favourite headache"
  },
  anniversary: {
    title: "Happy Anniversary, my love 🌹",
    subtitle: "Another year of us. I still choose you — every single day.",
    buttonText: "Our story →",
    letterTitle: "To the love of my life,",
    letterBody: "Look how far we've come. Through every season, you have been my home. Thank you for loving me in a thousand quiet ways. I would find you and choose you in every lifetime.",
    momentText: "Tap the hearts — one for every year of us.",
    finalTitle: "Here's to forever 🥂",
    finalBody: "Same time next year, same person, even more love.",
    fromName: "Yours, completely"
  },
  other: {
    title: "A little surprise for you ✨",
    subtitle: "No occasion. No reason. I just wanted you to smile today.",
    buttonText: "Show me 🎁",
    letterTitle: "Just because…",
    letterBody: "Sometimes people deserve to hear how much they matter on a completely ordinary day. So: you matter. A lot. Thank you for being exactly who you are.",
    momentText: "Open your gift!",
    finalTitle: "That's it. That's the surprise 💌",
    finalBody: "Keep this link. Open it on a hard day.",
    fromName: "Someone who thinks you're great"
  }
};

TL.templateDefaults = function (tpl) {
  var base = CATEGORY_DEFAULTS[tpl.category] || CATEGORY_DEFAULTS.other;
  var d = {};
  Object.keys(base).forEach(function (k) { d[k] = base[k]; });
  if (tpl.defaults) Object.keys(tpl.defaults).forEach(function (k) { d[k] = tpl.defaults[k]; });
  d.passcode = tpl.lock ? "0000" : "";
  /* Creator-এর social link (শেষ scene-এ icon হয়ে দেখায়) */
  d.socialFacebook = ""; d.socialInstagram = "";
  d.socialX = ""; d.socialYoutube = "";
  d.recipientName = "Cutie";
  d.countdownDate = "";
  d.countdownLabel = "Counting down to our day…";
  for (var i = 1; i <= tpl.photoCount; i++) {
    d["photo" + i] = "";
    d["caption" + i] = ["One of my favourite memories", "This smile, always",
      "Us, being us", "A day I never want to forget", "Pure happiness",
      "My favourite view"][ (i - 1) % 6 ];
  }
  for (var s = 1; s <= 3; s++) {
    d["song" + s + "Title"] = ["Our song", "The one that reminds me of you", "On repeat, always"][s - 1];
    d["song" + s + "Artist"] = "";
    d["song" + s + "Link"] = "";
  }
  return d;
};

/* Editor-এর form field তালিকা — schema থেকে তৈরি */
TL.templateFields = function (tpl) {
  if (tpl.fields) return tpl.fields;
  var sections = [
    { title: "Landing", fields: [
      { key: "title", label: "Big heading", type: "text" },
      { key: "subtitle", label: "Intro line", type: "textarea" },
      { key: "buttonText", label: "Button text", type: "text" }
    ]},
    { title: "Letter", fields: [
      { key: "letterTitle", label: "Letter heading", type: "text" },
      { key: "letterBody", label: "Your letter", type: "textarea", rows: 6 }
    ]},
    { title: "Surprise moment", fields: [
      { key: "momentText", label: "Instruction line", type: "text" }
    ]}
  ];
  var photoFields = [];
  for (var i = 1; i <= tpl.photoCount; i++) {
    photoFields.push({ key: "photo" + i, label: "Photo " + i, type: "photo" });
    photoFields.push({ key: "caption" + i, label: "Caption " + i, type: "text" });
  }
  sections.push({ title: "Photos (" + tpl.photoCount + ")", fields: photoFields });
  if (tpl.texts) {
    /* Emoji/symbol-only texts are NOT editable (Dev, 2026-12-29).
       Indexing stays untouched so injected wiring still aligns —
       those fields are simply hidden from the editor. */
    var textFields = [];
    for (var t = 1; t <= tpl.texts; t++) {
      var dv = (tpl.defaults && tpl.defaults["text" + t]) || "";
      if (!/[\p{L}\p{N}]/u.test(String(dv))) continue;
      var lbl = String(dv).replace(/\s+/g, " ").trim();
      if (lbl.length > 42) lbl = lbl.slice(0, 42) + "…";
      textFields.push({ key: "text" + t, label: lbl || ("Text " + t), type: "textarea", rows: 2 });
    }
    sections.push({ title: "All text (" + textFields.length + ")", fields: textFields });
  }
  if (tpl.music) {
    var songFields = [];
    for (var s = 1; s <= 3; s++) {
      songFields.push({ key: "song" + s + "Title", label: "Song " + s + " title", type: "text" });
      songFields.push({ key: "song" + s + "Artist", label: "Song " + s + " artist", type: "text" });
      songFields.push({ key: "song" + s + "Link", label: "Song " + s + " Spotify link", type: "url",
        hint: "Paste a Spotify track link — it will play on the page." });
    }
    sections.push({ title: "Songs", fields: songFields });
  }
  var extras = [];
  if (tpl.lock) extras.push({ key: "passcode", label: "Passcode", type: "text",
    hint: "They will type this on the keypad to open your page. Remember it!" });
  if (tpl.countdown) {
    extras.push({ key: "countdownDate", label: "Countdown date", type: "date" });
    extras.push({ key: "countdownLabel", label: "Countdown line", type: "text" });
  }
  if (extras.length) sections.push({ title: "Lock & countdown", fields: extras });
  sections.push({ title: "Final letter", fields: [
    { key: "finalTitle", label: "Final heading", type: "text" },
    { key: "finalBody", label: "Final words", type: "textarea", rows: 4 },
    { key: "fromName", label: "Sign-off", type: "text" }
  ]});
  /* একদম শেষে: creator-এর social link (optional) —
     final scene-এ icon button হয়ে দেখাবে, শুধু যেগুলো ভরা থাকবে */
  sections.push({ title: "Your social links (optional)", fields: [
    { key: "socialFacebook", label: "Facebook link", type: "url",
      hint: "Shown as an icon at the very end of your page. Leave empty to hide." },
    { key: "socialInstagram", label: "Instagram link", type: "url" },
    { key: "socialX", label: "X (Twitter) link", type: "url" },
    { key: "socialYoutube", label: "YouTube link", type: "url" }
  ]});
  return sections;
};

TL.editableParts = function (tpl) {
  var parts = ["Landing", "Letter", "Surprise moment", "Photo cards"];
  if (tpl.music) parts.push("Songs");
  if (tpl.lock) parts.push("Passcode lock");
  if (tpl.countdown) parts.push("Countdown");
  parts.push("Final letter", "Your social links");
  return parts;
};

/* Social icon row — শুধু ভরা link গুলোই দেখায়, wrap হয়, overflow হয় না */
TL.socialIconsHTML = function (links) {
  var defs = [
    ["whatsapp", "💬", "WhatsApp"], ["facebook", "f", "Facebook"], ["instagram", "◎", "Instagram"],
    ["x", "𝕏", "X"], ["youtube", "▶", "YouTube"], ["linkedin", "in", "LinkedIn"]
  ];
  var items = defs.filter(function (d) {
    return links && String(links[d[0]] || "").trim();
  }).map(function (d) {
    var url = String(links[d[0]]).trim();
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;
    return '<a class="social-icon social-' + d[0] + '" target="_blank" ' +
      'rel="noopener" href="' + TL.esc(url) + '" aria-label="' + d[2] +
      '" title="' + d[2] + '">' + d[1] + "</a>";
  }).join("");
  return items ? '<div class="social-row">' + items + "</div>" : "";
};
TL.socialFromValues = function (v) {
  return { facebook: v.socialFacebook, instagram: v.socialInstagram,
    x: v.socialX, youtube: v.socialYoutube };
};

function patternChars(pattern) {
  return { hearts: "💗", stars: "⭐", dots: "•", flowers: "🌸", confetti: "🎊" }[pattern] || "✨";
}
function spotifyEmbed(url) {
  var m = String(url || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/);
  return m ? "https://open.spotify.com/embed/track/" + m[1] : null;
}

/* মূল renderer: container-এর ভেতরে phone mini-site চালায় */
TL.renderTemplate = function (container, tpl, values, opts) {
  opts = opts || {};
  var v = {};
  var defaults = TL.templateDefaults(tpl);
  Object.keys(defaults).forEach(function (k) { v[k] = defaults[k]; });
  if (values) Object.keys(values).forEach(function (k) {
    if (values[k] !== undefined && values[k] !== "") v[k] = values[k];
    else if (values[k] === "") v[k] = defaults[k] || "";
  });
  /* photo খালি থাকলে placeholder দেখাবে, তাই আসল value আলাদা রাখি */
  var rawPhotos = {};
  for (var i = 1; i <= tpl.photoCount; i++) rawPhotos[i] = (values && values["photo" + i]) || "";

  var dark = ["#1e293b", "#312e81", "#4c0519", "#111827"].indexOf(tpl.gradient[0]) >= 0;
  container.innerHTML =
    '<div class="phone-scene' + (dark ? " scene-dark" : "") + '" style="--g1:' + tpl.gradient[0] +
      ";--g2:" + tpl.gradient[1] + ";--accent:" + tpl.accent + '">' +
      '<div class="scene-pattern" aria-hidden="true">' +
        Array(18).fill("<span>" + patternChars(tpl.pattern) + "</span>").join("") +
      "</div>" +
      '<div class="scene-body" id="sceneBody"></div>' +
      '<div class="scene-nav"><div class="scene-dots" id="sceneDots"></div></div>' +
    "</div>";
  var body = container.querySelector("#sceneBody");
  var dots = container.querySelector("#sceneDots");

  var scenes = tpl.experience ? ["moment"]
    : ["landing", "letter", "moment", "photos"];
  if (tpl.music) scenes.push("songs");
  if (tpl.countdown) scenes.push("countdown");
  scenes.push("final");
  var idx = 0, timer = null;

  function drawDots() {
    dots.innerHTML = scenes.map(function (_, i) {
      return '<span class="dot' + (i === idx ? " active" : "") + '"></span>';
    }).join("");
  }
  function nextBtn(label) {
    return '<button class="scene-btn" data-next>' + TL.esc(label || "Next →") + "</button>";
  }
  function bindNext() {
    var b = body.querySelector("[data-next]");
    if (b) b.addEventListener("click", function () { go(idx + 1); });
  }

  function go(n) {
    idx = Math.max(0, Math.min(scenes.length - 1, n));
    if (timer) { clearInterval(timer); timer = null; }
    drawDots();
    var scene = scenes[idx];
    body.classList.remove("scene-in");
    void body.offsetWidth;
    body.classList.add("scene-in");

    if (tpl.customRender && scene === "moment") {
      body.innerHTML = '<div class="custom-scene"></div>';
      try {
        var cv = {};
        Object.keys(v).forEach(function (k) {
          if (/^text\d+$/.test(k) && v[k] === defaults[k]) return;
          cv[k] = v[k];
        });
        tpl.customRender(body.querySelector(".custom-scene"), cv,
          { esc: TL.esc, template: tpl, photos: rawPhotos });
      } catch (e) {
        body.querySelector(".custom-scene").innerHTML =
          "<p>Custom scene error — check the console.</p>";
        console.error(e);
      }
      bindNext(); return;
    }

    if (scene === "landing") {
      body.innerHTML =
        '<div class="scene-emoji bounce">' + tpl.emoji + "</div>" +
        "<h2 class=\"scene-title\">" + TL.esc(v.title) + "</h2>" +
        '<p class="scene-text">' + TL.esc(v.subtitle) + "</p>" +
        nextBtn(v.buttonText);
    }
    else if (scene === "letter") {
      body.innerHTML =
        '<div class="envelope">💌</div>' +
        '<div class="letter-card"><h3>' + TL.esc(v.letterTitle) + "</h3>" +
        "<p>" + TL.esc(v.letterBody).replace(/\n/g, "<br>") + "</p></div>" +
        nextBtn("There's more →");
    }
    else if (scene === "moment") {
      renderMoment();
      return;
    }
    else if (scene === "photos") {
      var cards = "";
      for (var p = 1; p <= tpl.photoCount; p++) {
        cards += '<figure class="photo-card">' +
          (rawPhotos[p]
            ? '<img src="' + rawPhotos[p] + '" alt="">'
            : '<div class="photo-placeholder">' + tpl.emoji + "</div>") +
          "<figcaption>" + TL.esc(v["caption" + p] || "") + "</figcaption></figure>";
      }
      body.innerHTML = "<h3 class=\"scene-heading\">Our little gallery 📸</h3>" +
        '<div class="photo-grid">' + cards + "</div>" + nextBtn("Keep going →");
    }
    else if (scene === "songs") {
      var html = "<h3 class=\"scene-heading\">Songs for you 🎧</h3>";
      for (var s = 1; s <= 3; s++) {
        var embed = spotifyEmbed(v["song" + s + "Link"]);
        html += '<div class="song-card"><div class="song-note">🎵</div><div>' +
          "<strong>" + TL.esc(v["song" + s + "Title"] || "A song for you") + "</strong>" +
          (v["song" + s + "Artist"] ? "<small>" + TL.esc(v["song" + s + "Artist"]) + "</small>" : "") +
          "</div></div>" +
          (embed ? '<iframe class="spotify-embed" src="' + embed +
            '" height="80" frameborder="0" allow="encrypted-media" loading="lazy"></iframe>' : "");
      }
      body.innerHTML = html + nextBtn("Almost there →");
    }
    else if (scene === "countdown") {
      body.innerHTML = '<div class="scene-emoji">⏳</div>' +
        "<h3 class=\"scene-heading\">" + TL.esc(v.countdownLabel) + "</h3>" +
        '<div class="countdown-grid" id="cdGrid"></div>' + nextBtn("One last thing →");
      var target = v.countdownDate ? new Date(v.countdownDate + "T00:00:00") : null;
      function tick() {
        var grid = body.querySelector("#cdGrid");
        if (!grid) { clearInterval(timer); return; }
        if (!target || isNaN(target)) {
          grid.innerHTML = '<p class="scene-text">Set a date in the editor to start the countdown.</p>';
          return;
        }
        var diff = target - new Date();
        var past = diff < 0; diff = Math.abs(diff);
        var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
            m = Math.floor(diff / 6e4) % 60, sec = Math.floor(diff / 1e3) % 60;
        grid.innerHTML = [[d, past ? "days since" : "days"], [h, "hours"], [m, "mins"], [sec, "secs"]]
          .map(function (u) {
            return '<div class="cd-box"><strong>' + u[0] + "</strong><small>" + u[1] + "</small></div>";
          }).join("");
      }
      tick(); timer = setInterval(tick, 1000);
    }
    else if (scene === "final") {
      body.innerHTML =
        '<div class="scene-emoji bounce">' + tpl.emoji + "</div>" +
        "<h2 class=\"scene-title\">" + TL.esc(v.finalTitle) + "</h2>" +
        '<p class="scene-text">' + TL.esc(v.finalBody) + "</p>" +
        '<p class="scene-sign">— ' + TL.esc(v.fromName) + "</p>" +
        TL.socialIconsHTML(TL.socialFromValues(v)) +
        '<button class="scene-btn" data-restart>↺ Replay</button>';
      var restart = body.querySelector("[data-restart]");
      if (restart) restart.addEventListener("click", function () { go(0); });
      var wa = body.querySelector("#replyWhats");
      if (wa) wa.addEventListener("click", function () {
        var text = body.querySelector("#replyText").value.trim() ||
          "I loved the page you made me! 💌";
        window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
      });
      var save = body.querySelector("#replySave");
      if (save) save.addEventListener("click", function () {
        var text = body.querySelector("#replyText").value.trim();
        if (!text) { TL.toast("Write a reply first 💌"); return; }
        if (opts.pageId && opts.ownerId && window.Backend) {
          save.disabled = true;
          Backend.sendMessage(opts.pageId, opts.ownerId, "Someone", text)
            .then(function () {
              TL.toast("Reply sent to their mailbox 💌");
              body.querySelector("#replyText").value = "";
            })
            .catch(function (err) { TL.toast(err.message); })
            .then(function () { save.disabled = false; });
        } else {
          TL.toast("Reply on WhatsApp to send it 💌");
        }
      });
    }
    bindNext();
  }

  function renderMoment() {
    var kind = tpl.category === "birthday" ? "cake"
      : (tpl.category === "valentine" || tpl.category === "friendship") ? "balloons"
      : tpl.category === "other" ? "gift" : "hearts";
    var done = 0, total = kind === "gift" ? 1 : 5;
    var items = "";
    if (kind === "cake") {
      items = '<div class="cake"><div class="candles">' +
        Array(5).fill('<button class="candle" aria-label="Blow candle">🕯️</button>').join("") +
        '</div><div class="cake-body">🎂</div></div>';
    } else if (kind === "balloons") {
      items = '<div class="balloons">' +
        ["🎈","🎈","🎈","🎈","🎈"].map(function () {
          return '<button class="balloon" aria-label="Pop balloon">🎈</button>';
        }).join("") + "</div>";
    } else if (kind === "gift") {
      items = '<button class="gift-box" aria-label="Open gift">🎁</button>';
    } else {
      items = '<div class="hearts-row">' +
        Array(5).fill('<button class="heart-btn" aria-label="Collect heart">🤍</button>').join("") +
        "</div>";
    }
    body.innerHTML = "<h3 class=\"scene-heading\">" + TL.esc(v.momentText) + "</h3>" +
      items + '<p class="moment-status" id="momentStatus"></p>' +
      '<div id="momentNext" hidden>' + nextBtn("You did it! Next →") + "</div>";
    bindNext();
    var status = body.querySelector("#momentStatus");
    body.querySelectorAll(".candle,.balloon,.gift-box,.heart-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.classList.contains("done")) return;
        btn.classList.add("done");
        if (kind === "cake") btn.textContent = "💨";
        if (kind === "balloons") btn.textContent = "💥";
        if (kind === "gift") btn.textContent = "💝";
        if (kind === "hearts") btn.textContent = "💖";
        done++;
        status.textContent = kind === "gift" ? "Opened with love!"
          : done + " / " + total;
        if (done >= total) {
          status.textContent = "🎉 " + (kind === "cake" ? "Wish made!" : "All done, cutie!");
          body.querySelector("#momentNext").hidden = false;
          bindNext();
        }
      });
    });
  }

  go(0);
  return { go: go, refresh: function () { go(idx); } };
};

/* Passcode lock gate — ঠিক code দিলে onUnlock() চলবে */
TL.renderLockGate = function (container, tpl, passcode, onUnlock) {
  var entered = "";
  container.innerHTML =
    '<div class="phone-scene" style="--g1:' + tpl.gradient[0] + ";--g2:" +
      tpl.gradient[1] + ";--accent:" + tpl.accent + '">' +
      '<div class="scene-body lock-body">' +
        '<div class="scene-emoji">🔐</div>' +
        '<h3 class="scene-heading">This page is locked</h3>' +
        '<p class="scene-text">Type the secret passcode to open it.</p>' +
        '<div class="lock-dots" id="lockDots"></div>' +
        '<div class="keypad">' +
          ["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(function (k) {
            return '<button class="key" data-k="' + k + '">' + k + "</button>";
          }).join("") +
        "</div>" +
        '<p class="lock-msg" id="lockMsg"></p>' +
      "</div></div>";
  var dotsEl = container.querySelector("#lockDots");
  var msg = container.querySelector("#lockMsg");
  function draw() {
    var len = Math.max(String(passcode).length, entered.length, 4);
    var html = "";
    for (var i = 0; i < len; i++) {
      html += '<span class="lock-dot' + (i < entered.length ? " filled" : "") + '"></span>';
    }
    dotsEl.innerHTML = html;
  }
  draw();
  container.querySelectorAll(".key").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var k = btn.dataset.k;
      if (k === "C") entered = "";
      else if (k === "⌫") entered = entered.slice(0, -1);
      else if (entered.length < 12) entered += k;
      draw();
      if (entered === String(passcode)) {
        msg.textContent = "Unlocked! 💖";
        setTimeout(onUnlock, 350);
      } else if (entered.length >= String(passcode).length) {
        msg.textContent = "Not quite — try again 🥺";
        entered = ""; setTimeout(draw, 250);
      }
    });
  });
};
