/* ============================================================
   js/templates/islamic-mahfil/kitty-islamic-mahfil.js
   Template: Islamic Mahfil Invite 🕌
   Category: Islamic Mahfil (islamic-mahfil)  |  Feature: countdown, music নেই, ৪টা ছবি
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

/* ---------- ৪. Islamic Mahfil template (countdown) ---------- */
registerTemplate({
  id: "kitty-islamic-mahfil",
  name: "Islamic Mahfil Invite 🕌",
  category: "islamic-mahfil",
  emoji: "🕌",
  gradient: ["#ecfdf5", "#a7f3d0"],
  accent: "#047857",
  pattern: "stars",
  badges: ["new", "recommended"],
  photoCount: 4,
  music: false,
  lock: false,
  countdown: true,
  tagline: "A respectful mahfil invitation with speaker, venue and countdown details.",
  defaults: {
    title: "Islamic Mahfil — You Are Invited 🕌",
    subtitle: "Assalamu alaikum. Join us for an evening of Quran, Hadith and heartfelt dua.",
    buttonText: "See the details 🌙",
    letterTitle: "Mahfil details",
    letterBody: "Assalamu alaikum wa rahmatullah,\n\nYou are cordially invited to our Islamic Mahfil.\n\n🎙️ Main speaker: Mufti Sahib (write the name here)\n📅 Date: Friday, after Maghrib\n📍 Venue: Your mosque / madrasa name and address\n\nPlease come with your family and friends, and share this invitation so others can benefit too.",
    momentText: "Tap the stars and make dua for everyone attending 🤲",
    finalTitle: "Jazakumullahu khairan 🤲",
    finalBody: "May Allah accept our gathering and bless everyone who attends, helps and shares this invitation. Ameen.",
    fromName: "The Mahfil Committee"
  }
});
