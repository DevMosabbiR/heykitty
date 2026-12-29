# KittyLove — পুরো গাইড (বাংলায়)

এটা তোমার নিজের template website। User account খুলে, bKash-এ plan কিনে,
template বেছে নিজের লেখা + ছবি দিয়ে একটা share link বানাতে পারে।
Backend হলো **Supabase** (free) — setup-এর জন্য আলাদা guide আছে:
> Homepage-এর section order, card proportion, spacing, রঙ আর flow reference-style অনুসরণ করে সাজানো; তবে KittyLove-এর নাম, লেখা, template আর artwork সম্পূর্ণ নিজের — অন্য site-এর text/logo/image/source copy করা হয়নি।

**[SETUP-BANGLA.md](SETUP-BANGLA.md)**

> Supabase key না বসানো পর্যন্ত site **Demo mode**-এ চলবে —
> সব feature এই browser-এর ভেতরেই test করা যাবে।

---

## VS Code-এ চালানো

1. VS Code-এ `kittylove-website` folder-টা খোলো
   (**File → Open Folder**)।
2. **Live Server** extension install করো (folder খুললেই
   VS Code নিজে suggest করবে)।
3. `index.html`-এ right click → **Open with Live Server**।

কোনো npm, build, বা server লাগবে না — plain HTML/CSS/JS।

## File গুলো কী কী

পুরো structure-এর বিস্তারিত ব্যাখ্যা:
**[docs/PROJECT-STRUCTURE-BANGLA.md](docs/PROJECT-STRUCTURE-BANGLA.md)**

```
kittylove-website/
├── index.html                  ← site-এর খোলস
├── README-BANGLA.md            ← এই guide
├── SETUP-BANGLA.md             ← Supabase backend setup guide
├── DEPLOY-BANGLA.md            ← domain + hosting + live করার guide
├── assets/favicon.svg          ← browser tab-এর icon
├── css/                        ← design, ৬টা ফাইলে ভাগ করা
│   ├── base.css                ← রঙ, header/footer, button, containment
│   ├── cards.css               ★ সব card-এর design (template/category/plan/step…)
│   ├── home.css                ← homepage hero/section/gallery
│   ├── template.css            ← template scene, lock, social icon
│   ├── app.css                 ← editor, share, pricing, admin
│   └── responsive.css          ← ছোট screen-এর নিয়ম (সবার শেষে)
├── js/
│   ├── config/                 ← ★ তুমি বেশিরভাগ এখানেই কাজ করবে
│   │   ├── site-config.js      ★ নাম, bKash, WhatsApp, email, social link
│   │   ├── categories.js       ★ category তালিকা
│   │   ├── site-text.js        ★ সাইটের সব লেখা (hero, FAQ, heading…)
│   │   └── supabase-config.js  ★ Supabase URL + publishable key
│   ├── templates/              ← category অনুযায়ী ফোল্ডার, প্রতিটা template আলাদা ফাইলে
│   │   ├── registry.js         ← template তালিকা + schema-র ব্যাখ্যা
│   │   ├── birthday/kitty-birthday-cake.js
│   │   ├── love/kitty-love-letter.js + kitty-love-promise.js
│   │   ├── wedding/kitty-wedding-invite.js
│   │   ├── eid/kitty-eid-greetings.js
│   │   ├── islamic-mahfil/kitty-islamic-mahfil.js
│   │   ├── tour/kitty-tour-trip.js
│   │   └── custom-templates.js ★★ নতুন template এখানে paste করো
│   ├── core/                   ← ভিতরের engine (সাধারণত হাত দিতে হয় না)
│   │   ├── backend.js          ← account, payment, admin, page save (Supabase)
│   │   ├── share.js            ← short share link, toast, QR code
│   │   ├── template-engine.js  ← template-এর tap-through scene
│   │   └── editor.js           ← editor (form + live preview)
│   └── pages/
│       └── app.js              ← সব page + routing (লেখা আসে site-text.js থেকে)
├── supabase/schema.sql         ← database বানানোর SQL
└── docs/PROJECT-STRUCTURE-BANGLA.md
```

★ চিহ্নিত file গুলোতেই তুমি বেশিরভাগ সময় কাজ করবে।

---

## নতুন TEMPLATE যোগ করা (সবচেয়ে জরুরি)

এখন built-in **৭টা template** আছে, category অনুযায়ী
`js/templates/<category>/` folder-এ আলাদা ফাইলে: Kitty Birthday Cake 🎂, Kitty Love
Letter 💌, Kitty Love Promise 💖, Kitty Wedding Invite 💍,
Kitty Eid Greetings 🌙, Islamic Mahfil Invite 🕌,
Kitty Tour Trip 🧳। Design-টা bright, playful, chunky rounded style-এর — গোলগাল card, sticker badge, emoji category tile।
বাকিগুলো তুমি নিজে একটা একটা করে যোগ করবে — দুটো উপায়ে:

