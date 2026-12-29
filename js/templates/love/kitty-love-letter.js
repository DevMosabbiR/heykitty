/* ============================================================
   js/templates/love/kitty-love-letter.js
   Template: Kitty Love Letter 💌
   Category: Valentine (valentine)  |  Feature: countdown + music + ৬টা ছবি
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

/* ---------- ২. Valentine template (countdown) ---------- */
registerTemplate({
  id: "kitty-love-letter",
  name: "Kitty Love Letter 💌",
  category: "valentine",
  emoji: "😻",
  gradient: ["#fff7f9", "#f7c8d3"],
  accent: "#be185d",
  pattern: "hearts",
  badges: ["new", "trending", "recommended"],
  photoCount: 6,
  music: true,
  lock: false,
  countdown: true,
  tagline: "Sealed with a paw print — a love letter that counts down to your day.",
  defaults: {
    title: "For you, my love 💌",
    subtitle: "I could have sent a text. But you deserve a whole tiny website, with our photos, our song, and everything I never say out loud.",
    buttonText: "Open my heart 💖",
    letterTitle: "Everything I never say out loud",
    letterBody: "My love,\n\nYou are my favourite notification, my calmest place, and the best part of every ordinary day. Thank you for choosing me, again and again.\n\nThis little page is just a reminder: I would find you in every lifetime.",
    momentText: "Tap the hearts — each one is a reason I love you 💕",
    finalTitle: "Forever sounds good with you 💍",
    finalBody: "No matter how many days the counter counts, my answer stays the same: you, always you.",
    fromName: "Yours, completely"
  }
});
