# KittyLove — কোন ফাইলে কী আছে (নতুন coder-এর জন্য)

নিয়মটা সহজ: **যা বদলাতে চাও, সেই নামের ফোল্ডার/ফাইলে যাও।**
Template আলাদা, category আলাদা, সাইটের লেখা আলাদা, card-এর
design আলাদা — দেখলেই বোঝা যাবে কোথায় কী আছে।

## এক নজরে: কী বদলাতে কোথায় যাবে

| কী বদলাতে চাও | কোন ফাইলে যাবে |
|---|---|
| Site-এর নাম / tagline / logo | `js/config/site-config.js` → `SITE_CONFIG` |
| bKash number | `js/config/site-config.js` → `bkashNumber` |
| WhatsApp number | `js/config/site-config.js` → `whatsappNumber` + `socialLinks.whatsapp` |
| Professional email | `js/config/site-config.js` → `contactEmail` |
| Facebook/Instagram/X/YouTube link | `js/config/site-config.js` → `socialLinks` |
| Payment on/off | `js/config/site-config.js` → `requireSubscription` |
| **নতুন category / category-র নাম-emoji** | **`js/config/categories.js`** |
| **সাইটের লেখা (hero, heading, FAQ, announcement)** | **`js/config/site-text.js`** |
| **নতুন template** | `js/templates/<category>/` ফোল্ডারে নতুন ফাইল, বা `js/templates/custom-templates.js`-এ paste |
| Template-এর লেখা/রঙ | ওই template-এর নিজের ফাইল (`js/templates/<category>/kitty-*.js`) |
| **সব card-এর design** | **`css/cards.css`** |
| রঙ / header / footer / button | `css/base.css` |
| Homepage hero/section/gallery layout | `css/home.css` |
| Template page-এর scene design | `css/template.css` |
| Editor/pricing/admin design | `css/app.css` |
| Phone-এর design | `css/responsive.css` |
| Plan-এর দাম | `js/core/backend.js` → `PLANS` |
| Backend key | `js/config/supabase-config.js` |

## পুরো file tree

```
kittylove-website/
├── index.html                  ← site-এর খোলস; কোন ফাইল কোন order-এ
│                                 load হবে এখানে লেখা (Bangla comment সহ)
├── README-BANGLA.md            ← মূল guide
├── SETUP-BANGLA.md             ← Supabase backend setup
├── DEPLOY-BANGLA.md            ← domain + hosting + live করা
├── assets/favicon.svg          ← browser tab-এর icon
├── css/                        ← design
│   ├── base.css                ← রঙের variable, header/footer, button,
│   │                             card containment নিয়ম
│   ├── cards.css               ★ সব card: template card, category tile,
│   │                             plan card, step card, guide card, stat card
│   ├── home.css                ← hero, section, carousel, gallery, detail
│   ├── template.css            ← template-এর phone scene, lock, social icon
│   ├── app.css                 ← editor, share, pricing, account, admin, modal
│   └── responsive.css          ← ছোট screen-এর নিয়ম (সবার শেষে load হয়)
├── js/
│   ├── config/                 ← ★ তুমি বেশিরভাগ এখানেই কাজ করবে
│   │   ├── site-config.js      ★ settings: নাম, bKash, WhatsApp, email, social
│   │   ├── categories.js       ★ category তালিকা (১০টা)
│   │   ├── site-text.js        ★ সাইটের সব লেখা: announcement, hero,
│   │   │                         section heading, 3 steps, CTA, FAQ, footer
│   │   └── supabase-config.js  ★ backend URL + publishable key
│   ├── templates/              ← category অনুযায়ী ফোল্ডার
│   │   ├── registry.js         ← template তালিকা + schema-র ব্যাখ্যা
│   │   ├── birthday/kitty-birthday-cake.js
│   │   ├── love/kitty-love-letter.js
│   │   ├── love/kitty-love-promise.js
│   │   ├── wedding/kitty-wedding-invite.js
│   │   ├── eid/kitty-eid-greetings.js
│   │   ├── islamic-mahfil/kitty-islamic-mahfil.js
│   │   ├── tour/kitty-tour-trip.js
│   │   └── custom-templates.js ★★ নতুন template paste করার জায়গা
│   ├── core/                   ← ভিতরের engine (সাধারণত হাত দিতে হয় না)
│   │   ├── backend.js          ← account, payment, admin, page save (Supabase)
│   │   ├── share.js            ← short share link (#/t/love-x7k2p), QR code
│   │   ├── template-engine.js  ← template page-এর scene বানানো
│   │   └── editor.js           ← customize editor (form + live preview)
│   └── pages/
│       └── app.js              ← সব page + routing; homepage-এর লেখা
│                                 আসে js/config/site-text.js থেকে
├── supabase/schema.sql         ← database-এর table বানানোর SQL
├── vercel.json / netlify.toml  ← hosting setting
└── docs/PROJECT-STRUCTURE-BANGLA.md  ← এই ফাইল
```

## নতুন TEMPLATE যোগ করা

**উপায় ১ (professional):** `js/templates/`-এর ভেতরে তোমার
category-র ফোল্ডার থেকে একটা ফাইল copy করো (নতুন category হলে
ওই নামে ফোল্ডার বানাও), ভেতরে `id`/`name`/`category`/লেখা
বদলাও, তারপর `index.html`-এ template তালিকায় এক লাইন
`<script>` যোগ করো (জায়গা mark করা আছে)।

**উপায় ২ (সহজ):** `js/templates/custom-templates.js` খোলো,
ওখানকার উদাহরণ block copy করে ফাইলের নিচে paste করো,
`id`/`name`/`category`/রঙ/লেখা বদলাও, save করো।

দুই উপায়েই template নিজে নিজে gallery, search, filter,
category page, detail, preview, editor — সব জায়গায় চলে আসবে।

## নতুন CATEGORY যোগ করা

1. `js/config/categories.js` খোলো।
2. যেকোনো একটা block copy করে তালিকার ভেতরে বসাও
   (আগের block-এর পরে কমা `,` দিতে ভুলো না)।
3. `id` (ছোট হাতের, space ছাড়া, unique), `name`, `emoji`,
   `description` বদলাও।
4. Save করলেই category homepage, filter chip, footer — সব
   জায়গায় দেখা যাবে। তারপর `js/templates/`-এ ওই category-র
   নামে ফোল্ডার বানিয়ে template যোগ করো।

> ⚠️ Category-র `id` পরে বদলিয়ো না — template গুলো id দিয়েই
> category চেনে, বদলালে ওই category-র template হারিয়ে যাবে।

## সাইটের লেখা বদলানো

`js/config/site-text.js` খোলো। Announcement, hero headline,
section heading, 3 steps, final CTA, FAQ, footer — সব লেখা
ওখানে, অংশ অনুযায়ী ভাগ করা। শুধু লেখা বদলাও, save করো।
`<em>...</em>`-এর ভেতরের অংশ রঙিন/italic দেখায়।

## Card-এর design বদলানো

`css/cards.css` খোলো। Template card, category tile, plan
card, step card, guide card, stat card — সব card-এর রঙ,
আকার, গোল কোণ, shadow এখানে।

**Card containment নিয়ম:** কোনো card-এর লেখা/icon/button
যেন কখনো বাইরে না বের হয় — `css/base.css`-এ এর নিয়ম আছে।
নতুন card বানালে `min-width:0`, `overflow-wrap:anywhere`
আর লম্বা লেখায় `line-clamp` ব্যবহার করো।
