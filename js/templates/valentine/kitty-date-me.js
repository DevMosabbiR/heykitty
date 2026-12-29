/* Kitty Date Me 💘 */
registerTemplate({
  id: "kitty-date-me",
  name: "Kitty Date Me 💘",
  category: "valentine",
  emoji: "💘",
  gradient: ["#f9a8d4", "#a855f7"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 1,
  texts: 7,
  music: false,
  lock: false,
  countdown: false,
  experience: "dateme",
  tagline: "A cute page to ask them out on a date.",
  defaults: {
    title: "Kitty Date Me 💘", subtitle: "A cute page to ask them out on a date.",
    letterTitle: "For you",
    letterBody: "Will you go on a date with me? I promise good food and better company.",
    text1: "Date Me? 🍓",
    text2: "← Back",
    text3: "✎ Name",
    text4: "Personalize Name",
    text5: "Enter the name to show across all 12 screens 💕",
    text6: "Cancel",
    text7: "Save Name",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="date-me.html" title="Kitty Date Me 💘" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
