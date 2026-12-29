/* Kitty Forgive Me — apology template */
registerTemplate({
  id: "kitty-forgive-me",
  name: "Kitty Forgive Me 🥺",
  category: "apology",
  emoji: "🥺",
  gradient: ["#f9a8d4", "#a855f7"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 11,
  music: false,
  lock: false,
  countdown: false,
  experience: "forgive",
  tagline: "A sweet apology page to say sorry and make them smile.",
  defaults: {
    title: "Forgive me?", subtitle: "I am really sorry",
    letterTitle: "From my heart",
    letterBody: "I am sorry for hurting you. You mean the world to me, and I will do better.",
    finalTitle: "Thank you", finalBody: "For forgiving me and staying.",
    fromName: "Someone who is sorry"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="forgive-me.html" title="Kitty Forgive Me" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
