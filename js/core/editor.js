/* ============================================================
   editor.js — schema দেখে নিজে নিজে form বানায়
   ------------------------------------------------------------
   বামে form, ডানে live phone preview। লিখলেই preview বদলায়,
   draft নিজে নিজে browser-এ save হয় (reload করলেও থাকে)।
   নতুন template যোগ করলে editor-এ কিছু বদলাতে হয় না —
   field গুলো template-এর schema থেকে আসে।
   ============================================================ */

window.TL = window.TL || {};

function compressPhoto(file, callback) {
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var max = 640;
      var scale = Math.min(1, max / Math.max(img.width, img.height));
      var canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = function () { TL.toast("That photo could not be read."); };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

TL.renderEditor = function (container, tpl, editPageId, existingPage) {
  /* Edit mode-এ page-টা backend থেকে আসে */
  if (editPageId && !existingPage) {
    container.innerHTML = '<p class="muted center">Loading your page… 🐱</p>';
    Backend.getPage(editPageId).then(function (page) {
      if (!page) {
        container.innerHTML = '<p class="empty-state">Page not found 🥺</p>';
        return;
      }
      TL.renderEditor(container, tpl, editPageId, page);
    }).catch(function (err) {
      container.innerHTML = '<p class="empty-state">' + TL.esc(err.message) + "</p>";
    });
    return;
  }
  var editing = existingPage || null;
  var draftKey = "draft_" + tpl.id + (editing ? "_" + editing.id : "");
  var savedDraft = TL.store.get(draftKey, null);
  var values = {};
  var defaults = TL.templateDefaults(tpl);
  Object.keys(defaults).forEach(function (k) { values[k] = defaults[k]; });
  var source = savedDraft || (editing ? (editing.data && editing.data.values) : null);
  if (source) Object.keys(source).forEach(function (k) { values[k] = source[k]; });
  /* sample ছবির জায়গায় খালি রাখি, যাতে user নিজের ছবি দেয় */
  for (var i = 1; i <= tpl.photoCount; i++) {
    if (!source || !source["photo" + i]) values["photo" + i] = "";
  }

  var sections = TL.templateFields(tpl);
  var fieldCount = sections.reduce(function (n, s) { return n + s.fields.length; }, 0);

  function fieldHTML(f) {
    var val = TL.esc(values[f.key] || "");
    var hint = f.hint ? '<small class="field-hint">' + TL.esc(f.hint) + "</small>" : "";
    if (f.type === "textarea") {
      return '<label class="field-label">' + TL.esc(f.label) + "</label>" +
        '<textarea class="text-input" data-key="' + f.key + '" rows="' +
        (f.rows || 3) + '">' + val + "</textarea>" + hint;
    }
    if (f.type === "photo") {
      var has = !!values[f.key];
      return '<label class="field-label">' + TL.esc(f.label) + "</label>" +
        '<div class="photo-slot" data-slot="' + f.key + '">' +
          (has ? '<img src="' + values[f.key] + '" alt="">'
               : '<span class="photo-slot-empty">' + tpl.emoji + " Tap to add a photo</span>") +
          '<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden>' +
        "</div>" +
        (has ? '<button type="button" class="link-btn" data-remove="' + f.key +
          '">Remove photo</button>' : "") + hint;
    }
    var type = f.type === "date" ? "date" : f.type === "url" ? "url" : "text";
    return '<label class="field-label">' + TL.esc(f.label) + "</label>" +
      '<input class="text-input" type="' + type + '" data-key="' + f.key +
      '" value="' + val + '">' + hint;
  }

  container.innerHTML =
    '<div class="editor-wrap">' +
      '<div class="editor-steps"><span class="active">1 · Add your details</span>' +
        "<span>2 · Create</span><span>3 · Share</span></div>" +
      (savedDraft
        ? '<div class="draft-banner">💾 We brought back what you were writing last time.' +
          '<button class="link-btn" id="startOver">Start over</button></div>'
        : "") +
      '<div class="editor-grid">' +
        '<form class="editor-form" id="editorForm">' +
          "<h2>" + tpl.emoji + " " + TL.esc(tpl.name) + "</h2>" +
          '<p class="muted">' + fieldCount + " things you can make your own. " +
            "The preview updates as you type.</p>" +
          sections.map(function (s, si) {
            return '<details class="editor-section"' + (si === 0 ? " open" : "") + ">" +
              "<summary>" + (si + 1) + ". " + TL.esc(s.title) +
              ' <small>(' + s.fields.length + " fields)</small></summary>" +
              s.fields.map(fieldHTML).join("") + "</details>";
          }).join("") +
          '<div class="editor-create-bar">' +
            '<button type="submit" class="btn btn-primary btn-big" id="createBtn">' +
              (editing ? "Save changes →" : "Create my page →") + "</button>" +
            '<small>Included with your plan. You get a link to send them.</small>' +
          "</div>" +
        "</form>" +
        '<div class="editor-preview">' +
          '<div class="preview-head"><strong>LIVE PREVIEW</strong>' +
            '<label class="check-label"><input type="checkbox" id="updateAsType" checked> ' +
            "Update as I type</label>" +
            '<button type="button" class="link-btn" id="reloadPreview">↻ Reload preview</button>' +
          "</div>" +
          '<div class="phone-frame"><div class="phone-notch"></div>' +
            '<div id="previewMount"></div></div>' +
        "</div>" +
      "</div>" +
    "</div>";

  var mount = container.querySelector("#previewMount");
  function drawPreview() { TL.renderTemplate(mount, tpl, values, {}); }
  drawPreview();

  var debounce = null;
  function changed() {
    TL.store.set(draftKey, values);
    if (!container.querySelector("#updateAsType").checked) return;
    clearTimeout(debounce);
    debounce = setTimeout(drawPreview, 350);
  }

  container.querySelectorAll("[data-key]").forEach(function (input) {
    input.addEventListener("input", function () {
      values[input.dataset.key] = input.value;
      changed();
    });
  });

  container.querySelectorAll(".photo-slot").forEach(function (slot) {
    var key = slot.dataset.slot;
    var fileInput = slot.querySelector('input[type="file"]');
    slot.addEventListener("click", function () { fileInput.click(); });
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) {
        TL.toast("Please choose a JPG, PNG, WebP or GIF photo.");
        return;
      }
      compressPhoto(file, function (dataUrl) {
        values[key] = dataUrl;
        slot.innerHTML = '<img src="' + dataUrl + '" alt="">' +
          '<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden>';
        changed();
        TL.toast("Photo added 📸");
      });
    });
  });
  container.querySelectorAll("[data-remove]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      values[btn.dataset.remove] = "";
      TL.store.set(draftKey, values);
      TL.renderEditor(container, tpl, editPageId);
    });
  });

  container.querySelector("#reloadPreview").addEventListener("click", drawPreview);
  var startOver = container.querySelector("#startOver");
  if (startOver) startOver.addEventListener("click", function () {
    TL.store.set(draftKey, null);
    try { localStorage.removeItem("kittylove_" + draftKey); } catch (e) {}
    TL.renderEditor(container, tpl, editPageId);
    TL.toast("Fresh start ✨");
  });

  container.querySelector("#editorForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = container.querySelector("#createBtn");
    btn.disabled = true;
    btn.textContent = "Saving… 🐱";
    Backend.savePage({
      id: editing ? editing.id : null,
      templateId: tpl.id,
      title: values.title || tpl.name,
      data: { values: values }
    }).then(function (page) {
      TL.bumpMade();
      try { localStorage.removeItem("kittylove_" + draftKey); } catch (err) {}
      TL.toast(editing ? "Changes saved 💌" : "Your page is ready 🎉");
      location.hash = "#/share/" + page.id;
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = editing ? "Save changes →" : "Create my page →";
      TL.toast(err.message);
    });
  });
};
