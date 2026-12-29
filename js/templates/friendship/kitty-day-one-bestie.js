/* Kitty Day One Bestie — envelope, cassette, album, chits, band, letter */
registerTemplate({
  id: "kitty-day-one-bestie",
  name: "Kitty Day One Bestie 💗",
  category: "friendship",
  emoji: "💗",
  gradient: ["#93d7fb", "#ff8fba"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 9,
  music: false,
  lock: false,
  countdown: false,
  experience: "bestie",
  tagline: "Envelope, cassette, album, secret chits and a friendship band for your day one.",
  defaults: {
    title: "Hey bestie, this is for you", subtitle: "A little scrapbook, made with love",
    letterTitle: "Dear bestie",
    letterBody: "Thank you for every laugh, every secret kept, every bad day you turned into a good one. You are family I got to choose.",
    finalTitle: "Forever us", finalBody: "Day one bestie, every single day.",
    fromName: "Your best friend"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="day-one-bestie.html" title="Kitty Day One Bestie" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
