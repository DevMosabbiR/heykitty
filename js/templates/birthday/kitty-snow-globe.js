/* Kitty Snow Globe Birthday — interactive gesture template.
   Frost wipe → shake → snow-cat → candles → aurora → frozen photos
   → yarn letter → finale. Original KittyLove wording/artwork. */
registerTemplate({
  id: "kitty-snow-globe",
  name: "Kitty Snow Globe Birthday ❄️",
  category: "birthday",
  emoji: "🔮",
  gradient: ["#312e81", "#7c3aed"],
  accent: "#ec4899",
  pattern: "stars",
  badges: ["new", "trending"],
  photoCount: 3,
  music: true,
  lock: false,
  countdown: false,
  experience: "snowglobe",
  tagline: "Wipe the frost, shake the globe, build a snow-cat and paint the sky — a tiny winter birthday world.",
  defaults: {
    recipientName: "Cutie",
    title: "Happy Birthday!",
    subtitle: "I made you a tiny winter world. Come inside…",
    letterTitle: "A letter in the snow 💌",
    letterBody: "Dear birthday star,\n\nThank you for every laugh, every kind word, and every ordinary day you quietly made brighter. I hope this year gives you back even a little of the warmth you give everyone else.\n\nStay cozy, stay wonderful — and save me a slice of cake.",
    finalTitle: "Happy Birthday, once more 🎉",
    finalBody: "Shake the globe whenever you need a smile. Someone out here is very glad you were born.",
    fromName: "Your favourite human"
  },
  fields: [
    { title: "Snow globe", fields: [
      { key: "recipientName", label: "Their name (shown in frost & sky)", type: "text" },
      { key: "title", label: "Birthday heading", type: "text" },
      { key: "subtitle", label: "Intro line", type: "textarea" }
    ]},
    { title: "Frozen photos (3)", fields: [
      { key: "photo1", label: "Photo 1", type: "photo" },
      { key: "caption1", label: "Caption 1", type: "text" },
      { key: "photo2", label: "Photo 2", type: "photo" },
      { key: "caption2", label: "Caption 2", type: "text" },
      { key: "photo3", label: "Photo 3", type: "photo" },
      { key: "caption3", label: "Caption 3", type: "text" }
    ]},
    { title: "Letter", fields: [
      { key: "letterTitle", label: "Letter heading", type: "text" },
      { key: "letterBody", label: "Your letter", type: "textarea", rows: 6 }
    ]},
    { title: "Songs", fields: [
      { key: "song1Title", label: "Song 1 title", type: "text" },
      { key: "song1Artist", label: "Song 1 artist", type: "text" },
      { key: "song1Link", label: "Song 1 Spotify link", type: "url" }
    ]},
    { title: "Final letter", fields: [
      { key: "finalTitle", label: "Final heading", type: "text" },
      { key: "finalBody", label: "Final words", type: "textarea", rows: 4 },
      { key: "fromName", label: "Sign-off", type: "text" }
    ]},
    { title: "Your social links (optional)", fields: [
      { key: "socialFacebook", label: "Facebook link", type: "url" },
      { key: "socialInstagram", label: "Instagram link", type: "url" },
      { key: "socialX", label: "X (Twitter) link", type: "url" },
      { key: "socialYoutube", label: "YouTube link", type: "url" }
    ]}
  ],
  customRender: function (el, v, ctx) {
    var esc = ctx.esc, photos = ctx.photos || {};
    var stage = 0, progress = 0, taps = 0, photoIdx = 1, ball = 0;
    var TOTAL = 9;
    function dots() {
      var h = '<div class="sg-dots">';
      for (var i = 0; i < TOTAL; i++)
        h += '<span class="' + (i <= stage ? "on" : "") + '"></span>';
      return h + "</div>";
    }
    function bar() {
      return '<div class="sg-bar"><i style="width:' + Math.min(100, progress) +
        '%"></i><b>❄️</b></div>';
    }
    function village(extra) {
      return '<div class="sg-globe"><div class="sg-sky">✦ · ✧ · ✦</div>' +
        '<div class="sg-aurora"></div><div class="sg-moon">🌙</div>' +
        '<div class="sg-house">🏠</div><div class="sg-trees">🌲🌲</div>' +
        '<div class="sg-lamp">🏮</div><div class="sg-snowfall">' +
        "❄ ❅ ❄ ❅ ❄ ❅ ❄".split(" ").map(function (c) {
          return "<span>" + c + "</span>"; }).join("") + "</div>" +
        '<div class="sg-ground"></div>' + (extra || "") + "</div>" +
        '<div class="sg-base"><span>' + esc(v.recipientName) + "</span></div>";
    }
    function head(t, sub) {
      return dots() + '<h3 class="sg-title">' + esc(t) + "</h3>" +
        (sub ? '<p class="sg-sub">' + esc(sub) + "</p>" : "");
    }
    function drag(area, need, done) {
      var last = null;
      function move(e) {
        var x = e.touches ? e.touches[0].clientX : e.clientX;
        var y = e.touches ? e.touches[0].clientY : e.clientY;
        if (last) {
          progress += (Math.abs(x - last[0]) + Math.abs(y - last[1])) / need * 100;
          var b = el.querySelector(".sg-bar i");
          if (b) b.style.width = Math.min(100, progress) + "%";
          var f = el.querySelector(".sg-frost");
          if (f) f.style.opacity = Math.max(0, 1 - progress / 100);
          var a = el.querySelector(".sg-aurora");
          if (a) a.style.opacity = Math.min(1, progress / 100);
          if (progress >= 100) { cleanup(); done(); }
        }
        last = [x, y];
      }
      function up() { last = null; }
      function cleanup() {
        area.removeEventListener("pointermove", move);
        area.removeEventListener("pointerup", up);
      }
      area.addEventListener("pointerdown", function (e) {
        last = [e.clientX, e.clientY]; e.preventDefault();
      });
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerup", up);
      area.style.touchAction = "none";
    }
    function go(n) { stage = n; progress = 0; taps = 0; render(); }
    function fallback(label, fn) {
      return '<button class="sg-link" data-fb>' + label + "</button>";
    }
    function bindFallback(fn) {
      var b = el.querySelector("[data-fb]");
      if (b) b.addEventListener("click", fn);
    }
    function render() {
      if (stage === 0) { /* frost */
        el.innerHTML = head(v.title, v.subtitle) +
          '<div class="sg-stage" id="sgArea">' + village() +
          '<div class="sg-frost"><span class="sg-name">' + esc(v.recipientName) +
          "</span></div></div>" + bar() +
          '<p class="sg-hint">👆 Wipe the frost with your finger</p>' +
          fallback("do it for me");
        drag(el.querySelector("#sgArea"), 900, function () { go(1); });
        bindFallback(function () { go(1); });
      } else if (stage === 1) { /* shake */
        el.innerHTML = head("Shake the globe!", "Drag side to side — make it snow") +
          '<div class="sg-stage sg-shake" id="sgArea">' + village() + "</div>" + bar();
        drag(el.querySelector("#sgArea"), 1100, function () { go(2); });
      } else if (stage === 2) { /* snowball */
        el.innerHTML = head(ball === 0 ? "Roll a snowball" : "Now a smaller one for the head",
          "Drag left and right to roll it bigger") +
          '<div class="sg-stage" id="sgArea">' + village(
            '<div class="sg-ball" id="sgBall">' + (ball ? "⚪" : "⚪") + "</div>") +
          "</div>" + bar();
        var area = el.querySelector("#sgArea");
        drag(area, 800, function () {
          if (ball === 0) { ball = 1; progress = 0; render(); }
          else go(3);
        });
        area.addEventListener("pointermove", function () {
          var b = el.querySelector("#sgBall");
          if (b) b.style.fontSize = (44 + progress * 0.7) + "px";
        });
      } else if (stage === 3) { /* snow-cat dialogue */
        el.innerHTML = head("Look who you made!") +
          '<div class="sg-stage">' + village(
            '<div class="sg-cat">🐱<span class="sg-scarf">🧣</span></div>' +
            '<div class="sg-bubble">Hi ' + esc(v.recipientName) +
            "! Is that really you? 🎉</div>") + "</div>" +
          '<button class="sg-btn" data-go>Yes, it\'s me! 💖</button>';
        el.querySelector("[data-go]").addEventListener("click", function () { go(4); });
      } else if (stage === 4) { /* candles */
        el.innerHTML = head("Make a wish…", "Hold the button to blow out the candles") +
          '<div class="sg-stage">' + village(
            '<div class="sg-cake"><span id="sgFlames">🕯️🕯️🕯️</span><br>🎂</div>' +
            '<div class="sg-cat small">🐱</div>') + "</div>" + bar() +
          '<button class="sg-btn" id="sgBlow">💨 Hold to blow</button>';
        var hold = null;
        var btn = el.querySelector("#sgBlow");
        function start(e) {
          e.preventDefault();
          hold = setInterval(function () {
            progress += 4;
            var b = el.querySelector(".sg-bar i");
            if (b) b.style.width = Math.min(100, progress) + "%";
            if (progress > 45) el.querySelector("#sgFlames").textContent = "🕯️🕯️💨";
            if (progress > 75) el.querySelector("#sgFlames").textContent = "🕯️💨💨";
            if (progress >= 100) { clearInterval(hold); go(5); }
          }, 50);
        }
        function stop() { if (hold) clearInterval(hold); }
        btn.addEventListener("pointerdown", start);
        btn.addEventListener("pointerup", stop);
        btn.addEventListener("pointerleave", stop);
      } else if (stage === 5) { /* aurora */
        el.innerHTML = head("Paint the sky", "Drag across the sky to paint the aurora") +
          '<div class="sg-stage" id="sgArea">' + village() + "</div>" + bar() +
          fallback("do it for me");
        drag(el.querySelector("#sgArea"), 1000, function () { go(6); });
        bindFallback(function () { go(6); });
      } else if (stage === 6) { /* frozen photos */
        var p = photoIdx;
        el.innerHTML = head("Frozen memories", "Tap the ice to crack it open (" + p + " / 3)") +
          '<div class="sg-photo" id="sgPhoto">' +
          (photos[p] ? '<img src="' + photos[p] + '" alt="">'
                     : '<div class="sg-photo-ph">🐱</div>') +
          '<div class="sg-ice" id="sgIce">❄️</div>' +
          "<figcaption>" + esc(v["caption" + p] || "") + "</figcaption></div>" +
          '<div id="sgNext"></div>';
        el.querySelector("#sgPhoto").addEventListener("click", function () {
          taps++;
          var ice = el.querySelector("#sgIce");
          if (taps === 1) ice.textContent = "🧊";
          if (taps === 2) { ice.textContent = "💥"; ice.style.opacity = ".55"; }
          if (taps >= 3) {
            ice.remove();
            el.querySelector("#sgNext").innerHTML =
              '<button class="sg-btn" data-go>' +
              (p < 3 ? "Next memory →" : "One last thing 💌") + "</button>";
            el.querySelector("[data-go]").addEventListener("click", function () {
              if (p < 3) { photoIdx++; taps = 0; render(); } else go(7);
            });
          }
        });
      } else if (stage === 7) { /* yarn letter gate */
        el.innerHTML = head("Unravel the letter", "Drag the yarn to open it") +
          '<div class="sg-stage" id="sgArea"><div class="sg-knit">🧶<br>' +
          esc(v.recipientName) + " 💖 ❄️ 💖</div></div>" + bar() +
          fallback("do it for me");
        drag(el.querySelector("#sgArea"), 800, function () { go(8); });
        bindFallback(function () { go(8); });
      } else { /* letter + finale */
        el.innerHTML = head(v.letterTitle) +
          '<div class="sg-letter"><p>' +
          esc(v.letterBody).replace(/\n/g, "<br>") + "</p>" +
          '<p class="sg-sign">— ' + esc(v.fromName) + "</p></div>" +
          '<div class="sg-stage">' + village(
            '<div class="sg-cat small">🐱</div><div class="sg-cake small">🎂</div>') +
          "</div>" +
          '<p class="sg-hint">Tap the globe for fireworks ✨ then Continue below</p>' +
          '<button class="sg-btn ghost" data-replay>↺ Play again</button>';
        el.querySelector(".sg-stage").addEventListener("click", function (e) {
          var s = document.createElement("span");
          s.className = "sg-firework"; s.textContent = "🎆";
          s.style.left = (e.offsetX || 60) + "px";
          s.style.top = (e.offsetY || 40) + "px";
          e.currentTarget.appendChild(s);
          setTimeout(function () { s.remove(); }, 900);
        });
        el.querySelector("[data-replay]").addEventListener("click", function () {
          ball = 0; photoIdx = 1; go(0);
        });
      }
    }
    render();
  }
});
