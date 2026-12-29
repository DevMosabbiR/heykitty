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

    function sceneSVG() {
      var stars = "";
      for (var i = 0; i < 42; i++) {
        var x = (i * 67) % 300, y = (i * 37) % 150;
        stars += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 ? 1.2 : 2) +
          '" fill="#fef9c3" opacity="' + (0.45 + (i % 5) / 10) + '"/>';
      }
      return '<svg class="sg-svg" viewBox="0 0 300 300" aria-hidden="true">' +
        '<defs><linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#171233"/><stop offset=".55" stop-color="#3730a3"/>' +
        '<stop offset="1" stop-color="#7c3aed"/></linearGradient>' +
        '<linearGradient id="sgAur" x1="0" x2="1"><stop offset="0" stop-color="#2dd4bf" stop-opacity="0"/>' +
        '<stop offset=".35" stop-color="#2dd4bf"/><stop offset=".65" stop-color="#a78bfa"/>' +
        '<stop offset="1" stop-color="#f472b6" stop-opacity="0"/></linearGradient>' +
        '<radialGradient id="sgGlow"><stop offset="0" stop-color="#fde68a" stop-opacity=".9"/>' +
        '<stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>' +
        '<rect width="300" height="300" fill="url(#sgSky)"/>' + stars +
        '<path class="sg-aurora-path" d="M-10 78 C60 30 120 96 190 52 C240 24 285 52 315 34 L315 78 C250 108 205 70 140 104 C80 134 30 104 -10 122 Z" fill="url(#sgAur)" opacity=".55"/>' +
        '<circle cx="248" cy="52" r="19" fill="#fef3c7"/><circle cx="240" cy="46" r="16" fill="#2e2a72" opacity=".28"/>' +
        '<g><path d="M28 196 L78 156 L128 196 Z" fill="#7f1d1d"/><path d="M22 198 L78 150 L134 198 L124 198 L78 160 L32 198Z" fill="#fff"/>' +
        '<rect x="42" y="194" width="72" height="58" rx="7" fill="#92400e"/>' +
        '<rect x="54" y="208" width="18" height="20" rx="3" fill="#fbbf24"/><rect x="86" y="208" width="18" height="20" rx="3" fill="#fde68a"/>' +
        '<rect x="70" y="222" width="17" height="30" rx="8" fill="#451a03"/><circle cx="78" cy="190" r="7" fill="#fbbf24"/></g>' +
        '<g fill="#14532d"><path d="M196 252 L220 178 L244 252Z"/><path d="M228 252 L250 190 L272 252Z"/><path d="M176 252 L194 202 L212 252Z"/></g>' +
        '<g fill="#fff" opacity=".9"><path d="M208 204 L220 178 L232 204Z"/><path d="M240 212 L250 190 L260 212Z"/></g>' +
        '<circle cx="158" cy="206" r="30" fill="url(#sgGlow)"/><rect x="155" y="204" width="6" height="48" fill="#1f2937"/>' +
        '<circle cx="158" cy="198" r="9" fill="#fbbf24"/><path d="M148 192 L158 180 L168 192Z" fill="#111827"/>' +
        '<ellipse cx="150" cy="292" rx="190" ry="58" fill="#fff"/><ellipse cx="70" cy="272" rx="90" ry="28" fill="#e0f2fe"/>' +
        '</svg>';
    }
    function catSVG(cls) {
      return '<svg class="sg-cat-svg ' + (cls || "") + '" viewBox="0 0 140 150" aria-hidden="true">' +
        '<ellipse cx="70" cy="112" rx="46" ry="34" fill="#fff"/>' +
        '<circle cx="70" cy="62" r="40" fill="#fff"/>' +
        '<path d="M38 40 L30 8 L58 28Z" fill="#fff"/><path d="M102 40 L110 8 L82 28Z" fill="#fff"/>' +
        '<path d="M41 34 L37 18 L52 29Z" fill="#f9a8d4"/><path d="M99 34 L103 18 L88 29Z" fill="#f9a8d4"/>' +
        '<circle cx="54" cy="60" r="5" fill="#1f2937"/><circle cx="86" cy="60" r="5" fill="#1f2937"/>' +
        '<path d="M65 72 Q70 76 75 72" stroke="#be185d" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<circle cx="42" cy="74" r="8" fill="#fbcfe8"/><circle cx="98" cy="74" r="8" fill="#fbcfe8"/>' +
        '<path d="M34 94 Q70 112 106 94 L102 112 Q70 126 38 112Z" fill="#dc2626"/>' +
        '<rect x="92" y="104" width="16" height="34" rx="7" fill="#b91c1c"/>' +
        '<circle cx="70" cy="116" r="4" fill="#1f2937"/><circle cx="70" cy="130" r="4" fill="#1f2937"/></svg>';
    }
    function cakeSVG() {
      return '<svg class="sg-cake-svg" viewBox="0 0 150 130" aria-hidden="true">' +
        '<g id="sgFlamesSvg"><ellipse cx="45" cy="18" rx="6" ry="11" fill="#fbbf24"/>' +
        '<ellipse cx="75" cy="12" rx="6" ry="12" fill="#f59e0b"/><ellipse cx="105" cy="18" rx="6" ry="11" fill="#fbbf24"/></g>' +
        '<rect x="42" y="28" width="6" height="24" fill="#f472b6"/><rect x="72" y="24" width="6" height="28" fill="#38bdf8"/>' +
        '<rect x="102" y="28" width="6" height="24" fill="#a78bfa"/>' +
        '<rect x="28" y="52" width="94" height="24" rx="8" fill="#fff"/><path d="M28 60 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 22 0 v-8 H28Z" fill="#f9a8d4"/>' +
        '<rect x="18" y="76" width="114" height="30" rx="9" fill="#ec4899"/><path d="M18 84 q14 13 28 0 q14 13 28 0 q14 13 28 0 q14 13 30 0 v-8 H18Z" fill="#fff"/>' +
        '<ellipse cx="75" cy="112" rx="66" ry="9" fill="#e5e7eb"/></svg>';
    }
    function village(extra) {
      return '<div class="sg-globe">' + sceneSVG() +
        '<div class="sg-snowfall">' + "❄ ❅ ❄ ❅ ❄ ❅ ❄".split(" ").map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</div>" + (extra || "") + "</div>" +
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
            catSVG() +
            '<div class="sg-bubble">Hi ' + esc(v.recipientName) +
            "! Is that really you? 🎉</div>") + "</div>" +
          '<button class="sg-btn" data-go>Yes, it\'s me! 💖</button>';
        el.querySelector("[data-go]").addEventListener("click", function () { go(4); });
      } else if (stage === 4) { /* candles */
        el.innerHTML = head("Make a wish…", "Hold the button to blow out the candles") +
          '<div class="sg-stage">' + village(
            '<div class="sg-cake">' + cakeSVG() + '</div>' + catSVG('small')) + "</div>" + bar() +
          '<button class="sg-btn" id="sgBlow">💨 Hold to blow</button>';
        var hold = null;
        var btn = el.querySelector("#sgBlow");
        function start(e) {
          e.preventDefault();
          hold = setInterval(function () {
            progress += 4;
            var b = el.querySelector(".sg-bar i");
            if (b) b.style.width = Math.min(100, progress) + "%";
            if (progress > 45) { var f1 = el.querySelectorAll("#sgFlamesSvg ellipse"); if (f1[2]) f1[2].style.opacity = 0; }
            if (progress > 75) { var f2 = el.querySelectorAll("#sgFlamesSvg ellipse"); if (f2[1]) f2[1].style.opacity = 0; if (f2[0]) f2[0].style.opacity = .35; }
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
            catSVG('small') + '<div class="sg-cake small">' + cakeSVG() + '</div>') +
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
