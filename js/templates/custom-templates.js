/* ============================================================
   ★★★ নতুন TEMPLATE CODE এখানে PASTE করো ★★★
   ============================================================

   এই ফাইলটাই তোমার নিজের template যোগ করার জায়গা।
   KittyLove-এ এখন built-in ৭টা template আছে, category
   অনুযায়ী ফোল্ডারে: js/templates/birthday/, love/, wedding/,
   eid/, islamic-mahfil/, tour/ — প্রতিটা আলাদা ফাইলে।

   ★ আরেকটা সহজ উপায়: ওই ফোল্ডারগুলো থেকে যেকোনো একটা
     template ফাইল copy করে নিজের category-র ফোল্ডারে রাখো,
     ভেতরে id/name/category বদলাও, তারপর index.html-এ
     template ফাইলের তালিকায় এক লাইন <script> যোগ করো
     (জায়গা mark করা আছে)।

   নিয়ম (খুব সহজ):
   ------------------------------------------------------------
   ১. নিচের উদাহরণ block-টা copy করো।
   ২. এই ফাইলের একদম নিচে, "এখানে paste করো" লেখা
      জায়গার নিচে বসাও।
   ৩. id, name, category, emoji, রঙ, লেখা — নিজের মতো বদলাও।
      - id: unique হতে হবে, ছোট হাতের, space-এর বদলে -
        (যেমন: "eid-moon", "sorry-kitty-2")
      - category: js/config/categories.js-এর CATEGORIES থেকে একটা id
        (birthday / valentine / apology / friendship /
         anniversary / wedding / islamic-mahfil / tour / eid /
         other — অথবা নিজের বানানো নতুন category)
   ৪. Save করো। ব্যস! Template নিজে নিজে live হয়ে যাবে:
      ✔ Homepage gallery + search + filter chip-এ আসবে
      ✔ Category page-এ আসবে, count বেড়ে যাবে
      ✔ Detail page, live Preview, Editor তৈরি হয়ে যাবে
      ✔ Editor-এর form field schema দেখে নিজে নিজে বানাবে
      ✔ Payment gating-ও নিজে নিজে কাজ করবে

   পুরো schema-র ব্যাখ্যা: js/templates/registry.js-এর উপরে।
   নতুন category যোগ করা: js/config/categories.js ফাইলে।
   ============================================================ */

/* ---------- উদাহরণ (copy করে নিচে বসাও, তারপর বদলাও) ----------
registerTemplate({
  id: "my-new-template",
  name: "My New Template 🎉",
  category: "birthday",
  emoji: "🎉",
  gradient: ["#ffe4ec", "#e0e7ff"],
  accent: "#e75480",
  pattern: "confetti",          // hearts | stars | dots | flowers | confetti
  badges: ["new"],              // "new" | "trending" | "recommended"
  photoCount: 6,                // ছবির slot কয়টা
  music: true,                  // গানের section চাইলে true
  lock: false,                  // passcode lock চাইলে true
  countdown: false,             // countdown date চাইলে true
  tagline: "এক লাইনের বর্ণনা — card-এ দেখাবে।",
  defaults: {
    title: "তোমার headline এখানে",
    subtitle: "দুই লাইনের মিষ্টি বর্ণনা…",
    buttonText: "Tap to open 🎁",
    letterTitle: "চিঠির শিরোনাম",
    letterBody: "চিঠির পুরো লেখা এখানে…",
    momentText: "Interactive অংশের লেখা (cake/balloon/heart)",
    finalTitle: "শেষ screen-এর শিরোনাম",
    finalBody: "শেষ screen-এর লেখা…",
    fromName: "তোমার নাম"
  }
});
------------------------------------------------------------------- */

/* ============================================================
   ★★★ তোমার template গুলো এখানে paste করো ★★★
   (উপরের উদাহরণ copy করে, বদলে, একটার পর একটা বসাও)
   ============================================================ */

