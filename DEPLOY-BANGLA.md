# KittyLove Live করা — Domain + Hosting Guide (বাংলায়)

এই guide-এ একটা একটা করে সব আছে: domain কেনা, hosting,
deploy, নিজের domain যোগ করা, আর deploy-এর পরের জরুরি কাজ।

> **সবচেয়ে জরুরি কথা আগে:** KittyLove একটা static website
> (HTML/CSS/JS) + Supabase backend। তাই আলাদা করে hosting
> কেনার দরকার নেই — **Vercel বা Netlify-র free plan-এই**
> পুরোপুরি চলবে, SSL (https) সহ। শুধু domain-টা কিনলেই হবে।
> তবু shared hosting কিনতে চাইলে সেটার নিয়মও নিচে আছে (ধাপ ৩খ)।

---

## ধাপ ১: Domain কেনা

### কোথা থেকে কিনবে
বিশ্বস্ত registrar থেকে কেনো। ভালো option:
- **Cloudflare Registrar** — দাম সবচেয়ে কম (cost price), কিন্তু
  domain Cloudflare-এই রাখতে হয়
- **Porkbun** — দাম কম, সহজ dashboard
- **Namecheap** — জনপ্রিয়, মাঝে মাঝে offer থাকে

⚠️ খুব সস্তা অচেনা site থেকে কিনো না — পরে renewal-এ অনেক
বেশি টাকা চাইতে পারে, বা domain আটকে রাখতে পারে। কেনার আগে
**renewal price**-টাও দেখে নাও (প্রথম বছর সস্তা, পরের বছর বেশি
হতে পারে)।

### নামের আইডিয়া
Registrar-এর search box-এ একটা একটা করে check করে দেখো কোনটা
available আছে:
- `kittylove.site`
- `getkittylove.com`
- `kittylove.app`
- `kittylove.love`
- `mykittylove.com`
- `kittylove.page`

`.com` সবচেয়ে বিশ্বাসযোগ্য, তবে `.site` / `.love` / `.page`-ও
এই ধরনের site-এর জন্য সুন্দর মানায়। যেটাই নাও, ছোট আর সহজে
বানান করা যায় এমন নাম নাও — user-কে link পাঠাতে হবে তো!

### কেনার পর
Domain কেনা হয়ে গেলে **DNS-এ এখনই হাত দিয়ো না**। আগে hosting
ঠিক করো (ধাপ ২), hosting তোমাকে বলবে কোন record বসাতে হবে,
তারপর ধাপ ৪-এ গিয়ে বসাবে।

---

## ধাপ ২: Hosting ঠিক করা (free-তেই হবে)

| Option | খরচ | কার জন্য |
|---|---|---|
| **Vercel** (সাজেশন) | Free | সবচেয়ে সহজ, domain যোগ করা সহজ |
| **Netlify** | Free | Vercel-এর মতোই সহজ বিকল্প |
| Shared hosting (cPanel) | মাসে টাকা | শুধু যদি আগেই কিনে থাকো |

আমার সাজেশন: **Vercel free** দিয়ে শুরু করো। পরে user অনেক
বেড়ে গেলে তখন ভাবা যাবে।

---

## ধাপ ৩ক: Vercel-এ deploy করা