**উপায় ১ (professional):** `js/templates/`-এর category
folder থেকে একটা ফাইল copy করে নিজের category folder-এ রাখো, ভেতরে `id`/`name`/`category`/লেখা
বদলাও, তারপর `index.html`-এ template তালিকায় এক লাইন
`<script>` যোগ করো (জায়গা mark করা আছে)।

**উপায় ২ (সহজ):**
1. `js/templates/custom-templates.js` file খোলো।
2. ওখানে তৈরি **উদাহরণ block** দেওয়া আছে — copy করো।
3. File-এর একদম নিচে "★★★ তোমার template গুলো এখানে paste করো ★★★"
   লেখা জায়গার নিচে বসাও।
4. বদলাও:
   - `id` — unique, ছোট হাতের, space-এর বদলে `-`
     (যেমন `"eid-moon"`, `"sorry-kitty-2"`)
   - `name`, `emoji`, `tagline` — card-এ যা দেখাবে
   - `category` — `birthday` / `valentine` / `apology` /
     `friendship` / `anniversary` / `wedding` /
     `islamic-mahfil` / `tour` / `eid` / `other`
     (অথবা নিজের বানানো নতুন category-র id)
   - `gradient` (২টা রঙ), `accent`, `pattern`
     (`hearts` / `stars` / `dots` / `flowers` / `confetti`)
   - `photoCount` — ছবির slot কয়টা (৪–১২ ভালো)
   - `music` / `lock` / `countdown` — true/false
   - `defaults` — sample লেখা (user editor-এ বদলাতে পারবে)
5. Save করো। ব্যস — template নিজে নিজে live:
   gallery, search, filter, category page, detail, preview,
   editor, payment gating — সব জায়গায়।

Editor-এর form field গুলো template-এর schema দেখে নিজে নিজে
তৈরি হয়, তাই editor-এ হাত দিতে হবে না। Editor-এর একদম শেষে
user নিজের **Facebook / Instagram / X / YouTube** link দিতে পারবে —
সেগুলো page-এর final scene-এ icon হয়ে দেখাবে (শুধু যেগুলো ভরা থাকবে)।

## নতুন CATEGORY যোগ করা

1. `js/config/categories.js` খোলো — category তালিকা ওখানেই।
2. যেকোনো একটা block copy করে তালিকার ভেতরে বসাও
   (আগের block-এর পরে কমা `,` দিতে ভুলো না)।
3. `id` (ছোট হাতের, space ছাড়া, unique), `name`, `emoji`,
   `description` বদলাও।
4. Save করলেই নতুন category homepage, filter chip, footer —
   সব জায়গায় দেখা যাবে। Template না থাকলে "Coming soon 🐾"
   দেখাবে। তারপর ওই category-তে template যোগ করতে
   template-এর `category`-তে নতুন id-টা বসালেই হবে।

> ⚠️ Category-র `id` পরে বদলিয়ো না — বদলালে ওই category-র
> template গুলো হারিয়ে যাবে, কারণ template id দিয়েই category চেনে।

## Site-এর নাম / bKash number / social link বদলানো

সবই `js/config/site-config.js`-এর `SITE_CONFIG`-এ:

- `name` / `tagline` / `logoEmoji` — site-এর নাম (এখন **KittyLove**)
- `bkashNumber` — তোমার bKash number (payment page-এ দেখাবে)
- `whatsappNumber` — তোমার WhatsApp number (footer + Contact page)
- `socialLinks` — তোমার WhatsApp / Facebook / Instagram / X / YouTube link;
  footer-এ icon হয়ে দেখাবে, খালি রাখলে সেই icon দেখাবে না
- `requireSubscription` — `true` হলে page বানাতে plan লাগবে
  (browse + preview সবার জন্য free); `false` হলে সব free
- `contactEmail` — Contact page-এ দেখানো email
- `basePagesMade` — homepage counter-এর শুরুর সংখ্যা

## Plan-এর দাম বদলানো

`js/core/backend.js`-এর একদম উপরে `PLANS` তালিকা আছে:
Weekly ৳49 / ৭ দিন, Monthly ৳199 / ৩০ দিন, Yearly ৳1999 / ৩৬৫ দিন।
দাম বা দিন বদলাতে ওখানে বদলাও।
(নতুন plan যোগ করতে চাইলে `supabase/schema.sql`-এর
check constraint-এও plan-এর নাম যোগ করতে হবে।)

## Design বদলানো

- Design `css/` folder-এর ৬টা ফাইলে ভাগ করা: `base.css`
  (রঙ/header/button), `cards.css` (সব card-এর design),
  `home.css`, `template.css`, `app.css`,
  `responsive.css` (সবার শেষে load হয়)।
