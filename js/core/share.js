/* ============================================================
   share.js — share link, toast, QR code
   ------------------------------------------------------------
   Page-এর data এখন backend-এ (Supabase)
   থাকে, তাই share link ছোট: #/t/<template-এর ছোট নাম>-<৫ অক্ষর>। Flowers/tree-ও একইভাবে
   page হিসেবে save হয়। পুরনো encode করা link-ও এখনো খোলে
   (backward compatible)।
   ============================================================ */

window.TL = window.TL || {};

TL.esc = function (s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
};

/* ---- encode / decode (UTF-8 safe, URL-safe base64) ---- */
TL.encodeData = function (obj) {
  var json = JSON.stringify(obj);
  var b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
TL.decodeData = function (str) {
  try {
    var b64 = String(str).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    return JSON.parse(decodeURIComponent(escape(atob(b64))));
  } catch (e) { return null; }
};

TL.baseUrl = function () { return location.href.split("#")[0]; };
TL.pageLink = function (pageId) {
  return TL.baseUrl() + "#/t/" + pageId;
};
TL.bouquetLink = function (pageId) {
  return TL.baseUrl() + "#/bouquet/" + pageId;
};
TL.treeLink = function (pageId) {
  return TL.baseUrl() + "#/tree-view/" + pageId;
};

/* ---- localStorage: My pages / Mailbox / counter ---- */
TL.store = {
  get: function (key, fallback) {
    try {
      var raw = localStorage.getItem("kittylove_" + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set: function (key, value) {
    try { localStorage.setItem("kittylove_" + key, JSON.stringify(value)); }
    catch (e) { TL.toast("Browser storage full — delete an old page or use smaller photos."); }
  }
};
TL.myPages = function () { return TL.store.get("pages", []); };
TL.saveMyPages = function (pages) { TL.store.set("pages", pages); };
TL.mailbox = function () { return TL.store.get("mailbox", []); };
TL.totalMade = function () {
  return SITE_CONFIG.basePagesMade + TL.store.get("madeCount", 0);
};
TL.bumpMade = function () {
  TL.store.set("madeCount", TL.store.get("madeCount", 0) + 1);
};

/* ---- toast ---- */
TL.toast = function (msg) {
  var old = document.querySelector(".tl-toast");
  if (old) old.remove();
  var el = document.createElement("div");
  el.className = "tl-toast";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(function () { el.classList.add("show"); }, 10);
  setTimeout(function () {
    el.classList.remove("show");
    setTimeout(function () { el.remove(); }, 300);
  }, 2600);
};

TL.copyText = function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(function () {
      TL.toast("Link copied! 💌");
    }, function () { TL.fallbackCopy(text); });
  }
  TL.fallbackCopy(text);
  return Promise.resolve();
};
TL.fallbackCopy = function (text) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); TL.toast("Link copied! 💌"); }
  catch (e) { TL.toast("Copy failed — long-press the link to copy it."); }
  ta.remove();
};

/* ---- QR modal (CDN library, offline হলে message দেখায়) ---- */
TL.QR_DESIGNS = [
  { id: "love",    name: "Love Heart",       emoji: "💖", bg: "#ffe4ec", fg: "#be185d" },
  { id: "flower",  name: "Flower Envelope",  emoji: "🌸", bg: "#dcfce7", fg: "#15803d" },
  { id: "balloon", name: "Birthday Balloons",emoji: "🎈", bg: "#dbeafe", fg: "#1d4ed8" },
  { id: "rose",    name: "Anniversary Hearts",emoji: "🌹", bg: "#fff1f2", fg: "#be123c" },
  { id: "garden",  name: "Flower Garden",    emoji: "🌷", bg: "#fef9c3", fg: "#a16207" },
  { id: "lantern", name: "Lantern Festive",  emoji: "🏮", bg: "#ffedd5", fg: "#c2410c" },
  { id: "star",    name: "Little Star",      emoji: "⭐", bg: "#ede9fe", fg: "#6d28d9" },
  { id: "cat",     name: "Cute Cat",         emoji: "🐱", bg: "#fce7f3", fg: "#a21caf" }
];

