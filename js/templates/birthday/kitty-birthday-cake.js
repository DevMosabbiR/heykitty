/* ============================================================
   js/templates/birthday/kitty-birthday-cake.js
   Template: Kitty Birthday Cake 🎂
   Category: Birthday (birthday)  |  Feature: passcode lock + music + ৮টা ছবি
   ------------------------------------------------------------
   ★ এই ফাইলে শুধু এই একটা template-এর তথ্য আছে।
     - নাম/লেখা বদলাতে: name, tagline, defaults-এর লেখা বদলাও
     - রঙ বদলাতে: gradient (background) আর accent (button)
     - ছবির slot: photoCount  |  গান: music  |  lock: lock
     - countdown: countdown true/false
   ★ id বদলিয়ো না — পুরনো share link ভেঙে যাবে।
   ★ নতুন template বানাতে এই ফাইলটা copy করে নতুন নাম দাও,
     id/name/category বদলাও, তারপর index.html-এ template
     ফাইলের তালিকায় এক লাইন <script> যোগ করো।
   ============================================================ */

/* ---------- ১. Birthday template (passcode lock) ---------- */
registerTemplate({
  id: "kitty-birthday-cake",
  name: "Kitty Birthday Cake 🎂",
  category: "birthday",
  emoji: "🐱",
  gradient: ["#ffe4ec", "#ffd1dc"],
  accent: "#e75480",
  pattern: "confetti",
  badges: ["new", "trending", "recommended"],
  photoCount: 8,
  music: true,
  lock: true,
  countdown: false,
  tagline: "A kitty, a cake, and a letter full of sugar — locked with a secret code.",
  defaults: {
    title: "Happy Birthday, Cutie! 🎂",
    subtitle: "Today the whole world gets to celebrate my favourite person. I tucked a few sweet surprises in here, just for you…",
    buttonText: "Ready to unwrap your surprise? 🎁",
    letterTitle: "A letter, before the cake 💌",
    letterBody: "Dear birthday star,\n\nAnother year of you being the warmest, funniest, most wonderful human I know. I hope this year gives you back even a little of the happiness you hand out every single day.\n\nNow make a wish — a big one. You deserve it.",
    momentText: "Blow out the candles, birthday kitty! 🕯️ Tap each flame.",
    finalTitle: "Once more, with feeling 🎉",
    finalBody: "Happy birthday! Eat cake, take a hundred photos, and remember: someone out here is very, very glad you were born.",
    fromName: "Your favourite human"
  }
});
