/* Kitty Birthday Message — heart tree, memory cards, big message, surprise ball */
registerTemplate({
  id: "kitty-birthday-message",
  name: "Kitty Birthday Message 💌",
  category: "birthday",
  emoji: "💌",
  gradient: ["#7e22ce", "#ec4899"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 3,
  music: false,
  lock: false,
  countdown: false,
  experience: "birthdaymessage",
  tagline: "Heart tree, memory cards, a big message and a surprise ball reveal.",
  defaults: {
    title: "Happy Birthday!", subtitle: "Someone made a birthday surprise just for you.",
    letterTitle: "For you, from my heart",
    letterBody: "Happy birthday to the person who makes every day brighter just by being in it. May your dreams come closer, your worries grow smaller, and your smile stay exactly as it is today.",
    finalTitle: "Happy Birthday!", finalBody: "May your year be filled with love and laughter.",
    fromName: "Someone who cares"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="birthday-message.html" title="Kitty Birthday Message" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
