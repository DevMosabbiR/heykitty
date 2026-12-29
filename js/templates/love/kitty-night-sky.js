/* Kitty Night Sky — under the same night sky, 3D clickable */
registerTemplate({
  id: "kitty-night-sky",
  name: "Kitty Night Sky 🌙",
  category: "valentine",
  emoji: "🌙",
  gradient: ["#312e81", "#ec4899"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 7,
  music: false,
  lock: false,
  countdown: false,
  experience: "nightsky",
  tagline: "Under the same night sky — 3D, clickable, full of stars and hearts.",
  defaults: {
    title: "Under the Same Night Sky", subtitle: "For someone special",
    letterTitle: "From my heart",
    letterBody: "Wherever you are, we are under the same night sky. Thinking of you, always.",
    finalTitle: "Always yours", finalBody: "Under the same night sky, forever.",
    fromName: "Someone who loves you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="night-sky.html" title="Kitty Night Sky" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
