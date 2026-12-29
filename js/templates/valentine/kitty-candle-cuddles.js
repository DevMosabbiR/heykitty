/* Kitty Candle Cuddles */
registerTemplate({
  id: "kitty-candle-cuddles",
  name: "Kitty Candle Cuddles 🕯️",
  category: "valentine",
  emoji: "🕯️",
  gradient: ["#fde68a", "#f472b6"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 7,
  music: false,
  lock: false,
  countdown: false,
  experience: "candle",
  tagline: "Warm candlelight cuddles for someone you love.",
  defaults: {
    title: "Candle Cuddles", subtitle: "Warmth, just for you",
    letterTitle: "For you",
    letterBody: "Like a candle in the dark, you make everything warmer. I love you.",
    finalTitle: "Stay warm", finalBody: "Forever yours.",
    fromName: "Someone who loves you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="candle-cuddles.html" title="Kitty Candle Cuddles" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
