/* Kitty Cuddle — cute overload */
registerTemplate({
  id: "kitty-cuddle",
  name: "Kitty Cuddle 🧸",
  category: "valentine",
  emoji: "🧸",
  gradient: ["#f9a8d4", "#f472b6"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 6,
  music: false,
  lock: false,
  countdown: false,
  experience: "cuddle",
  tagline: "A cute overload page with a magic-word lock that always opens.",
  defaults: {
    title: "Cuddle", subtitle: "Cute overload inside",
    letterTitle: "For you",
    letterBody: "You unlocked my heart. This little page is full of love for you.",
    finalTitle: "Love you", finalBody: "Always.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="cuddle.html" title="Kitty Cuddle" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
