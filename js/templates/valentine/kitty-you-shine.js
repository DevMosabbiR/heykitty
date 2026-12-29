/* Kitty You Shine ✨ */
registerTemplate({
  id: "kitty-you-shine",
  name: "Kitty You Shine ✨",
  category: "valentine",
  emoji: "✨",
  gradient: ["#fde68a", "#a855f7"],
  accent: "#a855f7",
  badges: ["new"],
  photoCount: 0,
  texts: 34,
  music: false,
  lock: false,
  countdown: false,
  experience: "youshine",
  tagline: "A shining page for someone who lights up your world.",
  defaults: {
    title: "Kitty You Shine ✨", subtitle: "A shining page for someone who lights up your world.",
    letterTitle: "For you",
    letterBody: "You shine brighter than every star. I am so lucky to have you.",
    text1: "You Shine 💫",
    text2: "Just for you",
    text3: "Tap to open",
    text4: "Detecting sweetness...",
    text5: "OFFICIAL REPORT",
    text6: "29 Dec 2026",
    text7: "ITEM:",
    text8: "YOU",
    text9: "CUTENESS:",
    text10: "UNLIMITED",
    text11: "SWEETNESS:",
    text12: "OVERLOAD",
    text13: "VIBE:",
    text14: "PERFECT",
    text15: "TOTAL:",
    text16: "100% LOVELY",
    text17: "||| || ||| || ||||",
    text18: "Continue",
    text19: "→",
    text20: "✨ Official Result",
    text21: "You Shine",
    text22: "Just a little reminder that",
    text23: "you",
    text24: "bring warmth, calm, and effortless magic wherever you go. Never forget how bright your light truly is.",
    text25: "Unlimited Cuteness",
    text26: "Overload Sweetness",
    text27: "Perfect Vibe",
    text28: "Send Hearts 💕",
    text29: "Replay ↺",
    text30: "Change name",
    text31: "Change the name",
    text32: "Updates the intro, official receipt report, and final card right away.",
    text33: "Cancel",
    text34: "Save",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="you-shine.html" title="Kitty You Shine ✨" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
