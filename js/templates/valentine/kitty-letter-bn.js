/* Kitty Bangla Letter 💌 */
registerTemplate({
  id: "kitty-letter-bn", name: "Kitty Bangla Letter 💌", category: "valentine", emoji: "💌",
  gradient: ["#1b2340", "#d9a441"], accent: "#d9a441", badges: ["new"],
  photoCount: 1, texts: 35,
  music: false, lock: false, countdown: false, experience: "kitty-letter-bn",
  tagline: "একটি চিঠি, a Bangla love letter",
  defaults: {
  "title": "Kitty Bangla Letter 💌",
  "subtitle": "একটি চিঠি, a Bangla love letter",
  "letterTitle": "For you",
  "letterBody": "Made with love",
  "text1": "একটি চিঠি — তোমার জন্য",
  "text2": "মেয়ের হাত",
  "text3": "ছেলের হাত",
  "text4": "নাম বদলাও",
  "text5": "বাং",
  "text6": "EN",
  "text7": "একটি চিঠি",
  "text8": "আরিফ, তোমার জন্য",
  "text9": "আবার দেখো",
  "text10": "ডায়েরিটা খুলতে ফিতায় ছুঁয়ে দাও",
  "text11": "পুরো চিঠি একবারে দেখো",
  "text12": "পাতা উল্টাতে সোয়াইপ করো",
  "text13": "‹",
  "text14": "১ / ৩",
  "text15": "›",
  "text16": "উত্তর দিতে নিচে নামো",
  "text17": "একটা উত্তর দিও",
  "text18": "তোমার উত্তরের অপেক্ষায় রইলাম — মিতু",
  "text19": "তোমার কথা",
  "text20": "তোমার নাম",
  "text21": "উত্তর পাঠাও",
  "text22": "\n          এটা নমুনা চিঠি — আসল চিঠিতে উত্তর সরাসরি যিনি লিখেছেন তার কাছে যাবে।\n        ",
  "text23": "উত্তর পৌঁছে গেছে",
  "text24": "মিতু তোমার কথাগুলো পড়বে।",
  "text25": "আরেকটা লেখো",
  "text26": "মিতু",
  "text27": "Created by",
  "text28": "♥",
  "text29": "নিমন্ত্রণ",
  "text30": "নাম পরিবর্তন করো",
  "text31": "চিঠিতে থাকা নামগুলো নিজের মতো বদলে নাও। বাকি ডিজাইন ও অ্যানিমেশন একই থাকবে।",
  "text32": "প্রাপকের নাম (যাকে চিঠি দিচ্ছো)",
  "text33": "প্রেরকের নাম (যে চিঠি লিখছে)",
  "text34": "বাতিল",
  "text35": "সংরক্ষণ করো"
},
  customRender: function (el, v, ctx) {
    el.innerHTML = '<iframe src="letter-bn.html?v=20261230m4" style="width:100%;height:100%;border:0;display:block" title="Kitty Bangla Letter 💌"></iframe>';
    var f = el.querySelector("iframe");
    f.addEventListener("load", function () {
      f.contentWindow.postMessage({ kitty: true, values: v, photos: ctx.photos }, "*");
    });
  }
});
