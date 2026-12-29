/* ============================================================
   js/templates/registry.js — Template registry (তালিকা রাখার জায়গা)
   ============================================================

   এখানে হাত দেওয়ার দরকার নেই। প্রতিটা template ফাইল
   (js/templates/<category>/ ফোল্ডারের ফাইল আর custom-templates.js) load হওয়ার
   সময় registerTemplate({...}) ডাকে, আর template-টা এই
   তালিকায় যোগ হয়ে যায়। তারপর gallery, search, category,
   detail, preview, editor — সব জায়গায় নিজে নিজে দেখা যায়।

   ★ একটা template-এর পুরো schema:
   ------------------------------------------------------------
   registerTemplate({
     id: "my-template",        // unique, ছোট হাতের, space-এর বদলে -
     name: "My Template 🎉",   // সাইটে দেখানো নাম
     category: "birthday",     // js/config/categories.js-এর CATEGORIES থেকে একটা id
     emoji: "🎉",              // card + page-এ দেখানো বড় emoji
     gradient: ["#ffd6e8", "#c3b2ff"],  // background-এর ২টা রঙ
     accent: "#e75480",        // button / highlight রঙ
     pattern: "hearts",        // hearts | stars | dots | flowers | confetti
     badges: ["new"],          // "new" | "trending" | "recommended"
     photoCount: 8,            // কয়টা ছবির slot (৪–১২ ভালো)
     music: true,              // true হলে গানের section আসবে
     lock: true,               // true হলে passcode lock আসবে
     countdown: true,          // true হলে countdown date আসবে
     tagline: "এক লাইনের বর্ণনা",
     defaults: {               // sample লেখা (user বদলাতে পারবে)
       title: "...", subtitle: "...", buttonText: "...",
       letterTitle: "...", letterBody: "...",
       momentText: "...",
       finalTitle: "...", finalBody: "...", fromName: "..."
     }
   });
   ============================================================ */

/* ------------------------------------------------------------
   Template registry — এখানে হাত দেওয়ার দরকার নেই।
   js/templates/ ফোল্ডারের ফাইলগুলো থেকে
   registerTemplate({...}) ডাকলেই template সাইটে যোগ হয়।
   ------------------------------------------------------------ */
window.TEMPLATES = [];
window.registerTemplate = function (tpl) {
  if (!tpl || !tpl.id || !tpl.name || !tpl.category) {
    console.warn("Template বাদ গেল — id, name, category অবশ্যই লাগবে:", tpl);
    return;
  }
  if (window.TEMPLATES.some(function (t) { return t.id === tpl.id; })) {
    console.warn("একই id-র template আগেই আছে, বাদ গেল:", tpl.id);
    return;
  }
  tpl.badges = tpl.badges || [];
  tpl.photoCount = tpl.photoCount || 6;
  tpl.gradient = tpl.gradient || ["#ffd6e8", "#c3b2ff"];
  tpl.accent = tpl.accent || "#e75480";
  tpl.emoji = tpl.emoji || "💌";
  tpl.music = !!tpl.music;
  tpl.lock = !!tpl.lock;
  tpl.countdown = !!tpl.countdown;
  window.TEMPLATES.push(tpl);
};

window.getCategory = function (id) {
  return window.CATEGORIES.find(function (c) { return c.id === id; }) ||
    { id: id, name: id, emoji: "✨", description: "" };
};
window.getTemplate = function (id) {
  return window.TEMPLATES.find(function (t) { return t.id === id; });
};
window.templatesInCategory = function (id) {
  return window.TEMPLATES.filter(function (t) { return t.category === id; });
};
