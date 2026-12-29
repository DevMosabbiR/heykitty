/* Kitty Make a Wish */
registerTemplate({
  id: "kitty-make-a-wish",
  name: "Kitty Make a Wish 🌠",
  category: "birthday",
  emoji: "🌠",
  gradient: ["#312e81", "#f472b6"],
  accent: "#f59e0b",
  badges: ["new"],
  photoCount: 9,
  music: false,
  lock: false,
  countdown: false,
  experience: "wish",
  tagline: "Make a wish under the stars on their birthday.",
  defaults: {
    title: "Make a Wish", subtitle: "Close your eyes and wish",
    letterTitle: "For you",
    letterBody: "Happy birthday! May every wish you make today come true.",
    finalTitle: "Wish granted", finalBody: "Happy birthday!",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="make-a-wish.html" title="Kitty Make a Wish" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