TL.openQR = function (link, title) {
  var design = TL.QR_DESIGNS[0];
  var wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.innerHTML =
    '<div class="modal qr-modal" role="dialog" aria-label="QR code">' +
      '<button class="modal-close" aria-label="Close">✕</button>' +
      "<h3>QR code for your page</h3>" +
      '<div class="qr-card" id="qrCard">' +
        '<div class="qr-top" id="qrTop">Scan me 💌</div>' +
        '<div class="qr-box" id="qrBox"></div>' +
        '<div class="qr-watermark">🐱 heykitty.site</div>' +
        '<div class="qr-bottom" id="qrBottom">' + TL.esc(title || "A surprise for you") + "</div>" +
      "</div>" +
      '<div class="qr-designs">' +
        TL.QR_DESIGNS.map(function (d, i) {
          return '<button class="qr-design' + (i === 0 ? " active" : "") +
            '" data-i="' + i + '" title="' + TL.esc(d.name) + '">' + d.emoji + "</button>";
        }).join("") +
      "</div>" +
      '<label class="field-label">Top text</label>' +
      '<input id="qrTopInput" class="text-input" value="Scan me 💌" maxlength="40">' +
      '<label class="field-label">Bottom text</label>' +
      '<input id="qrBottomInput" class="text-input" value="' +
        TL.esc(title || "A surprise for you") + '" maxlength="40">' +
      '<div class="modal-actions">' +
        '<button class="btn btn-primary" id="qrDownload">⬇ Download</button>' +
        '<button class="btn btn-ghost" id="qrShare">Share</button>' +
      "</div>" +
    "</div>";
  document.body.appendChild(wrap);

  function renderQR() {
    var box = wrap.querySelector("#qrBox");
    var card = wrap.querySelector("#qrCard");
    card.style.background = design.bg;
    card.style.color = design.fg;
    box.innerHTML = "";
    if (window.QRCode) {
      new QRCode(box, { text: link, width: 200, height: 200,
        colorDark: design.fg, colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H });
      var wm = document.createElement("div");
      wm.className = "qr-center-logo";
      wm.textContent = "🐱";
      box.appendChild(wm);
    } else {
      box.innerHTML = '<p class="qr-offline">QR library could not load ' +
        "(you may be offline).<br>Copy the link instead:<br><small>" +
        TL.esc(link.slice(0, 80)) + "…</small></p>";
    }
  }
  renderQR();

  wrap.querySelectorAll(".qr-design").forEach(function (btn) {
    btn.addEventListener("click", function () {
      wrap.querySelectorAll(".qr-design").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      design = TL.QR_DESIGNS[Number(btn.dataset.i)];
      renderQR();
    });
  });
  wrap.querySelector("#qrTopInput").addEventListener("input", function (e) {
    wrap.querySelector("#qrTop").textContent = e.target.value;
  });
  wrap.querySelector("#qrBottomInput").addEventListener("input", function (e) {
    wrap.querySelector("#qrBottom").textContent = e.target.value;
  });
  wrap.querySelector("#qrDownload").addEventListener("click", function () {
    var img = wrap.querySelector("#qrBox img");
    var canvas = wrap.querySelector("#qrBox canvas");
    var src = img && img.src ? img.src : (canvas ? canvas.toDataURL("image/png") : null);
    if (!src) { TL.toast("QR is not ready (offline?) — copy the link instead."); return; }
    var out = document.createElement("canvas");
    out.width = 600; out.height = 820;
    var ctx = out.getContext("2d");
    ctx.fillStyle = design.bg; ctx.fillRect(0, 0, 600, 820);
    ctx.fillStyle = design.fg; ctx.textAlign = "center";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText(wrap.querySelector("#qrTop").textContent || "", 300, 80);
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(wrap.querySelector("#qrBottom").textContent || "", 300, 700);
    var qrImg = new Image();
    qrImg.onload = function () {
      ctx.fillStyle = "#ffffff"; ctx.fillRect(90, 120, 420, 420);
      ctx.drawImage(qrImg, 110, 140, 380, 380);
      /* মাঝখানে watermark logo */
      ctx.beginPath(); ctx.arc(300, 330, 46, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = design.fg; ctx.stroke();
      ctx.font = "52px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🐱", 300, 350);
      /* নিচে watermark লেখা */
      ctx.fillStyle = design.fg;
      ctx.font = "bold 30px sans-serif";
      ctx.fillText("🐱 heykitty.site", 300, 770);
      var a = document.createElement("a");
      a.href = out.toDataURL("image/png");
      a.download = "kittylove-qr.png";
      a.click();
    };
    qrImg.src = src;
  });
  wrap.querySelector("#qrShare").addEventListener("click", function () {
    if (navigator.share) navigator.share({ title: title || "A surprise for you", url: link });
    else TL.copyText(link);
  });
  function close() { wrap.remove(); }
  wrap.querySelector(".modal-close").addEventListener("click", close);
  wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
};
