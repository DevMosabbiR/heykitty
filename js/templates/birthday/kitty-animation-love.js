/* Kitty Animation Love — animated birthday surprise page */
registerTemplate({
  id: "kitty-animation-love",
  name: "Kitty Animation Love 💝",
  category: "birthday",
  emoji: "💝",
  gradient: ["#ff8fb8", "#a855f7"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 3,
  music: false,
  lock: false,
  countdown: false,
  experience: "animationlove",
  tagline: "Floating hearts, a gift box, a candle to blow — pure animated magic.",
  defaults: {
    title: "Happy Birthday!", subtitle: "A tiny surprise for you",
    letterTitle: "A letter for you", letterBody: "From the day you came into my life, ordinary days started feeling special.",
    finalTitle: "Happy Birthday!", finalBody: "May your year be as beautiful as your smile.",
    fromName: "Someone who cares"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="animation-love.html" style="width:100%;height:min(640px,82dvh);border:0;border-radius:24px;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