- **সাইটের লেখা বদলাতে** `js/config/site-text.js` খোলো —
  hero, heading, FAQ, announcement সব ওখানে।
- **Card containment নিয়ম:** কোনো card-এর লেখা/icon/button
  যেন কখনো বাইরে না বের হয় — এর জন্য CSS-এ আলাদা অংশ আছে
  ("CARD / CONTAINER INTEGRITY")। নতুন card বানালে
  `min-width:0`, `overflow-wrap:anywhere` আর লম্বা লেখায়
  `line-clamp` ব্যবহার করো।
- নিজের custom template-এর CSS `css/responsive.css`-এর একদম
  শেষে যোগ করো (জায়গা চিহ্নিত করা আছে)।

## Live করা (deploy)

Domain কেনা, Vercel/Netlify free hosting, নিজের domain যোগ করা,
আর deploy-এর পর Supabase redirect URL বসানো — সব একটা একটা
করে: **[DEPLOY-BANGLA.md](DEPLOY-BANGLA.md)**

## যা যা আছে এই website-এ

- Homepage: hero + live counter, category picker, new carousel,
  flowers banner, ৩ step, gallery (search / sort / filter / load more),
  stats + most loved, guides, FAQ, footer (social icon সহ)
- ৭টা built-in template (love + wedding সবার আগে) (প্রতিটা আলাদা ফাইলে, বাকি তুমি
  যোগ করবে) + ১০টা category (খালি category-তে "Coming soon")
- Template detail, live tap-through Preview
- Editor: live phone preview, autosave draft, ছবি upload + compress,
  গান (Spotify), passcode lock, countdown, social link field
- Account: sign up / login / logout, account page (plan, মেয়াদ,
  payment history)
- Payment: bKash number + Transaction ID box → admin approve → unlock
- Admin panel: pending payment approve/reject, সব payment,
  user + subscription তালিকা, stats
- Share: ছোট link (`#/g/xxxxxxxx`), prominent **Copy link** button,
  WhatsApp / Facebook / Instagram / X / YouTube share button,
  ৮ design-এর QR code
- My pages (edit করলে link একই থাকে), Mailbox (recipient-এর reply)
- Flowers bouquet + Wish tree mini-app (social link সহ)
- ৭টা guide (wedding invitation guide সহ), About / Privacy / Contact
- Demo mode: Supabase ছাড়াই সব test করা যায়

## সীমাবদ্ধতা (সৎভাবে)

- bKash payment **manual approve** — personal bKash-এ auto যাচাই হয় না।
  পরে merchant/gateway নিলে auto করা যাবে।
- ছবি page-এর JSON data-র ভেতরে compressed থাকে — খুব বেশি/বড়
  ছবি দিলে page ভারী হতে পারে। পরে Supabase Storage ব্যবহার করা যাবে।
- Demo mode-এর data শুধু এই browser-এ থাকে, আসল backend-এ যায় না।

## Admin panel থেকে Gmail দিয়ে Pro plan দেওয়া

Admin panel-এ **"🎁 Give a plan by Gmail"** অংশ আছে: যেকোনো
Gmail লিখে plan select করো (Weekly / Monthly / Yearly) আর
**Give plan** চাপো — ওই account সাথে সাথে pro হয়ে যাবে।
Account এখনো না থাকলে grant জমা থাকবে; ওই Gmail দিয়ে
sign up/login করলেই plan নিজে নিজে চালু হয়ে যাবে। জমা
grant গুলো admin panel-এই দেখা যাবে, চাইলে Remove করা যাবে।

> প্রথমবার শুধু একবার Supabase Dashboard → **SQL Editor**-এ
> `supabase/plan-grants.sql` file-টা পুরো paste করে **Run**
> করতে হবে। তারপর আর কখনো লাগবে না।

## Admin panel থেকে plan ON/OFF আর user remove

Admin panel-এর **"Users & subscriptions"** table-এ প্রতিটা
user-এর পাশে button আছে:

- **🎁 Give** — plan select করে দিলে ওই user pro হয়ে যাবে
- **⏸ Turn OFF / ▶ Turn ON** — plan সাময়িক বন্ধ/চালু
  (OFF থাকলে user page বানাতে পারবে না, expiry আগেরটাই থাকবে)
- **Remove plan** — শুধু plan মুছবে, account থাকবে
- **🗑 Remove user** — account, plan, page, mailbox সব মুছবে
  (নিশ্চিত হতে user-এর email লিখতে হবে; নিজেকে বা অন্য
  admin-কে remove করা যাবে না)

> প্রথমবার শুধু একবার Supabase Dashboard → **SQL Editor**-এ
> `supabase/admin-users.sql` file-টা পুরো paste করে **Run**
> করতে হবে। তারপর আর কখনো লাগবে না।
