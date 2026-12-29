/* Kitty Little Star — interactive birthday storybook */
registerTemplate({
  id: "kitty-little-star",
  name: "Kitty Little Star ⭐",
  category: "birthday",
  emoji: "⭐",
  gradient: ["#fde68a", "#f472b6"],
  accent: "#f59e0b",
  badges: ["new"],
  photoCount: 4,
  music: false,
  lock: false,
  countdown: false,
  experience: "littlestar",
  tagline: "An interactive birthday storybook under the stars.",
  defaults: {
    title: "Little Star", subtitle: "An interactive birthday story",
    letterTitle: "For you",
    letterBody: "Happy birthday, little star. May your year shine as bright as you do.",
    finalTitle: "Shine on", finalBody: "Happy birthday!",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="little-star.html" title="Kitty Little Star" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
