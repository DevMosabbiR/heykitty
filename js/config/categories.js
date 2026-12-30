/* ============================================================
   js/config/categories.js — ★ সব CATEGORY এক জায়গায় ★
   ============================================================
   এই ফাইলে শুধু category তালিকা আছে। প্রতিটা category-র
   template গুলো থাকে js/templates/<category>/ ফোল্ডারে।

   ★★ নতুন CATEGORY যোগ করার নিয়ম (খুব সহজ) ★★
   ------------------------------------------------------------
   ১. নিচের তালিকা থেকে যেকোনো একটা block copy করো।
   ২. তালিকার ভেতরে যেখানে চাও বসাও (আগেরটার পরে কমা , দিয়ো)।
   ৩. শুধু ৪টা জিনিস বদলাও:
        id          → ছোট হাতের ইংরেজি, space ছাড়া, unique।
                      যেমন: "new-year", "thank-you"
        name        → সাইটে দেখানো নাম। যেমন: "New Year"
        emoji       → category-র emoji। যেমন: "🎆"
        description → এক লাইনের বর্ণনা।
   ৪. Save করলেই category নিজে নিজে দেখা যাবে: homepage-এ,
      gallery filter chip-এ (count সহ), footer-এ, আর নিজের
      আলাদা category page-ও তৈরি হয়ে যাবে।
   ৫. ওই category-তে template যোগ করতে js/templates/ ফোল্ডারে
      category-র নামে ফোল্ডার বানিয়ে template ফাইল রাখো
      (বা custom-templates.js-এ paste করো), template-এর
      category-তে নতুন id-টা বসাও।

   ⚠ সাবধান: পুরনো category-র id বদলিয়ো না — template গুলো
     id দিয়েই category চেনে, বদলালে হারিয়ে যাবে।
   ============================================================ */

window.CATEGORIES = [
  { id: "birthday",    name: "Birthday",    emoji: "🎂",
    description: "Birthday surprises full of cake, candles and confetti." },
  { id: "valentine",   name: "Valentine",   emoji: "💘",
    description: "Love letters, proposals and sweet confessions." },
  { id: "wedding",     name: "Wedding",     emoji: "💍",
    description: "Wedding invitations, save-the-date and couple stories." },
  { id: "anniversary", name: "Anniversary", emoji: "🌹",
    description: "Celebrate your story, year after year." },
  { id: "apology",     name: "Apology",     emoji: "🥺",
    description: "Say sorry in a way that actually melts them." },
  { id: "friendship",  name: "Friendship",  emoji: "👯",
    description: "For your day-one bestie and favourite humans." },
  { id: "eid",         name: "Eid",         emoji: "🌙",
    description: "Eid greetings with moonlight, sweets and salami." },
  { id: "islamic-mahfil", name: "Islamic Mahfil", emoji: "🕌",
    description: "Mahfil, waz and Islamic gathering invitations." },
  { id: "tour",        name: "Tour",        emoji: "🧳",
    description: "Tour plans, trip invitations and travel memories." },
  { id: "new-year",    name: "New Year",    emoji: "🎆",
    description: "New Year wishes with fireworks and sparkle." },
  { id: "other",       name: "Other",       emoji: "✨",
    description: "Just because. No occasion needed." }

  /* ← নতুন category এখানে যোগ করো (উপরের নিয়ম দেখো)।
     উদাহরণ:
  ,{ id: "new-year", name: "New Year", emoji: "🎆",
     description: "New year wishes with sparkle." }
  */
];
