/* Kitty Balloon Love */
registerTemplate({
  id: "kitty-balloon-love",
  name: "Kitty Balloon Love 🎈",
  category: "valentine",
  emoji: "🎈",
  gradient: ["#f9a8d4", "#93c5fd"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 11,
  music: false,
  lock: false,
  countdown: false,
  experience: "balloonlove",
  tagline: "Love that floats higher with every balloon.",
  defaults: {
    title: "Balloon Love", subtitle: "For someone who lifts my heart",
    letterTitle: "For you",
    letterBody: "You lift my heart higher every day. I love you, today and always.",
    finalTitle: "Float with me", finalBody: "Forever yours.",
    fromName: "Someone who loves you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="balloon-love.html" title="Kitty Balloon Love" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
