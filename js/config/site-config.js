/* ============================================================
   js/config/site-config.js — সাইটের SETTINGS (শুধু এগুলোই)
   ============================================================
   এই ফাইলে আছে: সাইটের নাম, logo emoji, bKash number,
   WhatsApp number, professional email, social link,
   payment on/off।
   ★ নাম/number/link বদলাতে শুধু এখানে বদলাও —
     পুরো সাইটে নিজে নিজে বদলে যাবে।
   ★ Category তালিকা এখানে নেই → js/config/categories.js
   ★ সাইটের লেখা (hero, FAQ…) এখানে নেই → js/config/site-text.js
   ============================================================ */

window.SITE_CONFIG = {
  name: "KittyLove",                 // ← সাইটের নাম এখানে বদলাও
  shortName: "KittyLove",
  tagline: "Tiny surprise websites for someone you love",
  logoEmoji: "🐱",
  basePagesMade: 12840,                   // homepage counter-এর শুরুর সংখ্যা
  maxMyPages: 50,                         // account-এ সর্বোচ্চ কয়টা page (0 = unlimited)

  /* ★★★ তোমার bKash number এখানে বসাও ★★★
     User payment page-এ এই number-এ টাকা পাঠিয়ে
     Transaction ID জমা দেবে। আসল number বসানোর আগে
     site live করো না। */
  bkashNumber: "01790973652",             // ← তোমার আসল bKash number
  bkashAccountType: "Personal",           // Personal / Merchant / Agent

  /* ★ Payment gating on/off:
     true  = Customize/Create/Share করতে active subscription লাগবে
             (browse + preview সবার জন্য free)
     false = সবাই free-তে বানাতে পারবে, payment লাগবে না */
  requireSubscription: true,
  contactEmail: "mosabbir.design@gmail.com",      // ← নিজের email বসাও

  /* ★★★ তোমার Social Media link এখানে paste করো ★★★
     --------------------------------------------------
     Facebook, Instagram, X, YouTube — তোমার নিজের profile-এর
     link গুলো নিচে বসাও। এগুলো website-এর একদম শেষে
     (footer-এ) icon হিসেবে দেখাবে।
     যেটা খালি ("") রাখবে, সেই icon দেখাবে না। */
  whatsappNumber: "01797794072",        // ← তোমার WhatsApp number
  socialLinks: {
    whatsapp:  "https://wa.me/8801797794072",
    facebook:  "https://facebook.com/100077245940251",   // ← যেমন: "https://facebook.com/tomar.page"
    instagram: "https://instagram.com/dev.mosabbir",   // ← যেমন: "https://instagram.com/tomar.name"
    x:         "https://x.com/devmosabbir",   // ← যেমন: "https://x.com/tomarname"
    youtube:   "https://youtube.com/@dev.mosabbir",   // ← যেমন: "https://youtube.com/@tomarchannel"
    linkedin:  "https://www.linkedin.com/in/devmosabbir/"
  }
};
