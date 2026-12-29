/* Kitty Heartfelt Sorry — apology template */
registerTemplate({
  id: "kitty-heartfelt-sorry",
  name: "Kitty Heartfelt Sorry 💗",
  category: "apology",
  emoji: "💗",
  gradient: ["#f9a8d4", "#c084fc"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 8,
  music: false,
  lock: false,
  countdown: false,
  experience: "sorry",
  tagline: "A heartfelt apology page straight from the heart.",
  defaults: {
    title: "I am so sorry", subtitle: "From the bottom of my heart",
    letterTitle: "My apology",
    letterBody: "I am truly sorry. You deserved better from me, and I promise to do better.",
    finalTitle: "Thank you", finalBody: "For listening to my heart.",
    fromName: "Someone who is sorry"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="heartfelt-sorry.html" title="Kitty Heartfelt Sorry" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
