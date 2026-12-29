/* Kitty Now Streaming Us — love template */
registerTemplate({
  id: "kitty-now-streaming",
  name: "Kitty Now Streaming Us 🎬",
  category: "valentine",
  emoji: "🎬",
  gradient: ["#1e1b4b", "#ec4899"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 11,
  music: false,
  lock: false,
  countdown: false,
  experience: "streaming",
  tagline: "Your love story, now streaming like a movie.",
  defaults: {
    title: "Now Streaming: Us", subtitle: "Our story, episode by episode",
    letterTitle: "For you",
    letterBody: "Every episode with you is my favourite. Here is to our next season together.",
    finalTitle: "To be continued", finalBody: "Forever, with you.",
    fromName: "Your co-star"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="now-streaming-us.html" title="Kitty Now Streaming Us" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
