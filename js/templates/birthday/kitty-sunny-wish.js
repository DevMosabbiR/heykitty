/* Kitty Sunny Wish ☀️ */
registerTemplate({
  id: "kitty-sunny-wish",
  name: "Kitty Sunny Wish ☀️",
  category: "birthday",
  emoji: "☀️",
  gradient: ["#fde68a", "#fb923c"],
  accent: "#f59e0b",
  badges: ["new"],
  photoCount: 7,
  texts: 29,
  music: false,
  lock: false,
  countdown: false,
  experience: "sunnywish",
  tagline: "A sunny birthday surprise full of warmth.",
  defaults: {
    title: "Kitty Sunny Wish ☀️", subtitle: "A sunny birthday surprise full of warmth.",
    letterTitle: "For you",
    letterBody: "Happy birthday! May your year be as sunny as your smile.",
    text1: "Sunny Wish ☀ Birthday Surprise",
    text2: "Loading your birthday surprise...",
    text3: "A Cutiepie was born today, 21 years ago!",
    text4: "Yes, it’s YOU! A little surprise awaits...",
    text5: "Start the surprise",
    text6: "Happy Birthday, Cutiepiee!",
    text7: "Decorate",
    text8: "Pop all 4 balloons",
    text9: "You",
    text10: "are",
    text11: "a",
    text12: "Cutiee",
    text13: "You are a Cutiee",
    text14: "Next →",
    text15: "Some Sweet Moments",
    text16: "(Swipe for more)",
    text17: "Open My Message",
    text18: "A Special Message",
    text19: "Tap to open",
    text20: "Happy",
    text21: "Birthday",
    text22: "to you",
    text23: "Happy Birthday, Cutiepie! You deserve all the happiness, love, and smiles in the world today and always. You have this special way of making everything around you brighter, your smile, your kindness, and the way you make people feel truly cared for. I hope your day is filled with laughter, surprises, and moments that make your heart happy. You’re truly one of a kind, and I just want you to know how special you are. Keep being the amazing person you are, spreading joy wherever you go. Wishing you endless happiness, success, and all the sweet things life has to offer. 💗",
    text24: "Next →",
    text25: "One Last Thing...",
    text26: "Tap the gift",
    text27: "Lots of love for you ❤️",
    text28: "Once again, Happy Birthday! Hope you loved your surprise.",
    text29: "Replay",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="sunny-wish.html" title="Kitty Sunny Wish ☀️" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
