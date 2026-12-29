/* Kitty Birthday Cutie */
registerTemplate({
  id: "kitty-birthday-cutie",
  name: "Kitty Birthday Cutie 🧁",
  category: "birthday",
  emoji: "🧁",
  gradient: ["#fbcfe8", "#f472b6"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 16,
  music: false,
  lock: false,
  countdown: false,
  experience: "cutie",
  tagline: "A cute birthday surprise page full of sweetness.",
  defaults: {
    title: "Happy Birthday, Cutie!", subtitle: "A sweet surprise for you",
    letterTitle: "For you",
    letterBody: "Happy birthday! Wishing you a year as sweet and lovely as you are.",
    finalTitle: "Have the best day", finalBody: "Happy birthday!",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="happy-birthday-cutie.html" title="Kitty Birthday Cutie" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
