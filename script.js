/* THE TAPPERZ - shared script. Edit CONTACT below. */
var CONTACT = { whatsapp: "916283012740", instagram: "the.tapperz", email: "" }; /* email shows in the footer when set */
var PRICE = 999;

(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var fine = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn(e); } }

  /* if anything unexpected breaks, never leave content hidden */
  addEventListener('error', function (e) { if (!e.target || !e.target.tagName) root.classList.remove('js'); });

  /* product photos: fall back to embedded copies if a file in assets/ is missing */
  var fbQueue = [], fbLoading = false;
  function withFallback(cb) {
    if (window.TPZ_IMG) return cb();
    fbQueue.push(cb);
    if (fbLoading) return; fbLoading = true;
    var s = d.createElement('script'); s.src = 'images.js';
    s.onload = function () { fbQueue.splice(0).forEach(function (f) { f(); }); };
    d.head.appendChild(s);
  }
  d.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG' || !t.getAttribute('data-p') || t.getAttribute('data-fb')) return;
    t.setAttribute('data-fb', '1');
    withFallback(function () {
      var set = window.TPZ_IMG[t.getAttribute('data-s') ? 's' : 'b'];
      if (set && set[t.getAttribute('data-p')]) t.src = set[t.getAttribute('data-p')];
    });
  }, true);

  /* mobile menu */
  safe(function () {
    var b = $('.burger'), n = $('.nav-links');
    if (!b || !n) return;
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { n.classList.remove('open'); }); });
  });

  /* page transitions between pages */
  safe(function () {
    if (reduce) return;
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#' || a.target === '_blank' || /^(https?:|mailto:|tel:)/.test(h)) return;
      if (a.pathname === location.pathname && a.hash) return;
      e.preventDefault(); d.body.classList.add('leave');
      setTimeout(function () { location.href = a.href; }, 280);
    });
    addEventListener('pageshow', function (e) { if (e.persisted) d.body.classList.remove('leave'); });
  });

  /* scroll progress + parallax */
  safe(function () {
    var prog = $('#prog');
    function onScroll() {
      root.style.setProperty('--sy', scrollY);
      if (!prog) return;
      var m = root.scrollHeight - innerHeight;
      prog.style.width = (m > 0 ? Math.min(100, scrollY / m * 100) : 0) + '%';
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  });

  /* glass spotlight */
  safe(function () {
    d.addEventListener('pointermove', function (e) {
      var g = e.target.closest && e.target.closest('.glass');
      if (!g) return;
      var r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });

  /* confetti */
  function burst(x, y, n) {
    if (reduce || !d.body.animate) return;
    var cols = ['#A855F7', '#7DD3FC', '#C4B5FD', '#FFFFFF', '#FBBF24', '#38BDF8', '#E879F9'];
    for (var i = 0; i < (n || 26); i++) (function (i) {
      var s = d.createElement('i'), c = cols[i % cols.length], star = Math.random() < 0.4;
      s.className = 'cf'; if (star) s.textContent = '\u2605';
      s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;color:' + c + ';background:' + (star ? 'none' : c);
      d.body.appendChild(s);
      var a = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 160;
      var dx = Math.cos(a) * dist, dy = Math.sin(a) * dist - 70;
      var an = s.animate([
        { transform: 'translate(-50%,-50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + (dy + 140) + 'px)) scale(.3) rotate(' + Math.round(Math.random() * 720 - 360) + 'deg)', opacity: 0 }
      ], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.3,1)' });
      an.onfinish = function () { s.remove(); };
    })(i);
  }
  safe(function () {
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.btn-primary');
      if (!b) return;
      var r = b.getBoundingClientRect();
      burst(e.detail ? e.clientX : r.left + r.width / 2, e.detail ? e.clientY : r.top + r.height / 2, 24);
    });
  });

  /* forms: order + support, both prepare a WhatsApp message */
  function val(f, n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }
  var builders = {
    order: function (f) {
      var qty = Math.max(1, Math.min(500, parseInt(val(f, 'qty'), 10) || 1));
      var t = new Date(), ref = 'TPZ-' + String(t.getFullYear()).slice(2) + ('0' + (t.getMonth() + 1)).slice(-2) + ('0' + t.getDate()).slice(-2) + '-' + Math.floor(1000 + Math.random() * 9000);
      return {
        need: ['name', 'phone', 'business', 'city', 'address', 'pay'],
        text: 'Hello THE TAPPERZ, I would like to order GOOGLE REVIEW CARD (NFC+QR).\n\nOrder ref: ' + ref +
          '\nName: ' + val(f, 'name') + '\nPhone: ' + val(f, 'phone') + '\nBusiness: ' + val(f, 'business') +
          '\nCity: ' + val(f, 'city') + '\nDelivery address: ' + val(f, 'address') +
          '\nQuantity: ' + qty + '\nEstimated total: Rs ' + (qty * PRICE) + '\nPayment: ' + val(f, 'pay') +
          (val(f, 'link') ? '\nGoogle review link: ' + val(f, 'link') : '') +
          (val(f, 'message') ? '\nNotes: ' + val(f, 'message') : '')
      };
    },
    service: function (f) {
      return {
        need: ['name', 'phone', 'business', 'city', 'issue'],
        text: 'Hello THE TAPPERZ, I need support with my review card.\n\nName: ' + val(f, 'name') + '\nPhone: ' + val(f, 'phone') +
          '\nBusiness: ' + val(f, 'business') + '\nCity: ' + val(f, 'city') + '\nProblem: ' + val(f, 'issue') +
          (val(f, 'date') ? '\nReceived: ' + val(f, 'date') : '') + (val(f, 'message') ? '\nDetails: ' + val(f, 'message') : '')
      };
    }
  };
  safe(function () {
    $$('form[data-kind]').forEach(function (form) {
      var box = form.parentNode, err = $('.form-error', form), result = $('.result', box);
      var text = $('textarea', result), wa = $('.wa', result), copyBtn = $('.copy', result), copyStatus = $('.copy-status', result);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var m = builders[form.getAttribute('data-kind')](form);
        for (var i = 0; i < m.need.length; i++) {
          if (!val(form, m.need[i])) { err.textContent = 'Please fill in all the required fields.'; form.elements[m.need[i]].focus(); return; }
        }
        var digits = val(form, 'phone').replace(/[^0-9]/g, '').replace(/^(91|0)(?=[0-9]{10}$)/, '');
        if (!/^[6-9][0-9]{9}$/.test(digits)) { err.textContent = 'Please enter a valid 10-digit mobile number.'; form.elements.phone.focus(); return; }
        err.textContent = '';
        text.value = m.text;
        wa.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(m.text);
        copyStatus.textContent = '';
        result.hidden = false;
        result.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        var r = result.getBoundingClientRect();
        burst(r.left + r.width / 2, Math.max(90, r.top + 50), 60);
      });
      copyBtn.addEventListener('click', function () {
        function fallback() { text.focus(); text.select(); copyStatus.textContent = 'Message selected. Use your keyboard or menu to copy it.'; }
        try { navigator.clipboard.writeText(text.value).then(function () { copyStatus.textContent = 'Copied.'; }, fallback); } catch (x) { fallback(); }
      });
    });
    var qty = $('#o-qty'), total = $('#o-total');
    if (qty && total) qty.addEventListener('input', function () {
      var q = Math.max(1, parseInt(qty.value, 10) || 1);
      total.textContent = '\u20B9' + (q * PRICE).toLocaleString('en-IN');
    });
  });

  /* footer email */
  safe(function () {
    var em = $('#email-link');
    if (em && CONTACT.email) { em.href = 'mailto:' + CONTACT.email; em.textContent = CONTACT.email; em.hidden = false; }
  });

  /* product gallery: click thumbnails, auto-cycle until the visitor takes over, 3D tilt */
  safe(function () {
    $$('.gallery').forEach(function (g) {
      var img = $('.shot img', g), shot = $('.shot', g), thumbs = $$('.thumb', g), idx = 0, hold = false, timer;
      function show(b) {
        img.setAttribute('data-p', b.getAttribute('data-p')); img.removeAttribute('data-fb');
        img.src = b.getAttribute('data-full'); img.alt = b.getAttribute('data-alt');
        thumbs.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
      }
      thumbs.forEach(function (b, i) {
        b.addEventListener('click', function (e) { idx = i; show(b); if (e.isTrusted) clearInterval(timer); });
      });
      if (!reduce && thumbs.length > 1) {
        timer = setInterval(function () {
          if (hold || d.hidden) return;
          idx = (idx + 1) % thumbs.length; img.style.opacity = 0;
          setTimeout(function () { show(thumbs[idx]); img.style.opacity = 1; }, 250);
        }, 3200);
        g.addEventListener('pointerenter', function () { hold = true; });
        g.addEventListener('pointerleave', function () { hold = false; });
      }
      if (fine && !reduce && shot) {
        shot.addEventListener('pointermove', function (e) {
          var r = shot.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          shot.style.transform = 'perspective(900px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
        });
        shot.addEventListener('pointerleave', function () { shot.style.transform = ''; });
      }
    });
  });

  /* try-it stars */
  safe(function () {
    var stars = $$('#tryStars button'), msg = $('#tryMsg');
    stars.forEach(function (b, i) {
      b.addEventListener('click', function () {
        stars.forEach(function (x, j) {
          x.classList.toggle('on', j <= i); x.classList.remove('pop');
          if (j <= i && !reduce) setTimeout(function () { x.classList.add('pop'); }, j * 70);
        });
        if (msg) msg.textContent = 'Done in one tap. Your customers pick their own honest rating.';
        var r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 32);
      });
    });
  });

  /* count-up numbers */
  safe(function () {
    $$('[data-count]').forEach(function (el) {
      var end = +el.getAttribute('data-count'), pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
      function paint(v) { el.textContent = pre + v + suf; }
      if (reduce || !('IntersectionObserver' in window)) return;
      paint(0);
      var o = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; o.disconnect();
        var t0 = performance.now();
        (function step(t) { var p = Math.min(1, (t - t0) / 1200); paint(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(t0);
      }, { threshold: 0.6 });
      o.observe(el);
    });
  });

  /* reveal animations: word-split headings, directional cards */
  safe(function () {
    $$('.h2').forEach(function (h) {
      if (h.children.length) return;
      h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
    });
    $$('.steps,.bento,.stats-grid,.inds,.tiles,.team,.paths-grid').forEach(function (g) {
      var kids = $$(':scope > *', g), n = kids.length;
      kids.forEach(function (k, i) {
        k.classList.add('rv'); k.style.setProperty('--d', (i * 0.12) + 's');
        k.classList.add(i === 0 && n > 1 ? 'fl' : (i === n - 1 && n > 2 ? 'fr' : 'fz'));
      });
    });
    $$('.product,.tablewrap,.qa,.form-panel,.band,.pbox').forEach(function (k) { k.classList.add('rv'); });
    var items = $$('.rv,.h2,.label');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    root.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in'); io.unobserve(e.target);
        if (e.target.classList.contains('rv')) setTimeout(function () { e.target.style.removeProperty('--d'); }, 1400);
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { items.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in'); }); }, 2500);
  });

  /* desktop-only: 3D tilt, magnetic buttons, cursor glow */
  safe(function () {
    if (!fine || reduce) return;
    var sel = '.tile,.step,.ind,.stat,.person,.path,.city,.qa';
    d.addEventListener('pointermove', function (e) {
      var t = e.target.closest && e.target.closest(sel);
      if (t) {
        var r = t.getBoundingClientRect();
        t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg');
        t.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 12 + 'deg');
      }
      var b = e.target.closest && e.target.closest('.btn');
      if (b) {
        var q = b.getBoundingClientRect();
        b.style.setProperty('--tx', (e.clientX - q.left - q.width / 2) * 0.18 + 'px');
        b.style.setProperty('--ty', (e.clientY - q.top - q.height / 2) * 0.3 + 'px');
      }
    }, { passive: true });
    d.addEventListener('pointerout', function (e) {
      var t = e.target.closest && e.target.closest(sel + ',.btn');
      if (t && !t.contains(e.relatedTarget)) ['--rx', '--ry', '--tx', '--ty'].forEach(function (p) { t.style.removeProperty(p); });
    });
    var cg = $('#cg'); if (!cg) return;
    var cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; cg.classList.add('on'); }, { passive: true });
    (function loop() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; cg.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(loop); })();
  });

  /* hero sparkles */
  safe(function () {
    var hero = $('.hero'); if (!hero || reduce) return;
    for (var k = 0; k < 16; k++) {
      var sp = d.createElement('i'); sp.className = 'spark'; sp.textContent = '\u2726';
      sp.style.cssText = 'left:' + (Math.random() * 96) + '%;top:' + (Math.random() * 92) + '%;animation-delay:' + (Math.random() * 3) + 's;animation-duration:' + (2.2 + Math.random() * 3) + 's;font-size:' + (9 + Math.random() * 14) + 'px';
      hero.appendChild(sp);
    }
  });

  /* bottom WhatsApp bar hides near the footer */
  safe(function () {
    var dock = $('#dock'), ft = $('.footer');
    if (!dock || !ft || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) { dock.classList.toggle('gone', es[0].isIntersecting); }, { threshold: 0.05 }).observe(ft);
  });

  /* particle network background */
  safe(function () {
    var cv = $('#fx'); if (!cv || reduce || !cv.getContext) return;
    var ctx = cv.getContext('2d'), W, H, dpr = Math.min(1.5, window.devicePixelRatio || 1), pts = [], mx = -999, my = -999;
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var N = W < 700 ? 34 : 72;
    for (var p = 0; p < N; p++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, c: Math.random() < 0.5 ? '167,139,250' : '125,211,252' });
    addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function draw() {
      if (!d.hidden) {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < pts.length; i++) {
          var a = pts[i]; a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
          var dxm = a.x - mx, dym = a.y - my;
          if (dxm * dxm + dym * dym < 14000) { a.x += dxm * 0.012; a.y += dym * 0.012; }
          ctx.fillStyle = 'rgba(' + a.c + ',.85)'; ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283); ctx.fill();
          for (var j = i + 1; j < pts.length; j++) {
            var b = pts[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy;
            if (dd < 16000) { ctx.strokeStyle = 'rgba(' + a.c + ',' + (0.28 * (1 - dd / 16000)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
          }
        }
      }
      requestAnimationFrame(draw);
    })();
  });
})();
