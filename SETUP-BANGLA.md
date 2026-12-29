# KittyLove — Supabase Backend Setup Guide (বাংলায়)

এই guide অনুসরণ করলে তোমার KittyLove website-এর আসল backend চালু হবে:
account (sign up / login), bKash payment + admin approve, subscription
(weekly ৳49 / monthly ৳199 / yearly ৳1999), server-এ page save,
ছোট share link, mailbox — সবকিছু।

> **আগে test করে দেখো:** Supabase key না বসানো পর্যন্ত website
> **Demo mode**-এ চলবে (header-এ "Demo mode" badge দেখাবে)।
> Demo mode-এ সবকিছু এই browser-এর ভেতরেই কাজ করে — account,
> payment, admin approve, page বানানো, সব test করা যাবে।
> Demo admin হতে email-এ `admin` শব্দটা রাখো,
> যেমন: `admin@kittylove.local`

---

## ধাপ ১: Supabase-এ free account + project

1. [supabase.com](https://supabase.com)-এ যাও, **Start your project** চাপো।
2. GitHub বা email দিয়ে sign up করো (free)।
3. **New project** চাপো।
4. Project-এর নাম দাও: `kittylove`
5. একটা শক্ত **database password** দাও আর কোথাও লিখে রাখো।
6. Region কাছেরটা বাছো (যেমন Singapore), তারপর **Create new project**।
7. Project তৈরি হতে ১–২ মিনিট লাগতে পারে।

## ধাপ ২: Database তৈরি (schema.sql চালানো)

1. Supabase project-এর বাম পাশের menu থেকে **SQL Editor** → **New query**।
2. এই project-এর `supabase/schema.sql` file-টা খুলে **পুরোটা copy** করো।
3. SQL Editor-এ paste করে **Run** চাপো।
4. "Success" দেখলেই database তৈরি — profiles, payments,
   subscriptions, pages, messages table + সব security rule (RLS) সহ।

## ধাপ ৩: URL + anon key website-এ বসানো

1. Supabase-এ **Settings → API**-তে যাও।
2. সেখান থেকে **Project URL** copy করো।
3. **anon public** key-টা copy করো।
4. VS Code-এ `js/config/supabase-config.js` file খোলো।
5. `url`-এর জায়গায় Project URL আর `anonKey`-এর জায়গায়
   anon public key বসাও। Save করো।
6. Website reload করলেই **Demo mode badge উধাও** হয়ে যাবে —
   মানে আসল backend চালু! 🎉

> ⚠️ **সবচেয়ে জরুরি সাবধানতা:** `service_role` key কখনোই
> website-এর code-এ বসাবে না। ওটা গোপন key — বসালে যে কেউ
> তোমার পুরো database দখল করে নিতে পারবে। Website-এ শুধু
> **anon public** key বসবে, ওটা RLS দিয়ে সুরক্ষিত।

## ধাপ ৪: Email confirmation (on/off)

Supabase-এ **Authentication → Providers → Email**-এ
**Confirm email** option আছে:

- **On থাকলে:** user sign up করার পর email-এ confirmation link যাবে,
  click না করা পর্যন্ত login হবে না। নিরাপদ, কিন্তু একটু ঝামেলা।
- **Off করলে:** sign up করলেই সাথে সাথে login হয়ে যাবে।
  শুরুতে সহজ রাখতে চাইলে off করে দাও।

## ধাপ ৫: নিজেকে Admin বানানো

1. আগে website-এ নিজের email দিয়ে **Sign up** করো।
2. Supabase **SQL Editor**-এ নিচের লাইনটা চালাও
   (নিজের আসল email বসিয়ে):

```sql
update public.profiles set is_admin = true
where email = 'tomar-email@example.com';
```

3. Website-এ **logout করে আবার login** করো।
4. Header-এ **🛠 Admin** menu দেখতে পাবে।

## ধাপ ৬: তোমার bKash number বসানো

1. VS Code-এ `js/config/site-config.js` খোলো।
2. `bkashNumber: "01XXXXXXXXX"` — এখানে তোমার **আসল bKash number** বসাও।
3. `bkashAccountType` ঠিক করো: Personal / Merchant / Agent।
4. একই file-এ `socialLinks`-এ তোমার Facebook, Instagram, X,
   YouTube profile-এর link বসাও — website-এর footer-এ icon হয়ে দেখাবে।
   যেটা খালি রাখবে, সেটা দেখাবে না।

> আসল bKash number না বসিয়ে site public করো না —
> user ভুল number-এ টাকা পাঠিয়ে দিতে পারে।

## ধাপ ৭: VS Code-এ test করা

1. VS Code-এ `kittylove-website` folder-টা খোলো।
2. **Live Server** extension দিয়ে `index.html` → right click →
   **Open with Live Server**।
3. Test flow:
   - নতুন email দিয়ে sign up করো (সাধারণ user হিসেবে)
   - একটা template Customize করতে যাও → Pricing page আসবে
   - Monthly plan বেছে একটা ভুয়া Transaction ID জমা দাও
   - Logout করে admin account-এ login করো → **Admin** panel
   - Pending payment-টা **Approve** করো
   - আবার user account-এ login করে দেখো — plan active,
     এখন page বানানো যাচ্ছে 🎉

## ধাপ ৮: Internet-এ live করা (Vercel / Netlify)

1. [vercel.com](https://vercel.com) বা [netlify.com](https://netlify.com)-এ
   free account খোলো।
2. এই পুরো folder-টা drag & drop করে deploy করো
   (কোনো build command লাগবে না — এটা plain HTML/CSS/JS)।
3. তোমার live link পেয়ে যাবে, যেমন `kittylove.vercel.app`।
4. **জরুরি:** Supabase-এ **Authentication → URL Configuration**-এ
   গিয়ে তোমার live link-টা **Site URL** আর **Redirect URLs**-এ
   যোগ করো, নাহলে email confirmation link কাজ করবে না।
5. পরে নিজের domain কিনলে সেটাও একইভাবে যোগ করা যাবে।

## ধাপ ৯: আসল payment যেভাবে চলবে

1. User plan বাছে → তোমার bKash number দেখে → Send Money করে।
2. User Transaction ID + নিজের bKash number box-এ জমা দেয়।
3. তুমি bKash app-এ ID-টা মিলিয়ে দেখো (amount ঠিক আছে কিনা)।
4. Admin panel থেকে **Approve** — account সাথে সাথে unlock।
   Weekly = ৭ দিন, Monthly = ৩০ দিন, Yearly = ৩৬৫ দিন।
   আগের plan বাকি থাকলে মেয়াদ তার পর থেকে বাড়বে।
5. মেয়াদ শেষ হলে account নিজে নিজে lock হয়ে যাবে।
6. একই Transaction ID দুইবার জমা দেওয়া যাবে না —
   database নিজেই আটকে দেবে।

> Personal bKash-এ auto যাচাই হয় না, তাই approve-টা তুমি
> নিজে হাতে করবে। পরে bKash merchant account বা payment
> gateway (SSLCommerz / aamarPay) নিলে পুরো auto করা যাবে।

## ধাপ ১০: Security checklist

- ✅ Website-এ শুধু **anon public** key (service_role কখনো না)
- ✅ RLS চালু আছে — user নিজের payment নিজে approve করতে পারবে না
- ✅ একই Transaction ID একবারই চলবে
- ✅ Admin শুধু তুমি (`is_admin = true` শুধু তোমার email-এ)
- ✅ Supabase database password কারো সাথে share করো না

## Demo mode কীভাবে বন্ধ হয়?

`js/config/supabase-config.js`-এ আসল Project URL + anon key বসালেই
Demo mode নিজে নিজে বন্ধ হয়ে আসল Supabase backend চালু হয়।
আলাদা করে কিছু off করতে হয় না। Demo mode-এর data
(এই browser-এর account/page) আসল backend-এ যাবে না —
ওগুলো শুধু test-এর জন্য ছিল।

## জানা সীমাবদ্ধতা

- ছবি page-এর data-র ভেতরে (JSON-এ) compressed হয়ে থাকে।
  অনেক বড়/বেশি ছবি দিলে page ভারী হতে পারে। পরে চাইলে
  Supabase Storage bucket-এ ছবি রাখার ব্যবস্থা যোগ করা যাবে।
- bKash payment manual approve — auto নয় (উপরে দেখো)।
- Free Supabase plan-এর সীমা আছে (database size, monthly user) —
  site বড় হলে paid plan-এ upgrade করা যাবে।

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

## Admin: plan ON/OFF, plan remove, user remove

Admin panel-এর **"Users & subscriptions"** table থেকে প্রতিটা
user-এর plan দেওয়া, ON/OFF করা, plan remove করা আর user
remove করা যায়। প্রথমবার শুধু একবার Supabase Dashboard →
**SQL Editor**-এ `supabase/admin-users.sql` file-টা পুরো
paste করে **Run** করতে হবে।
