/* ============================================================
   js/templates/love/kitty-love-promise.js
   Template: Kitty Love Promise 💖
   Category: Valentine (valentine)  |  Feature: passcode lock + countdown + music + ৮টা ছবি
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

/* ---------- Love template (passcode lock + countdown) ---------- */
registerTemplate({
  id: "kitty-love-promise",
  name: "Kitty Love Promise 💖",
  category: "valentine",
  emoji: "😻",
  gradient: ["#fff5f7", "#f9c5d5"],
  accent: "#c2185b",
  pattern: "hearts",
  badges: ["new", "trending", "recommended"],
  photoCount: 8,
  music: true,
  lock: true,
  countdown: true,
  tagline: "A secret-code love page with your photos, your song and a promise that never expires.",
  defaults: {
    title: "I have a promise for you 💖",
    subtitle: "This little page is locked with our secret code, filled with our photos, and made only for the person who owns my heart.",
    buttonText: "Unlock my promise 🔐",
    letterTitle: "My promise to you",
    letterBody: "My love,\n\nI promise to choose you on the easy days and hold you tighter on the hard ones. I promise to listen, to laugh with you, to protect your smile, and to build a beautiful life with you, step by step.\n\nYou are not just my favourite person — you are my home.",
    momentText: "Tap every heart — each one is a promise I will keep 💕",
    finalTitle: "Forever begins with you 💍",
    finalBody: "No distance, no bad day, no storm can change this: my heart is yours, today, tomorrow, and always.",
    fromName: "Your forever person"
  }
});
