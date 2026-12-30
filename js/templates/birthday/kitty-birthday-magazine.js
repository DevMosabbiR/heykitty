/* Kitty Birthday Magazine 🎆 */
registerTemplate({
  id: "kitty-birthday-magazine",
  name: "Kitty Birthday Magazine 🎆",
  category: "birthday",
  emoji: "📰",
  gradient: ["#1b2340", "#d9a441"],
  accent: "#d9a441",
  badges: ["new"],
  photoCount: 29,
  texts: 15,
  music: false, lock: false, countdown: false,
  experience: "birthdaymagazine",
  tagline: "Happy Birthday, Love Edition Magazine, a Bangla rooftop New Year story.",
  defaults: {
  "title": "Kitty Birthday Magazine 🎆",
  "subtitle": "Happy Birthday, Love Edition Magazine",
  "letterTitle": "For you",
  "letterBody": "Happy New Year 2027!",
  "text1": "Happy Birthday — Love Edition Magazine",
  "text2": "বাং",
  "text3": "EN",
  "text4": "Spread",
  "text5": "Edit Name",
  "text6": "1 / 14",
  "text7": "Customize Name & Details",
  "text8": "×",
  "text9": "Recipient Name (updates Receipt & Cardholder)",
  "text10": "Receipt Date & Time",
  "text11": "Special Short Date (Item #8)",
  "text12": "Back Cover Subtitle",
  "text13": "Reset",
  "text14": "Save Changes",
  "text15": "Saved!"
},
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="birthday-magazine.html?v=20261230b6" style="width:100%;height:100%;border:0;display:block" title="Kitty Birthday Magazine"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: ctx.photos }, "*");
    });
  }
});
