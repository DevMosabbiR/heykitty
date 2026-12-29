/* Kitty Snow Globe Birthday — interactive gesture template.
   Frost wipe → shake → snow-cat → candles → aurora → frozen photos
   → yarn letter → finale. Original KittyLove wording/artwork. */
registerTemplate({
  id: "kitty-snow-globe",
  name: "Kitty Snow Globe Birthday ❄️",
  category: "birthday",
  emoji: "🔮",
  gradient: ["#312e81", "#7c3aed"],
  accent: "#ec4899",
  pattern: "stars",
  badges: ["new", "trending"],
  photoCount: 3,
  music: true,
  lock: false,
  countdown: false,
  experience: "snowglobe",
  tagline: "Wipe the frost, shake the globe, build a snow-cat and paint the sky — a tiny winter birthday world.",
  defaults: {
    recipientName: "Cutie",
    title: "Happy Birthday!",
    subtitle: "I made you a tiny winter world. Come inside…",
    letterTitle: "A letter in the snow 💌",
    letterBody: "Dear birthday star,\n\nThank you for every laugh, every kind word, and every ordinary day you quietly made brighter. I hope this year gives you back even a little of the warmth you give everyone else.\n\nStay cozy, stay wonderful — and save me a slice of cake.",
    finalTitle: "Happy Birthday, once more 🎉",
    finalBody: "Shake the globe whenever you need a smile. Someone out here is very glad you were born.",
    fromName: "Your favourite human"
  },
  fields: [
    { title: "Snow globe", fields: [
      { key: "recipientName", label: "Their name (shown in frost & sky)", type: "text" },
      { key: "title", label: "Birthday heading", type: "text" },
      { key: "subtitle", label: "Intro line", type: "textarea" }
    ]},
    { title: "Frozen photos (3)", fields: [
      { key: "photo1", label: "Photo 1", type: "photo" },
      { key: "caption1", label: "Caption 1", type: "text" },
      { key: "photo2", label: "Photo 2", type: "photo" },
      { key: "caption2", label: "Caption 2", type: "text" },
      { key: "photo3", label: "Photo 3", type: "photo" },
      { key: "caption3", label: "Caption 3", type: "text" }
    ]},
    { title: "Letter", fields: [
      { key: "letterTitle", label: "Letter heading", type: "text" },
      { key: "letterBody", label: "Your letter", type: "textarea", rows: 6 }
    ]},
    { title: "Songs", fields: [
      { key: "song1Title", label: "Song 1 title", type: "text" },
      { key: "song1Artist", label: "Song 1 artist", type: "text" },
      { key: "song1Link", label: "Song 1 Spotify link", type: "url" }
    ]},
    { title: "Final letter", fields: [
      { key: "finalTitle", label: "Final heading", type: "text" },
      { key: "finalBody", label: "Final words", type: "textarea", rows: 4 },
      { key: "fromName", label: "Sign-off", type: "text" }
    ]},
    { title: "Your social links (optional)", fields: [
      { key: "socialFacebook", label: "Facebook link", type: "url" },
      { key: "socialInstagram", label: "Instagram link", type: "url" },
      { key: "socialX", label: "X (Twitter) link", type: "url" },
      { key: "socialYoutube", label: "YouTube link", type: "url" }
    ]}
  ],
  customRender: function (el, v, ctx) {
    var esc = ctx.esc, photos = ctx.photos || {};
    el.innerHTML = '<div class="sg3-wrap"><div class="sg-dots" id="sgDots"></div>' +
      '<h3 class="sg-title" id="sgTitle"></h3><p class="sg-sub" id="sgHint"></p>' +
      '<div class="sg3-stage" id="sgStage"><div class="sg3-frost" id="sgFrost">' +
      esc(v.recipientName) + '</div><div class="sg3-overlay" id="sgOverlay"></div></div>' +
      '<div class="sg-bar"><i id="sgBar"></i><b>❄️</b></div>' +
      '<button class="sg-btn" id="sgBtn"></button></div>';
    var stageEl = el.querySelector('#sgStage'), overlay = el.querySelector('#sgOverlay'),
      frost = el.querySelector('#sgFrost'), title = el.querySelector('#sgTitle'),
      hint = el.querySelector('#sgHint'), btn = el.querySelector('#sgBtn'),
      bar = el.querySelector('#sgBar'), dots = el.querySelector('#sgDots');
    var stages = [
      [v.title, 'Wipe the frost with your finger', 'Do it for me'],
      ['Shake the globe!', 'Drag side to side — make it snow', 'Shake it for me'],
      ["Let's make a friend", 'Drag to roll the snowball', 'Build the snow-cat'],
      ['Make a wish, ' + v.recipientName, 'Hold the button to blow the candles', '💨 Hold to blow'],
      ['Paint the sky', 'Drag across the stars', 'Paint it for me'],
      ['Frozen memories', 'Tap the ice to break it', 'Next one'],
      ['A letter for you', 'Pull the yarn to undo the knitting', 'Do it for me'],
      ['Happy Birthday, ' + v.recipientName + '!', 'Tap the globe for fireworks', '↺ Play again']
    ];
    var idx = 0, progress = 0, last = null, photoIdx = 1, taps = 0, hold = null;
    var three = null;
    function dotsDraw() {
      dots.innerHTML = stages.map(function (_, i) {
        return '<span class="' + (i <= idx ? 'on' : '') + '"></span>';
      }).join('');
    }
    function setProgress(p) {
      progress = Math.max(0, Math.min(100, p));
      bar.style.width = progress + '%';
      if (idx === 0) frost.style.opacity = 1 - progress / 100;
      if (three) three.onProgress(idx, progress);
      if (progress >= 100 && idx !== 3 && idx !== 5 && idx !== 7) go(idx + 1);
    }
    function photoHTML() {
      var p = photoIdx;
      overlay.innerHTML = '<div class="sg-photo" id="sgPhoto">' +
        (photos[p] ? '<img src="' + photos[p] + '" alt="">'
                   : '<div class="sg-photo-ph">🐱</div>') +
        '<div class="sg-ice" id="sgIce">❄️</div><figcaption>' +
        esc(v['caption' + p] || '') + '</figcaption></div>';
      overlay.querySelector('#sgPhoto').addEventListener('click', function () {
        taps++;
        var ice = overlay.querySelector('#sgIce');
        if (!ice) return;
        if (taps === 1) ice.textContent = '🧊';
        if (taps === 2) { ice.textContent = '💥'; ice.style.opacity = '.5'; }
        if (taps >= 3) { ice.remove(); btn.style.display = ''; }
      });
    }
    function go(n) {
      idx = n; progress = 0; taps = 0; bar.style.width = '0'; dotsDraw();
      title.textContent = stages[n][0]; hint.textContent = stages[n][1];
      btn.textContent = stages[n][2]; btn.style.display = '';
      frost.style.display = n === 0 ? 'flex' : 'none'; frost.style.opacity = 1;
      overlay.innerHTML = '';
      if (n === 2 && three) three.showCat(false);
      if (n === 5) { photoIdx = 1; photoHTML(); btn.style.display = 'none'; }
      if (n === 6) overlay.innerHTML = '<div class="sg-knit" id="sgKnit">🧶<br>' +
        esc(v.recipientName) + ' 💖 ❄️ 💖</div>';
      if (n === 7) overlay.innerHTML = '<div class="sg-letter"><h4>' +
        esc(v.letterTitle) + '</h4><p>' + esc(v.letterBody).replace(/\n/g, '<br>') +
        '</p><p class="sg-sign">— ' + esc(v.fromName) + '</p></div>';
      if (three) three.onStage(n);
    }
    btn.addEventListener('click', function () {
      if (idx === 3) return;
      if (idx === 5) {
        if (photoIdx < 3) { photoIdx++; taps = 0; photoHTML(); btn.style.display = 'none';
          btn.textContent = photoIdx < 3 ? 'Next one' : "There's a letter too"; }
        else go(6);
        return;
      }
      if (idx === 7) { go(0); return; }
      go(idx + 1);
    });
    btn.addEventListener('pointerdown', function (e) {
      if (idx !== 3) return; e.preventDefault();
      hold = setInterval(function () {
        setProgress(progress + 4);
        if (progress >= 100) { clearInterval(hold); go(4); }
      }, 50);
    });
    ['pointerup', 'pointerleave'].forEach(function (ev) {
      btn.addEventListener(ev, function () { if (hold) clearInterval(hold); });
    });
    stageEl.addEventListener('pointerdown', function (e) {
      last = [e.clientX, e.clientY];
      if (idx === 7 && three) three.burst();
    });
    stageEl.addEventListener('pointermove', function (e) {
      if (!last) return;
      var d = Math.abs(e.clientX - last[0]) + Math.abs(e.clientY - last[1]);
      if (three) three.rotate((e.clientX - last[0]) * 0.004);
      last = [e.clientX, e.clientY];
      if (idx !== 3 && idx !== 5 && idx !== 7) setProgress(progress + d / 7);
    });
    stageEl.addEventListener('pointerup', function () { last = null; });
    stageEl.style.touchAction = 'none';
    go(0);
    function init3D() {
      var T = window.THREE; if (!T) return;
      var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      stageEl.insertBefore(renderer.domElement, frost);
      var scene = new T.Scene();
      var camera = new T.PerspectiveCamera(45, 1, .1, 100);
      camera.position.set(0, 3.4, 13);
      scene.add(new T.AmbientLight(0xffffff, .78));
      var sun = new T.DirectionalLight(0xffe4b5, 1.1);
      sun.position.set(5, 9, 6); scene.add(sun);
      var lampLight = new T.PointLight(0xfbbf24, 1.6, 7);
      lampLight.position.set(1.7, 1.7, 1.6); scene.add(lampLight);
      function M(c, r) { return new T.MeshStandardMaterial({ color: c, roughness: r || .75 }); }
      var world = new T.Group(); scene.add(world);
      var ground = new T.Mesh(new T.SphereGeometry(4.4, 48, 24), M(0xffffff, .95));
      ground.scale.y = .28; ground.position.y = -2.15; world.add(ground);
      var globe = new T.Mesh(new T.SphereGeometry(4.55, 64, 40),
        new T.MeshPhysicalMaterial({ color: 0xbfdbfe, transparent: true, opacity: .13,
          roughness: .05, side: T.DoubleSide }));
      globe.position.y = .25; world.add(globe);
      var base = new T.Mesh(new T.CylinderGeometry(2.7, 3.15, .85, 48), M(0x78350f, .6));
      base.position.y = -3.05; world.add(base);
      var plaque = new T.Mesh(new T.BoxGeometry(1.7, .42, .08), M(0xf59e0b, .35));
      plaque.position.set(0, -3, 2.82); world.add(plaque);
      var house = new T.Group(); house.position.set(-1.75, -1.25, -.7); world.add(house);
      house.add(new T.Mesh(new T.BoxGeometry(2.1, 1.55, 1.7), M(0x92400e)));
      var roof = new T.Mesh(new T.ConeGeometry(1.85, 1.25, 4), M(0x991b1b));
      roof.position.y = 1.35; roof.rotation.y = Math.PI / 4; house.add(roof);
      var snowRoof = new T.Mesh(new T.ConeGeometry(1.92, .55, 4), M(0xffffff, .95));
      snowRoof.position.y = 1.72; snowRoof.rotation.y = Math.PI / 4; house.add(snowRoof);
      [-.55, .55].forEach(function (x) {
        var w = new T.Mesh(new T.BoxGeometry(.42, .5, .05),
          new T.MeshBasicMaterial({ color: 0xfbbf24 }));
        w.position.set(x, .12, .88); house.add(w);
      });
      var door = new T.Mesh(new T.BoxGeometry(.45, .85, .05), M(0x451a03));
      door.position.set(0, -.34, .88); house.add(door);
      function tree(x, z, s) {
        var g = new T.Group(); g.position.set(x, -1.35, z); g.scale.setScalar(s);
        var trunk = new T.Mesh(new T.CylinderGeometry(.11, .14, .55), M(0x78350f));
        trunk.position.y = .25; g.add(trunk);
        [1.05, .78, .52].forEach(function (r, i) {
          var c = new T.Mesh(new T.ConeGeometry(r, 1.25, 10), M(0x166534));
          c.position.y = .95 + i * .62; g.add(c);
          var sn = new T.Mesh(new T.ConeGeometry(r * .55, .42, 10), M(0xffffff, .95));
          sn.position.y = 1.32 + i * .62; g.add(sn);
        });
        world.add(g);
      }
      tree(2.45, -1.1, 1.05); tree(3.05, -.2, .8); tree(1.75, -1.7, .7); tree(-3.25, -.5, .75);
      var pole = new T.Mesh(new T.CylinderGeometry(.05, .05, 1.65), M(0x1f2937));
      pole.position.set(1.7, -.55, 1.55); world.add(pole);
      var lamp = new T.Mesh(new T.SphereGeometry(.24, 20, 16),
        new T.MeshBasicMaterial({ color: 0xfde68a }));
      lamp.position.set(1.7, .42, 1.55); world.add(lamp);
      var ball = new T.Mesh(new T.SphereGeometry(.55, 28, 20), M(0xffffff, .95));
      ball.position.set(.25, -1.6, 1.35); ball.visible = false; world.add(ball);
      var cat = new T.Group(); cat.position.set(.25, -1.55, 1.35);
      cat.visible = false; world.add(cat);
      var cbody = new T.Mesh(new T.SphereGeometry(.78, 32, 24), M(0xffffff, .95));
      cbody.scale.y = .82; cbody.position.y = .55; cat.add(cbody);
      var chead = new T.Mesh(new T.SphereGeometry(.62, 32, 24), M(0xffffff, .95));
      chead.position.y = 1.45; cat.add(chead);
      [-.36, .36].forEach(function (x) {
        var ear = new T.Mesh(new T.ConeGeometry(.24, .5, 4), M(0xffffff, .95));
        ear.position.set(x, 2.02, 0); cat.add(ear);
        var eye = new T.Mesh(new T.SphereGeometry(.065, 12, 10), M(0x111827, .3));
        eye.position.set(x * .55, 1.52, .57); cat.add(eye);
        var cheek = new T.Mesh(new T.SphereGeometry(.13, 14, 10), M(0xf9a8d4, .9));
        cheek.scale.z = .35; cheek.position.set(x * 1.25, 1.34, .54); cat.add(cheek);
      });
      var scarf = new T.Mesh(new T.TorusGeometry(.48, .14, 14, 32), M(0xdc2626, .85));
      scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.02; cat.add(scarf);
      var scarfTail = new T.Mesh(new T.BoxGeometry(.28, .72, .12), M(0xb91c1c, .85));
      scarfTail.position.set(.48, .62, .48); scarfTail.rotation.z = -.18; cat.add(scarfTail);
      var cake = new T.Group(); cake.position.set(2.05, -1.75, 1.25);
      cake.visible = false; world.add(cake);
      [[.95, .48, 0xec4899, .24], [.72, .42, 0xffffff, .68], [.5, .36, 0xf9a8d4, 1.05]]
        .forEach(function (a) {
          var layer = new T.Mesh(new T.CylinderGeometry(a[0], a[0], a[1], 36), M(a[2], .65));
          layer.position.y = a[3]; cake.add(layer);
        });
      var flames = [];
      [-.32, 0, .32].forEach(function (x, i) {
        var c = new T.Mesh(new T.CylinderGeometry(.045, .045, .42),
          M([0xf472b6, 0x38bdf8, 0xa78bfa][i]));
        c.position.set(x, 1.42, 0); cake.add(c);
        var f = new T.Mesh(new T.SphereGeometry(.11, 14, 12),
          new T.MeshBasicMaterial({ color: 0xfbbf24 }));
        f.scale.y = 1.7; f.position.set(x, 1.74, 0); cake.add(f); flames.push(f);
      });
      function points(n, size, color, area) {
        var pos = new Float32Array(n * 3);
        for (var i = 0; i < n; i++) {
          pos[i * 3] = (Math.random() - .5) * area[0];
          pos[i * 3 + 1] = Math.random() * area[1] + area[2];
          pos[i * 3 + 2] = (Math.random() - .5) * area[0];
        }
        var g = new T.BufferGeometry();
        g.setAttribute('position', new T.BufferAttribute(pos, 3));
        var p = new T.Points(g, new T.PointsMaterial(
          { color: color, size: size, transparent: true, opacity: .9 }));
        scene.add(p); return p;
      }
      points(260, .045, 0xfef9c3, [26, 12, 2]);
      var snow = points(900, .055, 0xffffff, [8.4, 8, -3]);
      var aurora = new T.Group(); scene.add(aurora);
      [[0x2dd4bf, 5.2], [0xa78bfa, 5.75], [0xf472b6, 6.3]].forEach(function (a) {
        var pts = [];
        for (var i = 0; i <= 60; i++)
          pts.push(new T.Vector3(-9 + i * .3, a[1] + Math.sin(i * .32) * .55, -6));
        aurora.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),
          new T.LineBasicMaterial({ color: a[0], transparent: true, opacity: 0 })));
      });
      var moon = new T.Mesh(new T.SphereGeometry(.55, 24, 18),
        new T.MeshBasicMaterial({ color: 0xfef3c7 }));
      moon.position.set(5.6, 5.4, -6); scene.add(moon);
      var sparks = [];
      function resize() {
        var w = stageEl.clientWidth || 320, h = stageEl.clientHeight || 360;
        renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      }
      resize(); window.addEventListener('resize', resize);
      var t0 = Date.now();
      (function animate() {
        if (!document.body.contains(renderer.domElement)) return;
        requestAnimationFrame(animate);
        var t = (Date.now() - t0) / 1000;
        world.rotation.y += idx === 1 ? .006 : .0015;
        cat.position.y = -1.55 + Math.sin(t * 2.4) * .06;
        flames.forEach(function (f, i) {
          if (f.visible) f.scale.x = 1 + Math.sin(t * 11 + i) * .18;
        });
        var p = snow.geometry.attributes.position;
        for (var i = 0; i < p.count; i++) {
          var y = p.getY(i) - (idx === 1 ? .05 : .018);
          if (y < -3) y = 5; p.setY(i, y);
        }
        p.needsUpdate = true;
        sparks = sparks.filter(function (s) {
          s.position.add(s.userData.v); s.userData.v.y -= .006;
          if (s.position.y < -2) { scene.remove(s); return false; } return true;
        });
        camera.lookAt(0, .2, 0); renderer.render(scene, camera);
      })();
      three = {
        rotate: function (d) { world.rotation.y += d; },
        showCat: function (on) { cat.visible = on; },
        burst: function () {
          for (var i = 0; i < 70; i++) {
            var s = new T.Mesh(new T.SphereGeometry(.045, 8, 6),
              new T.MeshBasicMaterial({ color: [0xfbbf24, 0xec4899, 0x38bdf8][i % 3] }));
            s.position.set(0, 2.6, 2);
            s.userData.v = new T.Vector3((Math.random() - .5) * .22,
              Math.random() * .2, (Math.random() - .5) * .1);
            scene.add(s); sparks.push(s);
          }
        },
        onStage: function (n) {
          ball.visible = n === 2;
          cat.visible = n >= 3;
          cake.visible = n >= 3;
          if (n === 3) flames.forEach(function (f) { f.visible = true; f.scale.y = 1.7; });
          aurora.children.forEach(function (l) { l.material.opacity = n >= 5 ? .85 : 0; });
          camera.position.z = n === 2 ? 10.5 : 13;
          resize();
        },
        onProgress: function (n, p) {
          if (n === 2) { var s = .7 + p / 90; ball.scale.setScalar(s); }
          if (n === 3) flames.forEach(function (f, i) {
            f.scale.y = Math.max(.01, 1.7 - p / 65);
            f.visible = p < 55 + i * 22;
          });
          if (n === 4) aurora.children.forEach(function (l) {
            l.material.opacity = Math.min(.9, p / 110);
          });
          if (n === 6) {
            var k = overlay.querySelector('#sgKnit');
            if (k) k.style.opacity = 1 - p / 130;
          }
        }
      };
      three.onStage(idx);
    }
    if (window.THREE) init3D();
    else {
      var sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      sc.onload = init3D; document.head.appendChild(sc);
    }
  }
});