1. [vercel.com](https://vercel.com)-এ free account খোলো
   (Google/GitHub দিয়ে login করা যায়)।
2. Dashboard-এ **Add New → Project** চাপো।
3. দুটো উপায় আছে:
   - **সহজ উপায়:** `kittylove-website` folder-টা (বা zip
     extract করা folder) drag & drop করে দাও।
   - **GitHub উপায় (ভালো অভ্যাস):** code GitHub repo-তে তুলে
     repo-টা import করো। তাহলে পরে code বদলে push করলেই
     site নিজে নিজে update হয়ে যাবে।
4. Settings-এ:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (folder-এর ভেতরে `index.html`
     থাকলেই হবে)
   - Build command / Output directory: **খালি রাখো**
     (কোনো build লাগে না)
5. **Deploy** চাপো। ১ মিনিটের মধ্যে একটা link পাবে, যেমন
   `kittylove-website.vercel.app` — খুলে দেখো site চলছে কিনা।

> Project-এর ভেতরে `vercel.json` ফাইলটা আগেই দেওয়া আছে —
> cache-এর নিয়ম ওখানেই ঠিক করা, তোমাকে কিছু করতে হবে না।

## ধাপ ৩খ: Shared hosting (cPanel) কিনলে

1. Hosting-এর cPanel-এ login করো → **File Manager** খোলো।
2. `public_html` folder-এর ভেতরে যাও।
3. `kittylove-website.zip` upload করো, তারপর **Extract** করো।
4. খেয়াল রাখো: `index.html` যেন সরাসরি `public_html`-এর ভেতরে
   থাকে (আরেকটা folder-এর ভেতরে ঢুকে গেলে site খুলবে না —
   দরকার হলে ফাইলগুলো এক ধাপ উপরে নিয়ে আসো)।
5. Domain-টা hosting-এর সাথে connect করা থাকলে site live।
   SSL-এর জন্য cPanel-এর **SSL/TLS → Let's Encrypt** থেকে
   free certificate চালু করে নাও।

---

## ধাপ ৪: নিজের domain যোগ করা (Vercel)

1. Vercel project-এ যাও → **Settings → Domains**।
2. তোমার domain লেখো (যেমন `kittylove.site`) → **Add** চাপো।
3. Vercel তোমাকে DNS record দেখাবে — সাধারণত:
   - মূল domain-এর জন্য একটা **A record**, অথবা
   - `www`-এর জন্য একটা **CNAME record**
   ঠিক যেটা Vercel দেখাবে, হুবহু সেটাই বসাবে।
4. Registrar-এর dashboard-এ (যেখান থেকে domain কিনেছ)
   **DNS settings**-এ গিয়ে ওই record গুলো যোগ করো।
5. অপেক্ষা করো — DNS ছড়াতে ১০ মিনিট থেকে কয়েক ঘণ্টা লাগতে
   পারে। Vercel-এর Domains page-এ সবুজ tick এলে বুঝবে হয়ে গেছে।
6. **SSL (https) নিজে নিজেই চালু হবে** — আলাদা কিছু করতে হবে না।

Netlify হলে একই কাজ: **Site settings → Domain management →
Add custom domain**, তারপর Netlify যেই DNS record দেখাবে সেটা
registrar-এ বসাও। (`netlify.toml` ফাইলটা project-এ দেওয়াই আছে।)

---

## ধাপ ৫: ⚠️ Deploy-এর পর অবশ্যই করবে (Supabase)

এটা না করলে **email confirm link ভুল জায়গায় (localhost) যাবে** —
user sign up করে আটকে যাবে।

1. [supabase.com](https://supabase.com) dashboard → তোমার
   `kittylove` project খোলো।
2. বাম পাশে **Authentication → URL Configuration**-এ যাও।
3. **Site URL**-এ বসাও: `https://তোমার-domain`
   (যেমন `https://kittylove.site`)
4. **Redirect URLs**-এ যোগ করো: `https://তোমার-domain/**`
5. Save করো।

ব্যস — এখন থেকে confirmation email-এর link সরাসরি তোমার
website-এই ফিরে আসবে।

---

## ধাপ ৬: Live check list (সব test করো)

নিজের phone + computer দুটোতেই দেখো:

- [ ] Homepage খোলে, সব card ঠিকঠাক, লেখা বাইরে বের হয়নি
- [ ] নতুন account দিয়ে **sign up** → email confirm link কাজ করে
- [ ] **Login** হয়, account page দেখা যায়
- [ ] **Pricing** page-এ plan আর তোমার **bKash number** ঠিক আছে
- [ ] Test payment: Transaction ID জমা দিলে pending হয়
- [ ] **Admin panel**-এ approve করলে account unlock হয়
- [ ] Template দিয়ে page বানিয়ে **Copy link** করে link-টা
      **অন্য phone-এ** খুললে page-টা দেখা যায়
- [ ] Share button গুলো: WhatsApp, Facebook, Instagram, X,
      YouTube, QR code — সব কাজ করে
- [ ] Footer-এর social icon গুলো তোমার profile-এ যায়
- [ ] WhatsApp icon-এ চাপলে তোমার number-এ chat খোলে

সব tick হলে বুঝবে site সবার জন্য তৈরি 🎉

---

## ধাপ ৭: পরে code বদলালে আবার deploy

- **GitHub দিয়ে deploy করে থাকলে:** code বদলে push করলেই
  Vercel/Netlify নিজে নিজে নতুন version live করে দেবে।
- **Drag & drop করে থাকলে:** বদলানো folder-টা আবার Vercel-এ
  drag & drop করো (বা project-এর **Deployments → Redeploy**)।
- **cPanel হলে:** বদলানো ফাইলগুলো File Manager দিয়ে আবার
  upload করে overwrite করো।

মনে রেখো: CSS/JS ফাইলে ১ দিনের cache দেওয়া আছে, তাই বদলানোর
পর কারো browser-এ পুরনো version দেখালে hard refresh
(Ctrl+Shift+R) করলেই নতুনটা আসবে।
