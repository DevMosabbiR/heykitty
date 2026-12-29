/* Kitty Oops My Bad 🥺 */
registerTemplate({
  id: "kitty-oops-my-bad",
  name: "Kitty Oops My Bad 🥺",
  category: "apology",
  emoji: "🥺",
  gradient: ["#fde68a", "#f472b6"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 4,
  texts: 22,
  music: false,
  lock: false,
  countdown: false,
  experience: "oopsmybad",
  tagline: "Oops, my bad \u2014 a cute apology page.",
  defaults: {
    title: "Kitty Oops My Bad 🥺", subtitle: "Oops, my bad \u2014 a cute apology page.",
    letterTitle: "For you",
    letterBody: "Oops, my bad. I am really sorry, please forgive me.",
    text1: "Oops, My Bad 🙊",
    text2: "Hey Cutiepie",
    text3: "Can we talk for a moment? There’s something important I want to tell you.",
    text4: "Continue",
    text5: "I know I hurt you... and I've been feeling bad about it.",
    text6: "Next",
    text7: "→",
    text8: "Little things I want to tell you...",
    text9: "Tap each one",
    text10: "I messed up... and I’m really sorry for that.",
    text11: "I promise I’ll be better for you.",
    text12: "Please forgive me... You mean so much to me.",
    text13: "My message",
    text14: "→",
    text15: "From my heart...",
    text16: "↓",
    text17: "Tap to see message",
    text18: "↓",
    text19: "I'm Sorry",
    text20: "I'm Sorry",
    text21: "For hurting you and making you feel upset, I’m truly sorry. I never wanted to be the reason behind your tears or your silence. You matter to me more than I always manage to show, and I hate that I let you down. I promise to grow, to listen, and to be better for you every single day. Thank you for staying, for caring, and for being you. I’m really trying... and I hope you can forgive me.",
    text22: "Tap to close",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="oops-my-bad.html" title="Kitty Oops My Bad 🥺" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
