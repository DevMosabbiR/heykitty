/* Kitty Sealed Heart — love template */
registerTemplate({
  id: "kitty-sealed-heart",
  name: "Kitty Sealed Heart 💌",
  category: "valentine",
  emoji: "💌",
  gradient: ["#f9a8d4", "#a855f7"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 13,
  music: false,
  lock: false,
  countdown: false,
  experience: "sealed",
  tagline: "A tiny world with their name on it, sealed with love.",
  defaults: {
    title: "Sealed Heart", subtitle: "A tiny world with your name on it",
    letterTitle: "For you",
    letterBody: "I made a tiny world and put your name on it, because my heart already has it.",
    finalTitle: "Sealed with love", finalBody: "Forever yours.",
    fromName: "Someone who loves you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="sealed-heart.html" title="Kitty Sealed Heart" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
