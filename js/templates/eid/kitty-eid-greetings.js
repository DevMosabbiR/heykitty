/* ============================================================
   js/templates/eid/kitty-eid-greetings.js
   Template: Kitty Eid Greetings 🌙
   Category: Eid (eid)  |  Feature: music + ৬টা ছবি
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

/* ---------- ৬. Eid template ---------- */
registerTemplate({
  id: "kitty-eid-greetings",
  name: "Kitty Eid Greetings 🌙",
  category: "eid",
  emoji: "🌙",
  gradient: ["#fefce8", "#bbf7d0"],
  accent: "#15803d",
  pattern: "stars",
  badges: ["new", "trending", "recommended"],
  photoCount: 6,
  music: true,
  lock: false,
  countdown: false,
  tagline: "Moonlight Eid wishes with photos, a letter and a little salami fun.",
  defaults: {
    title: "Eid Mubarak! 🌙",
    subtitle: "The moon is out, the sweets are ready, and someone is thinking of you this Eid.",
    buttonText: "Open your Eid surprise 🎁",
    letterTitle: "Eid wishes for you",
    letterBody: "Assalamu alaikum,\n\nEid Mubarak to you and your family! May Allah fill your home with happiness, your heart with peace, and your plate with lots of semai.\n\nForgive my mistakes, keep me in your prayers, and do not forget my salami!",
    momentText: "Tap the stars to collect your Eid salami ✨",
    finalTitle: "Eid Mubarak once more! 🎉",
    finalBody: "Wishing you a joyful Eid full of family, food and laughter. Taqabbalallahu minna wa minkum.",
    fromName: "With Eid love"
  }
});
