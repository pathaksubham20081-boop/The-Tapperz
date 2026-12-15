/* THE TAPPERZ — shared site script. Edit CONFIG below. */
var CONFIG = {
  whatsapp: "916283012740",   // digits only, with country code
  instagram: "the.tapperz",
  email: "",                  // shown in footer when set
  price: 999,
  shipping: null,             // null = "confirmed on WhatsApp"; 0 = free; or a number in rupees
  gaId: ""                    // Google Analytics ID (G-XXXX). Leave empty to disable analytics
};
/* Add only real, permitted testimonials: { text: "...", name: "...", business: "..." } */
var TESTIMONIALS = [];

(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var inr = function (n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); };
  var clean = function (s, n) { return String(s || '').replace(/[\u0000-\u001F\u007F<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 200); };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var Cart = { get: function () { return store.get('tpz_cart', null); }, set: function (v) { store.set('tpz_cart', v); count(); }, clear: function () { try { localStorage.removeItem('tpz_cart'); } catch (e) {} count(); } };
  var wa = function (text) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text); };
  var validPhone = function (p) { var d = String(p).replace(/[^0-9]/g, '').replace(/^(91|0)(?=[0-9]{10}$)/, ''); return /^[6-9][0-9]{9}$/.test(d) ? d : null; };
  var validUrl = function (u) { if (!u) return true; try { var x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:'; } catch (e) { return false; } };
  var page = document.body.getAttribute('data-page');

  /* ---------- shared header / footer ---------- */
  var MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#2563EB"/><path d="M22 24a12 12 0 0 1 0 16M30 18a20 20 0 0 1 0 28M38 12a28 28 0 0 1 0 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
  var h = $('#hdr');
  if (h) h.outerHTML = '<header class="nav"><div class="c nav-in"><a class="logo" href="index.html">' + MARK + '<span>THE TAPPERZ</span></a>' +
    '<nav class="links" id="menu" aria-label="Main"><a href="index.html#shop">Shop</a><a href="index.html#how">How it works</a><a href="index.html#why">Why Tapperz</a><a href="index.html#faq">FAQ</a><a href="track.html">Track &amp; Support</a></nav>' +
    '<div class="nav-r"><a class="cart" href="cart.html" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/></svg><b id="cc">0</b></a>' +
    '<a class="btn btn-p btn-s" href="product.html">Shop Now</a><button id="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu">\u2630</button></div></div></header>';
  var f = $('#ftr');
  if (f) f.outerHTML = '<footer class="foot"><div class="c"><div class="fg"><div><a class="logo" href="index.html" style="color:#fff;padding:0">' + MARK + '<span>THE TAPPERZ</span></a><p>NFC + QR Google review cards for local businesses in Chandigarh, Mohali and Kharar.</p></div>' +
    '<div><h4>Shop</h4><a href="product.html">Google Review Card</a><a href="cart.html">Cart</a><a href="track.html">Track order</a><a href="track.html#support">Service &amp; support</a></div>' +
    '<div><h4>Policies</h4><a href="policies.html#privacy">Privacy policy</a><a href="policies.html#terms">Terms of service</a><a href="policies.html#warranty">Refund, replacement &amp; warranty</a><a href="policies.html#shipping">Shipping</a></div>' +
    '<div><h4>Contact</h4><a href="https://wa.me/' + CONFIG.whatsapp + '" target="_blank" rel="noopener">WhatsApp +91 62830 12740</a><a href="https://instagram.com/' + CONFIG.instagram + '" target="_blank" rel="noopener">Instagram @' + CONFIG.instagram + '</a>' +
    (CONFIG.email ? '<a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a>' : '') + '<p>Chandigarh · Mohali · Kharar</p></div></div>' +
    '<p class="legalline">\u00A9 2026 The Tapperz. THE TAPPERZ is an independent business and is not affiliated with Google. Google and the Google logo are trademarks of Google LLC.</p></div></footer>';
  function count() { var c = Cart.get(), el = $('#cc'); if (el) el.textContent = c ? c.qty : 0; }
  count();
  var burger = $('#burger'), menu = $('#menu');
  if (burger) burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
  if (CONFIG.gaId) { var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.gaId; document.head.appendChild(s); window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', CONFIG.gaId, { anonymize_ip: true }); }

  /* scroll reveal */
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: 0.08 });
    $$('.card, .shots, .show, .cta').forEach(function (el) { el.classList.add('rv'); ro.observe(el); });
  }

  /* ---------- customisation fields (product + cart pages) ---------- */
  function custHTML(id) {
    return '<div><label for="' + id + 'biz">Business name for your card</label><input id="' + id + 'biz" maxlength="80" placeholder="e.g. Brew Street Caf\u00E9" autocomplete="organization"></div>' +
      '<div><label for="' + id + 'link">Google review link (optional)</label><input id="' + id + 'link" type="url" maxlength="300" placeholder="https://"><p class="note">Don\u2019t have it? Leave it blank and we will help you find it.</p></div>' +
      '<div><label for="' + id + 'notes">Notes (optional)</label><textarea id="' + id + 'notes" maxlength="300" placeholder="Number of outlets, special instructions"></textarea></div>';
  }
  function custRead(id) { return { biz: clean($('#' + id + 'biz').value, 80), link: clean($('#' + id + 'link').value, 300), notes: clean($('#' + id + 'notes').value, 300) }; }
  function custFill(id, c) { if (!c) return; $('#' + id + 'biz').value = c.biz || ''; $('#' + id + 'link').value = c.link || ''; $('#' + id + 'notes').value = c.notes || ''; }

  /* ---------- HOME ---------- */
  if (page === 'home') {
    var mock = $('#mock'), card = mock && $('.mock-card', mock);
    if (card && matchMedia('(hover:hover)').matches) {
      mock.addEventListener('pointermove', function (e) { var r = mock.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.transform = 'rotateY(' + (-14 + x * 14) + 'deg) rotateX(' + (6 - y * 12) + 'deg)'; });
      mock.addEventListener('pointerleave', function () { card.style.transform = ''; });
    }
    if (TESTIMONIALS.length) {
      var box = $('#tgrid');
      TESTIMONIALS.forEach(function (t) { var d = document.createElement('div'); d.className = 'card quote'; var p = document.createElement('p'); p.textContent = '\u201C' + t.text + '\u201D'; var s = document.createElement('small'); s.textContent = t.name + (t.business ? ', ' + t.business : ''); d.appendChild(p); d.appendChild(s); box.appendChild(d); });
      $('#testimonials').hidden = false;
    }
    if (window.fetch) fetch('assets/demo.mp4', { method: 'HEAD' }).then(function (r) { if (r.ok) $('#demo').hidden = false; }, function () {});
  }

  /* ---------- PRODUCT ---------- */
  if (page === 'product') {
    var big = $('#big');
    $$('.th button').forEach(function (b) { b.addEventListener('click', function () { big.src = b.getAttribute('data-src'); big.alt = b.getAttribute('data-alt'); $$('.th button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }); });
    $('#cust').innerHTML = custHTML('p-');
    custFill('p-', Cart.get());
    var q = $('#pq');
    $('#qm').addEventListener('click', function () { q.textContent = Math.max(1, +q.textContent - 1); });
    $('#qp').addEventListener('click', function () { q.textContent = Math.min(500, +q.textContent + 1); });
    function addToCart() {
      var c = custRead('p-'), pe = $('#perr');
      if (!validUrl(c.link)) { pe.textContent = 'Please enter a valid link starting with https://'; return false; }
      pe.textContent = '';
      var cur = Cart.get(); c.qty = Math.min(500, (cur ? cur.qty : 0) + (+q.textContent)); Cart.set(c); return true;
    }
    $('#add').addEventListener('click', function () { if (addToCart()) { var b = $('#add'); b.textContent = 'Added \u2713 View cart'; b.onclick = function () { location.href = 'cart.html'; }; } });
    $('#buy').addEventListener('click', function () { if (addToCart()) location.href = 'cart.html#checkout'; });
  }

  /* ---------- CART + CHECKOUT ---------- */
  if (page === 'cart') {
    var root = $('#cartroot');
    var statuses = ['Order placed'];
    function money() {
      var c = Cart.get(), sub = c.qty * CONFIG.price, sh = CONFIG.shipping;
      return { sub: sub, shText: sh == null ? 'Confirmed on WhatsApp' : (sh === 0 ? 'Free' : inr(sh)), total: sub + (sh || 0), pending: sh == null };
    }
    function renderSum() {
      var c = Cart.get(); if (!c) return; var m = money();
      $('#s-sub').textContent = inr(m.sub); $('#s-ship').textContent = m.shText;
      $('#s-tot').textContent = inr(m.total) + (m.pending ? ' + shipping' : '');
      $('#cq').textContent = c.qty; $('#s-n').textContent = c.qty;
    }
    function draw() {
      var c = Cart.get();
      if (!c) { root.innerHTML = '<div class="empty card"><h2>Your cart is empty</h2><p>Add the GOOGLE REVIEW CARD (NFC+QR) to get started.</p><div class="row-btns" style="justify-content:center"><a class="btn btn-p" href="product.html">Shop Now</a></div></div>'; return; }
      root.innerHTML = '<div class="cl"><div class="g">' +
        '<div class="card"><div class="item"><img src="assets/product-1-sm.webp" alt="GOOGLE REVIEW CARD (NFC+QR)" width="84" height="112"><div><h3>GOOGLE REVIEW CARD (NFC+QR)</h3><p>' + inr(CONFIG.price) + ' each \u00B7 5 years \u00B7 stand not included</p>' +
        '<div style="display:flex;align-items:center;margin-top:.6rem"><div class="qty"><button id="cm" aria-label="Decrease quantity">\u2212</button><span id="cq">' + c.qty + '</span><button id="cp" aria-label="Increase quantity">+</button></div><button class="link-btn" id="rm">Remove</button></div></div></div></div>' +
        '<div class="card f"><h3>Customise your card</h3>' + custHTML('c-') + '</div>' +
        '<form class="card f" id="checkout" novalidate><h3 id="checkout-h">Delivery details</h3>' +
        '<div class="two"><div><label for="k-name">Full name</label><input id="k-name" maxlength="80" autocomplete="name" required></div><div><label for="k-phone">Mobile / WhatsApp number</label><input id="k-phone" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" required></div></div>' +
        '<div><label for="k-email">Email (optional)</label><input id="k-email" type="email" maxlength="120" autocomplete="email"></div>' +
        '<div><label for="k-addr">Delivery address</label><textarea id="k-addr" maxlength="300" autocomplete="street-address" required></textarea></div>' +
        '<div class="two"><div><label for="k-city">City</label><input id="k-city" maxlength="60" autocomplete="address-level2" required></div><div><label for="k-pin">PIN code</label><input id="k-pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" required></div></div>' +
        '<div><label for="k-pay">Payment</label><select id="k-pay"><option>Pay by UPI (we send details on WhatsApp)</option><option>Discuss on WhatsApp</option></select><p class="note">Online card payment is not enabled yet. We confirm delivery charges, delivery time and payment on WhatsApp before you pay.</p></div>' +
        '<p class="err" id="kerr" role="alert"></p><button class="btn btn-p btn-b" type="submit">Place order</button></form></div>' +
        '<aside class="card sum"><h3>Order summary</h3><dl><div><dt>Items (<span id="s-n"></span>)</dt><dd id="s-sub"></dd></div><div><dt>Shipping</dt><dd id="s-ship"></dd></div><div class="tot"><dt>Payable</dt><dd id="s-tot"></dd></div></dl><p class="note">Stand is not included. 5-year validity, one-time payment.</p></aside></div>';
      custFill('c-', c); renderSum();
      ['biz', 'link', 'notes'].forEach(function (k) { $('#c-' + k).addEventListener('input', function () { var cur = Cart.get(); var v = custRead('c-'); cur.biz = v.biz; cur.link = v.link; cur.notes = v.notes; Cart.set(cur); }); });
      $('#cm').addEventListener('click', function () { var cur = Cart.get(); cur.qty = Math.max(1, cur.qty - 1); Cart.set(cur); renderSum(); });
      $('#cp').addEventListener('click', function () { var cur = Cart.get(); cur.qty = Math.min(500, cur.qty + 1); Cart.set(cur); renderSum(); });
      $('#rm').addEventListener('click', function () { Cart.clear(); draw(); });
      $('#checkout').addEventListener('submit', place);
      if (location.hash === '#checkout') $('#checkout-h').scrollIntoView();
    }
    function place(e) {
      e.preventDefault();
      var c = Cart.get(), err = $('#kerr'), v = custRead('c-');
      var d = { name: clean($('#k-name').value, 80), phone: validPhone($('#k-phone').value), email: clean($('#k-email').value, 120), addr: clean($('#k-addr').value, 300), city: clean($('#k-city').value, 60), pin: $('#k-pin').value.trim(), pay: $('#k-pay').value };
      if (!v.biz) { err.textContent = 'Please enter the business name for your card.'; $('#c-biz').focus(); return; }
      if (!validUrl(v.link)) { err.textContent = 'The Google review link must start with https://'; $('#c-link').focus(); return; }
      if (d.name.length < 2) { err.textContent = 'Please enter your full name.'; $('#k-name').focus(); return; }
      if (!d.phone) { err.textContent = 'Please enter a valid 10-digit mobile number.'; $('#k-phone').focus(); return; }
      if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { err.textContent = 'Please enter a valid email address.'; $('#k-email').focus(); return; }
      if (d.addr.length < 8 || !d.city) { err.textContent = 'Please enter your full delivery address and city.'; $('#k-addr').focus(); return; }
      if (!/^[1-9][0-9]{5}$/.test(d.pin)) { err.textContent = 'Please enter a valid 6-digit PIN code.'; $('#k-pin').focus(); return; }
      err.textContent = '';
      var rnd = new Uint32Array(1); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(rnd) : (rnd[0] = Math.random() * 4294967295);
      var t = new Date(), id = 'TPZ-' + String(t.getFullYear()).slice(2) + ('0' + (t.getMonth() + 1)).slice(-2) + ('0' + t.getDate()).slice(-2) + '-' + (1000 + rnd[0] % 9000);
      var m = money();
      var o = { id: id, at: t.toISOString(), qty: c.qty, sub: m.sub, ship: m.shText, total: m.total, pending: m.pending, biz: v.biz, link: v.link, notes: v.notes, name: d.name, phone: d.phone, email: d.email, addr: d.addr, city: d.city, pin: d.pin, pay: d.pay, status: 0 };
      var all = store.get('tpz_orders', []); all.push(o); store.set('tpz_orders', all);
      var msg = 'Hello THE TAPPERZ, I have placed an order.\n\nOrder ID: ' + id + '\nProduct: GOOGLE REVIEW CARD (NFC+QR) x ' + o.qty + '\nSubtotal: ' + inr(o.sub) + '\nShipping: ' + o.ship + '\nPayable: ' + inr(o.total) + (o.pending ? ' + shipping' : '') +
        '\n\nName: ' + o.name + '\nPhone: ' + o.phone + (o.email ? '\nEmail: ' + o.email : '') + '\nBusiness: ' + o.biz + (o.link ? '\nGoogle review link: ' + o.link : '') + '\nAddress: ' + o.addr + ', ' + o.city + ' - ' + o.pin + '\nPayment: ' + o.pay + (o.notes ? '\nNotes: ' + o.notes : '');
      Cart.clear();
      root.innerHTML = '<div class="done" style="margin:1.5rem 0 4rem"><span class="badge">Order received</span><h2 style="margin-top:.8rem">Thank you, ' + '<span id="tn"></span>.</h2><p style="margin-top:.6rem">Your order ID is</p><p class="oid">' + id + '</p>' +
        '<p style="margin-top:1rem"><b>One last step:</b> send this order to us on WhatsApp so we can confirm delivery charges, payment and your card details. Your order is not confirmed until we reply.</p>' +
        '<div class="row-btns"><a class="btn btn-p" id="sendwa" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn btn-o" href="track.html">Track order</a></div></div>';
      $('#tn').textContent = o.name.split(' ')[0]; $('#sendwa').href = wa(msg);
      window.scrollTo(0, 0);
    }
    draw();
  }

  /* ---------- TRACK + SUPPORT ---------- */
  if (page === 'track') {
    var steps = ['Order placed', 'Confirmed by us', 'Card set up', 'Dispatched', 'Delivered'];
    $('#trackform').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = clean($('#t-id').value, 30).toUpperCase(), ph = validPhone($('#t-phone').value), out = $('#tout');
      if (!id || !ph) { out.innerHTML = ''; $('#terr').textContent = 'Enter your order ID and a valid 10-digit mobile number.'; return; }
      $('#terr').textContent = '';
      var o = store.get('tpz_orders', []).filter(function (x) { return x.id === id && x.phone === ph; })[0];
      if (!o) { out.innerHTML = '<div class="card" style="margin-top:1rem"><h3>We couldn\u2019t find that order on this device</h3><p>Orders are confirmed and updated on WhatsApp. Send us your order ID and we will share the latest status.</p><div class="row-btns"><a class="btn btn-p" id="twa" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div>'; $('#twa').href = wa('Hello THE TAPPERZ, please share the status of my order ' + id + '.'); return; }
      out.innerHTML = '<div class="card" style="margin-top:1rem"><span class="badge">' + o.id + '</span><h3 style="margin-top:.7rem">' + steps[o.status] + '</h3><p>Placed on ' + new Date(o.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + '. Latest updates are sent on WhatsApp.</p><ul class="tl">' +
        steps.map(function (s, i) { return '<li class="' + (i <= o.status ? 'on' : '') + '"><i></i>' + s + '</li>'; }).join('') + '</ul></div>';
    });
    $('#svcform').addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { n: clean($('#s-name').value, 80), p: validPhone($('#s-phone').value), b: clean($('#s-biz').value, 80), c: clean($('#s-city').value, 60), i: $('#s-issue').value, m: clean($('#s-msg').value, 500) }, er = $('#serr');
      if (!d.n || !d.b || !d.c || !d.i) { er.textContent = 'Please fill in all the required fields.'; return; }
      if (!d.p) { er.textContent = 'Please enter a valid 10-digit mobile number.'; return; }
      er.textContent = '';
      var msg = 'Hello THE TAPPERZ, I need support with my review card.\n\nName: ' + d.n + '\nPhone: ' + d.p + '\nBusiness: ' + d.b + '\nCity: ' + d.c + '\nProblem: ' + d.i + (d.m ? '\nDetails: ' + d.m : '');
      var a = $('#swa'); a.href = wa(msg); $('#sres').hidden = false; a.focus();
    });
  }
})();
