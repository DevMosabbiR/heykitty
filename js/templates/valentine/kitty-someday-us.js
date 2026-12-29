/* Kitty Someday Us 🌅 */
registerTemplate({
  id: "kitty-someday-us",
  name: "Kitty Someday Us 🌅",
  category: "valentine",
  emoji: "🌅",
  gradient: ["#fdba74", "#ec4899"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 10,
  texts: 32,
  music: false,
  lock: false,
  countdown: false,
  experience: "somedayus",
  tagline: "Someday, us \u2014 a dreamy love page.",
  defaults: {
    title: "Kitty Someday Us 🌅", subtitle: "Someday, us \u2014 a dreamy love page.",
    letterTitle: "For you",
    letterBody: "Someday soon, it will be us against the world.",
    text1: "Someday Us 🏡",
    text2: "Our Future Together",
    text3: "A little glimpse of the life we're creating together...",
    text4: "START",
    text5: "How It All Started",
    text6: "It all began with a simple hello that changed everything. From random chats to endless laughter, our story found its start.",
    text7: "How It’s Going",
    text8: "We do fight sometimes, get angry, and even stop talking for a while. But no matter what, we always find our way back to each other. Because this bond means more than any fight ever could.",
    text9: "I Promise You",
    text10: "♥",
    text11: "I'll always listen to your heart.",
    text12: "♥",
    text13: "I'll never stop caring, no matter what.",
    text14: "♥",
    text15: "I'll always choose you, every single day.",
    text16: "♥",
    text17: "I'll stay by your side through everything.",
    text18: "You & Me",
    text19: "Every moment feels like a favorite scene we get to keep forever.",
    text20: "Every moment with you feels like a small piece of our forever.",
    text21: "We’ve laughed, dreamed, and grown together and this is just the beginning.",
    text22: "No matter where life takes us, I’ll always hold these memories close.",
    text23: "You’re not just my present, you’re my favorite part of every tomorrow.",
    text24: "Hide card ↺",
    text25: "TAP HERE",
    text26: "A Special Message",
    text27: "Tap the cute card above to open your hidden note.",
    text28: "THANK YOU",
    text29: "For Everything",
    text30: "Thank you for always being there when I needed someone. You make moments feel special just by being a part of them.",
    text31: "REPLAY",
    text32: "1 / 5",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="someday-us.html" title="Kitty Someday Us 🌅" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
