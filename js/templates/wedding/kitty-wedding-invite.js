/* ============================================================
   js/templates/wedding/kitty-wedding-invite.js
   Template: Kitty Wedding Invite 💍
   Category: Wedding (wedding)  |  Feature: countdown + music + ৮টা ছবি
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

/* ---------- ৩. Wedding template (countdown) ---------- */
registerTemplate({
  id: "kitty-wedding-invite",
  name: "Kitty Wedding Invite 💍",
  category: "wedding",
  emoji: "💍",
  gradient: ["#fffaf3", "#f6d9e0"],
  accent: "#b08d57",
  pattern: "flowers",
  badges: ["new", "recommended"],
  photoCount: 8,
  music: true,
  lock: false,
  countdown: true,
  tagline: "A cute wedding invitation with your photos and the big-day countdown.",
  defaults: {
    title: "Ayesha & Rakib are getting married! 💍",
    subtitle: "Two hearts, one beautiful beginning. We would be honoured to celebrate our wedding day with you.",
    buttonText: "Open the invitation 💌",
    letterTitle: "You are warmly invited",
    letterBody: "Assalamu alaikum,\n\nWith the blessings of our families, we invite you to our wedding.\n\n📅 Date: Friday, 20 February 2027\n🕖 Time: 7:00 PM\n📍 Venue: Your venue name, Dhaka\n\nYour presence will make our day complete. Please keep us in your prayers.",
    momentText: "Tap the hearts to shower the couple with love 💕",
    finalTitle: "See you on our big day! 🎉",
    finalBody: "Please confirm your presence and keep the date free. We cannot wait to celebrate with you, In Sha Allah.",
    fromName: "Ayesha & Rakib"
  }
});
