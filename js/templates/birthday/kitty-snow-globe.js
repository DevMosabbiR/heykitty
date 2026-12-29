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
    el.innerHTML = '<iframe src="snow-globe.html" title="Kitty Snow Globe" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
