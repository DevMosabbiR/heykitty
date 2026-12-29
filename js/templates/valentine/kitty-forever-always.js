/* Kitty Forever Always ♾️ */
registerTemplate({
  id: "kitty-forever-always",
  name: "Kitty Forever Always ♾️",
  category: "valentine",
  emoji: "♾️",
  gradient: ["#312e81", "#ec4899"],
  accent: "#db2777",
  badges: ["new"],
  photoCount: 0,
  texts: 37,
  music: false,
  lock: false,
  countdown: false,
  experience: "foreveralways",
  tagline: "An interactive love experience, forever and always.",
  defaults: {
    title: "Kitty Forever Always ♾️", subtitle: "An interactive love experience, forever and always.",
    letterTitle: "For you",
    letterBody: "Forever and always, it is you. Every day, every moment.",
    text1: "Forever & Always — An Interactive Love Experience",
    text2: "Sound",
    text3: "Love Note",
    text4: "Customize",
    text5: "for the one my heart beats for",
    text6: "touch the heart",
    text7: "of all the hearts in all the world…",
    text8: "Will You",
    text9: "Be Mine?",
    text10: "I promise, this is only the beginning",
    text11: "you & me, under the stars",
    text12: "you",
    text13: "me",
    text14: "here’s to us, and a love that blooms",
    text15: "I love you",
    text16: "two wings, one sky",
    text17: "fly with me",
    text18: "Replay",
    text19: "To my favorite person,",
    text20: "♥",
    text21: "×",
    text22: "Dearest",
    text23: "you",
    text24: ",",
    text25: "Every second spent with you feels like a quiet miracle. You are my home, my favorite adventure, and the sweetest part of every day. Here is to us, forever and always.",
    text26: "With all my love,",
    text27: "me",
    text28: "Craft Your Personal Message",
    text29: "×",
    text30: "Partner's Name",
    text31: "Your Name",
    text32: "Headline Line 1",
    text33: "Headline Line 2",
    text34: "Promise Subtitle",
    text35: "Personal Handwritten Note",
    text36: "Reset",
    text37: "Save & Apply",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="forever-always.html" title="Kitty Forever Always ♾️" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
