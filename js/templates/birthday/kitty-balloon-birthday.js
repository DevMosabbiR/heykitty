/* Kitty Balloon Birthday — balloons, letter envelope, cake wish */
registerTemplate({
  id: "kitty-balloon-birthday",
  name: "Kitty Balloon Birthday 🎈",
  category: "birthday",
  emoji: "🎈",
  gradient: ["#f9a8d4", "#ec4899"],
  accent: "#ec4899",
  badges: ["new"],
  free: true,
  photoCount: 3,
  music: false,
  lock: false,
  countdown: false,
  experience: "balloonbirthday",
  tagline: "Pop the balloons, open the heart letter, make a birthday wish.",
  defaults: {
    title: "Happy Birthday!", subtitle: "A tiny surprise for you",
    letterTitle: "A letter for you", letterBody: "From the day you came into my life, ordinary days started feeling special.",
    finalTitle: "Happy Birthday!", finalBody: "May your year be as beautiful as your smile.",
    fromName: "Someone who cares"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="balloon-birthday.html" style="width:100%;height:min(640px,82dvh);border:0;border-radius:24px;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
