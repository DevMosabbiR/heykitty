/* ============================================================
   backend.js — KittyLove-এর data layer (Supabase)
   ------------------------------------------------------------
   সব data আসল Supabase backend-এ থাকে।
   API:
     Backend.signUp / signIn / signOut / currentUser
     Backend.getSubscription / submitPayment / getMyPayments
     Backend.adminOverview / approvePayment / rejectPayment
     Backend.grantPlan (Gmail দিয়ে pro plan দেওয়া, admin only)
     Backend.setPlanActive / removePlan / removeUser (admin only)
     Backend.savePage / listMyPages / getPage / deletePage
     Backend.sendMessage / listMessages
   ============================================================ */

window.Backend = (function () {
  "use strict";

  /* ---------- Plan তালিকা (দাম বদলাতে এখানে বদলাও) ---------- */
  var PLANS = [
    { id: "weekly",  name: "Weekly",  price: 49,   days: 7,   emoji: "🌱",
      blurb: "Perfect for one special day this week." },
    { id: "monthly", name: "Monthly", price: 199,  days: 30,  emoji: "💖",
      blurb: "Our most loved plan. Make pages all month.", popular: true },
    { id: "yearly",  name: "Yearly",  price: 1999, days: 365, emoji: "👑",
      blurb: "Best value — every occasion, all year." }
  ];
  function planById(id) {
    return PLANS.find(function (p) { return p.id === id; }) || null;
  }
  /* Subscription এখনো active কিনা */
  function isActive(sub, now) {
    /* Admin plan OFF করে রাখলে active=false — তখন plan চলবে না */
    if (!sub || !sub.expires_at || sub.active === false) return false;
    return new Date(sub.expires_at).getTime() > (now || Date.now());
  }
  /* Approve হলে নতুন expiry: max(এখন, আগের expiry) + plan-এর দিন */
  function extendExpiry(currentExpiry, plan, now) {
    var base = Math.max(now || Date.now(),
      currentExpiry ? new Date(currentExpiry).getTime() : 0);
    return new Date(base + plan.days * 864e5).toISOString();
  }
  function daysLeft(sub, now) {
    if (!isActive(sub, now)) return 0;
    return Math.ceil((new Date(sub.expires_at).getTime() -
      (now || Date.now())) / 864e5);
  }
  /* Share link ছোট রাখা: template-এর ছোট নাম + ৫ অক্ষর
     যেমন: love-x7k2p, wedding-a3b9c, birthday-m4n8q */
  var SHORT_NAMES = {
    "kitty-birthday-cake": "birthday",
    "kitty-love-letter": "love",
    "kitty-love-promise": "promise",
    "kitty-wedding-invite": "wedding",
    "kitty-islamic-mahfil": "mahfil",
    "kitty-tour-trip": "tour",
    "kitty-eid-greetings": "eid",
    "flowers": "flowers",
    "tree": "tree"
  };
  function shortId(templateId) {
    var slug = SHORT_NAMES[templateId] ||
      String(templateId || "page").split("-").pop() || "page";
    var chars = "abcdefghjkmnpqrstuvwxyz23456789", out = "";
    for (var i = 0; i < 5; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return slug + "-" + out;
  }
  function uid() {
    return "u" + Date.now().toString(36) +
      Math.random().toString(36).slice(2, 10);
  }

  /* ---------- Mode ঠিক করা ---------- */
  var cfg = window.SUPABASE_CONFIG || {};
  var hasRealKeys = cfg.url && cfg.anonKey &&
    cfg.url.indexOf("YOUR-PROJECT") < 0 &&
    cfg.anonKey.indexOf("YOUR-ANON") < 0;
  var mode = "supabase";
  var sb = null;
  if (mode === "supabase" && window.supabase &&
      window.supabase.createClient) {
    sb = window.supabase.createClient(cfg.url, cfg.anonKey);
  }

  var cachedUser = null;      /* {id, email, isAdmin} | null */
  var authListeners = [];
  function emitAuth() {
    authListeners.forEach(function (cb) {
      try { cb(cachedUser); } catch (e) {}
    });
  }
  function onAuthChange(cb) { authListeners.push(cb); }

  /* ==========================================================
     SUPABASE — আসল backend — আসল backend
     ========================================================== */
  function sbError(error, fallback) {
    if (!error) return new Error(fallback || "Something went wrong.");
    if (error.code === "23505") {
      return new Error("This Transaction ID was already submitted. Each ID can be used only once.");
    }
    return new Error(error.message || fallback || "Something went wrong.");
  }
  function loadProfile(userId, email) {
    return sb.from("profiles").select("id,email,is_admin")
      .eq("id", userId).single()
      .then(function (res) {
        if (res.data) {
          return { id: res.data.id, email: res.data.email || email,
            isAdmin: !!res.data.is_admin };
        }
        return { id: userId, email: email, isAdmin: false };
      });
  }
  var supa = {
    init: function () {
      if (!sb) { cachedUser = null; return Promise.resolve(null); }
      return sb.auth.getSession().then(function (res) {
        var session = res.data && res.data.session;
        if (!session) { cachedUser = null; return null; }
        return loadProfile(session.user.id, session.user.email)
          .then(function (u) { cachedUser = u; return u; });
      }).catch(function () { cachedUser = null; return null; });
    },
    signUp: function (email, password) {
      return sb.auth.signUp({ email: email, password: password })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          if (!res.data.session) {
            throw new Error("Account created! Please check your email to confirm, then log in.");
          }
          return loadProfile(res.data.user.id, res.data.user.email)
            .then(function (u) { cachedUser = u; emitAuth(); return u; });
        });
    },
    signIn: function (email, password) {
      return sb.auth.signInWithPassword({ email: email, password: password })
        .then(function (res) {
          if (res.error) throw sbError(res.error, "Wrong email or password.");
          return loadProfile(res.data.user.id, res.data.user.email)
            .then(function (u) { cachedUser = u; emitAuth(); return u; });
        });
    },
    signOut: function () {
      return sb.auth.signOut().then(function () {
        cachedUser = null; emitAuth();
      });
    },
    getSubscription: function () {
      if (!cachedUser) return Promise.resolve(null);
      var fetchSub = function () {
        return sb.from("subscriptions").select("*")
          .eq("user_id", cachedUser.id).maybeSingle()
          .then(function (res) { return res.data || null; });
      };
      return fetchSub().then(function (sub) {
        if (isActive(sub)) return sub;
        /* Admin plan OFF করে রেখেছে — claim দিয়ে চালু হবে না */
        if (sub && sub.active === false) return sub;
        /* Admin এই Gmail-এ plan দিয়ে রাখলে এখন claim হবে।
           plan-grants.sql এখনো run না হলে চুপচাপ বাদ যাবে। */
        return sb.rpc("claim_plan_grant")
          .then(function () { return fetchSub(); })
          .catch(function () { return sub; });
      });
    },
    getMyPayments: function () {
      if (!cachedUser) return Promise.resolve([]);
      return sb.from("payments").select("*")
        .eq("user_id", cachedUser.id)
        .order("created_at", { ascending: false })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          return res.data || [];
        });
    },
    submitPayment: function (planId, trxid, senderNumber) {
      if (!cachedUser) return Promise.reject(new Error("Please log in first."));
      var plan = planById(planId);
      if (!plan) return Promise.reject(new Error("Unknown plan."));
      trxid = String(trxid || "").trim().toUpperCase();
      senderNumber = String(senderNumber || "").replace(/[\s-]/g, "");
      if (!/^[A-Z0-9]{6,20}$/.test(trxid)) {
        return Promise.reject(new Error("Please enter the full Transaction ID from your bKash SMS (letters and numbers only)."));
      }
      if (!/^01[3-9]\d{8}$/.test(senderNumber.replace(/[\s-]/g, ""))) {
        return Promise.reject(new Error("Please enter a valid bKash number (11 digits, starting with 01)."));
      }
      return sb.from("payments").insert({
        user_id: cachedUser.id, plan: plan.id, amount: plan.price,
        trxid: trxid, sender_number: senderNumber, status: "pending"
      }).select().single().then(function (res) {
        if (res.error) throw sbError(res.error);
        return res.data;
      });
    },
    adminOverview: function () {
      if (!cachedUser || !cachedUser.isAdmin) {
        return Promise.reject(new Error("Admin access only."));
      }
      return Promise.all([
        sb.from("profiles").select("id,email,is_admin,created_at")
          .order("created_at", { ascending: false }),
        sb.from("payments").select("*")
          .order("created_at", { ascending: false }),
        sb.from("subscriptions").select("*"),
        sb.from("plan_grants").select("*")
          .order("created_at", { ascending: false })
      ]).then(function (results) {
        var profiles = results[0].data || [];
        var payments = results[1].data || [];
        var subs = {};
        (results[2].data || []).forEach(function (s) {
          subs[s.user_id] = s;
        });
        var emailById = {};
        profiles.forEach(function (p) { emailById[p.id] = p.email; });
        payments.forEach(function (p) { p.email = emailById[p.user_id] || ""; });
        return {
          users: profiles.map(function (p) {
            return { id: p.id, email: p.email, isAdmin: !!p.is_admin,
              created_at: p.created_at };
          }),
          payments: payments,
          subscriptions: subs,
          /* plan-grants.sql run না হলে খালি তালিকা (site ভাঙবে না) */
          grants: (results[3] && !results[3].error && results[3].data) || []
        };
      });
    },
    approvePayment: function (paymentId) {
      return sb.rpc("approve_payment", { p_payment_id: paymentId })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          return res.data;
        });
    },
    rejectPayment: function (paymentId) {
      return sb.rpc("reject_payment", { p_payment_id: paymentId })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          return res.data;
        });
    },
    /* Admin: Gmail + plan select করে দিলেই ওই account pro।
       Account না থাকলে grant জমা থাকে, sign up করলেই চালু হয়। */
    grantPlan: function (email, planId) {
      if (!cachedUser || !cachedUser.isAdmin) {
        return Promise.reject(new Error("Admin access only."));
      }
      email = String(email || "").trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return Promise.reject(new Error("Please enter a valid Gmail address."));
      }
      if (!planById(planId)) {
        return Promise.reject(new Error("Please select a plan."));
      }
      return sb.rpc("grant_plan", { p_email: email, p_plan: planId })
        .then(function (res) {
          if (res.error) {
            throw new Error("Plan দেওয়া গেল না। প্রথমবার হলে Supabase SQL Editor-এ " +
              "supabase/plan-grants.sql file-টা run করো। (" +
              (res.error.message || "") + ")");
          }
          return res.data;
        });
    },
    removeGrant: function (grantId) {
      if (!cachedUser || !cachedUser.isAdmin) {
        return Promise.reject(new Error("Admin access only."));
      }
      return sb.from("plan_grants").delete().eq("id", grantId)
        .then(function (res) {
          if (res.error) throw sbError(res.error);
        });
    },
    /* Admin: user-এর plan ON/OFF, plan remove, user remove।
       প্রথমবার supabase/admin-users.sql run না হলে পরিষ্কার
       error দেখাবে, site ভাঙবে না। */
    adminRpc: function (fn, args) {
      if (!cachedUser || !cachedUser.isAdmin) {
        return Promise.reject(new Error("Admin access only."));
      }
      return sb.rpc(fn, args).then(function (res) {
        if (res.error) {
          throw new Error("কাজটা হলো না। প্রথমবার হলে Supabase SQL Editor-এ " +
            "supabase/admin-users.sql file-টা run করো। (" +
            (res.error.message || "") + ")");
        }
        return res.data;
      });
    },
    setPlanActive: function (userId, active) {
      return supa.adminRpc("admin_set_plan_active",
        { p_user_id: userId, p_active: !!active });
    },
    removePlan: function (userId) {
      return supa.adminRpc("admin_remove_plan", { p_user_id: userId });
    },
    removeUser: function (userId) {
      if (cachedUser && userId === cachedUser.id) {
        return Promise.reject(new Error("You cannot remove your own admin account."));
      }
      return supa.adminRpc("admin_remove_user", { p_user_id: userId });
    },
    savePage: function (page) {
      if (!cachedUser) return Promise.reject(new Error("Please log in first."));
      var now = new Date().toISOString();
      if (page.id) {
        return sb.from("pages").update({
          template_id: page.templateId, title: page.title || "",
          data: page.data, updated_at: now
        }).eq("id", page.id).eq("owner_id", cachedUser.id)
          .select().single().then(function (res) {
            if (res.error) throw sbError(res.error);
            return res.data;
          });
      }
      var attempt = function (tries) {
        return sb.from("pages").insert({
          id: shortId(page.templateId), owner_id: cachedUser.id,
          template_id: page.templateId, title: page.title || "",
          data: page.data
        }).select().single().then(function (res) {
          if (res.error) {
            if (res.error.code === "23505" && tries > 0) {
              return attempt(tries - 1);
            }
            throw sbError(res.error);
          }
          return res.data;
        });
      };
      return attempt(5);
    },
    listMyPages: function () {
      if (!cachedUser) return Promise.resolve([]);
      return sb.from("pages").select("*")
        .eq("owner_id", cachedUser.id)
        .order("created_at", { ascending: false })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          return res.data || [];
        });
    },
    getPage: function (id) {
      return sb.from("pages").select("*").eq("id", id).maybeSingle()
        .then(function (res) { return res.data || null; });
    },
    deletePage: function (id) {
      if (!cachedUser) return Promise.reject(new Error("Please log in first."));
      return sb.from("pages").delete()
        .eq("id", id).eq("owner_id", cachedUser.id)
        .then(function (res) {
          if (res.error) throw sbError(res.error);
        });
    },
    sendMessage: function (pageId, ownerId, senderName, body) {
      return sb.from("messages").insert({
        page_id: pageId, owner_id: ownerId,
        sender_name: senderName || "Someone", body: body
      }).then(function (res) {
        if (res.error) throw sbError(res.error);
        return res.data;
      });
    },
    listMessages: function () {
      if (!cachedUser) return Promise.resolve([]);
      return sb.from("messages").select("*")
        .eq("owner_id", cachedUser.id)
        .order("created_at", { ascending: false })
        .then(function (res) {
          if (res.error) throw sbError(res.error);
          return res.data || [];
        });
    }
  };

  var impl = supa;

  return {
    mode: mode,
    PLANS: PLANS,
    planById: planById,
    isActive: isActive,
    extendExpiry: extendExpiry,
    daysLeft: daysLeft,
    shortId: shortId,
    onAuthChange: onAuthChange,
    currentUser: function () { return cachedUser; },
    init: function () { return impl.init(); },
    signUp: function (e, p) { return impl.signUp(e, p); },
    signIn: function (e, p) { return impl.signIn(e, p); },
    signOut: function () { return impl.signOut(); },
    getSubscription: function () { return impl.getSubscription(); },
    getMyPayments: function () { return impl.getMyPayments(); },
    submitPayment: function (a, b, c) { return impl.submitPayment(a, b, c); },
    adminOverview: function () { return impl.adminOverview(); },
    approvePayment: function (id) { return impl.approvePayment(id); },
    rejectPayment: function (id) { return impl.rejectPayment(id); },
    grantPlan: function (e, p) { return impl.grantPlan(e, p); },
    removeGrant: function (id) { return impl.removeGrant(id); },
    setPlanActive: function (id, a) { return impl.setPlanActive(id, a); },
    removePlan: function (id) { return impl.removePlan(id); },
    removeUser: function (id) { return impl.removeUser(id); },
    savePage: function (p) { return impl.savePage(p); },
    listMyPages: function () { return impl.listMyPages(); },
    getPage: function (id) { return impl.getPage(id); },
    deletePage: function (id) { return impl.deletePage(id); },
    sendMessage: function (a, b, c, d) { return impl.sendMessage(a, b, c, d); },
    listMessages: function () { return impl.listMessages(); },
    /* gating: subscription লাগবে কিনা + user-এর আছে কিনা */
    canCreate: function () {
      if (!window.SITE_CONFIG || !SITE_CONFIG.requireSubscription) {
        return Promise.resolve({ ok: true, reason: "free" });
      }
      if (!cachedUser) {
        return Promise.resolve({ ok: false, reason: "login" });
      }
      return impl.getSubscription().then(function (sub) {
        if (isActive(sub)) return { ok: true, reason: "subscribed", sub: sub };
        return { ok: false,
          reason: (sub && sub.active === false) ? "paused" : "subscribe",
          sub: sub };
      });
    }
  };
})();
