/* ============================================================
   js/templates/tour/kitty-tour-trip.js
   Template: Kitty Tour Trip 🧳
   Category: Tour (tour)  |  Feature: countdown + music + ১০টা ছবি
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

/* ---------- ৫. Tour template (countdown) ---------- */
registerTemplate({
  id: "kitty-tour-trip",
  name: "Kitty Tour Trip 🧳",
  category: "tour",
  emoji: "🧳",
  gradient: ["#eff6ff", "#bae6fd"],
  accent: "#0284c7",
  pattern: "dots",
  badges: ["new", "trending"],
  photoCount: 10,
  music: true,
  lock: false,
  countdown: true,
  tagline: "Plan the trip, invite your people, and count down to departure together.",
  defaults: {
    title: "Cox's Bazar Tour — Let's Go! 🌊",
    subtitle: "Sea, sunsets and zero stress. Pack your bag — our tour is officially happening!",
    buttonText: "See the tour plan 🗺️",
    letterTitle: "Tour plan & details",
    letterBody: "Hello travellers!\n\n📅 Date: 15 January 2027, 6:00 AM\n🚌 Starting point: Your meeting place\n📍 Places: Sea beach, Himchari, Inani Beach\n💰 Budget per person: ৳3,500 (bus + hotel + food)\n\nConfirm your seat soon — only a few spots left!",
    momentText: "Tap the stars for good travel luck ✨",
    finalTitle: "Adventure is calling! 🎒",
    finalBody: "Charge your phone, pack light, and bring your best mood. This tour is going to be unforgettable.",
    fromName: "Your tour buddy"
  }
});
