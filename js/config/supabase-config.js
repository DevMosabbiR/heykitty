/* ============================================================
   supabase-config.js — Supabase backend-এর key বসানোর জায়গা
   ============================================================

   ★★ Supabase চালু করতে শুধু নিচের ২টা জিনিস বসাও ★★
   ------------------------------------------------------------
   ১. supabase.com-এ free account খুলে new project বানাও।
   ২. Project-এর Settings → API-তে যাও।
   ৩. সেখান থেকে "Project URL" কপি করে নিচের url-এ বসাও।
   ৪. "anon public" key কপি করে নিচের anonKey-তে বসাও।
   ৫. Save করলেই আসল backend চালু হবে।

   ⚠⚠ সাবধান: "service_role" key কখনোই এখানে বসাবে না!
      ওটা গোপন key — website-এ বসালে যে কেউ পুরো database
      দখল করে নিতে পারবে। শুধু "anon public" key বসাবে,
      ওটা website-এ রাখার জন্যই বানানো (RLS দিয়ে সুরক্ষিত)।

   পুরো step-by-step guide: SETUP-BANGLA.md
   ============================================================ */

window.SUPABASE_CONFIG = {
  url: "https://ycorjbfckivyuqucyegr.supabase.co",   // ← Dev-এর KittyLove project URL (2026-12-28 বসানো)
  anonKey: "sb_publishable_jwiHQYTCgnAy4IaTGnQy3Q_5RkX1XEm"  // ← publishable key (public, website-এ রাখা নিরাপদ)
};
