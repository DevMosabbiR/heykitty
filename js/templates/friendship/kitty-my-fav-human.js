/* Kitty My Fav Human 🫶 */
registerTemplate({
  id: "kitty-my-fav-human",
  name: "Kitty My Fav Human 🫶",
  category: "friendship",
  emoji: "🫶",
  gradient: ["#93d7fb", "#f9a8d4"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 3,
  texts: 20,
  music: false,
  lock: false,
  countdown: false,
  experience: "myfavhuman",
  tagline: "For your favourite human in the whole world.",
  defaults: {
    title: "Kitty My Fav Human 🫶", subtitle: "For your favourite human in the whole world.",
    letterTitle: "For you",
    letterBody: "You are my favourite human, today and every day.",
    text1: "My Fav Human 🫶",
    text2: "Hi Cutie :)",
    text3: "I made a little something just for you. Ready to see why you’re so special?",
    text4: "Let’s Go!",
    text5: "Stretch the bow to pop!",
    text6: "Drag me down!",
    text7: "Read my letter 💌",
    text8: "Special message for special you!",
    text9: "Tap to flip...",
    text10: "Hey Cutiepie",
    text11: "There are so many little things that make you special.",
    text12: "Your kindness, your energy, your little habits, and the way you make me feel comfortable around you...",
    text13: "it all means more than you think.",
    text14: "So whenever you doubt yourself,",
    text15: "just remember that someone out there truly appreciates you exactly the way you are.",
    text16: "Always Yours!",
    text17: "Continue",
    text18: "You’re so special!",
    text19: "Never forget it.",
    text20: "Read Again",
    finalTitle: "Forever", finalBody: "With love.",
    fromName: "Someone who adores you"
  },
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="my-fav-human.html" title="Kitty My Fav Human 🫶" ' +
      'style="width:100%;height:100%;border:0;display:block"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: (ctx && ctx.photos) || {} }, "*");
    });
  }
});
