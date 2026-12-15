/* Contact details. whatsapp is digits only with the country code. */
var CONTACT = { whatsapp: "916283012740", instagram: "the.tapperz" };
var PRICE = 999;
/* Optional: set a business email and it appears in the footer. Leave empty to hide. */
CONTACT.email = "";

(function () {
  function val(f, n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }

  var builders = {
    order: function (f) {
      var qty = Math.max(1, Math.min(500, parseInt(val(f, 'qty'), 10) || 1));
      var d = new Date(), ref = 'TPZ-' + String(d.getFullYear()).slice(2) + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + Math.floor(1000 + Math.random() * 9000);
      return {
        need: ['name', 'phone', 'business', 'city', 'address', 'pay'],
        text: 'Hello THE TAPPERZ, I would like to order GOOGLE REVIEW CARD (NFC+QR).\n\n' +
          'Order ref: ' + ref + '\nName: ' + val(f, 'name') + '\nPhone: ' + val(f, 'phone') + '\nBusiness: ' + val(f, 'business') +
          '\nCity: ' + val(f, 'city') + '\nDelivery address: ' + val(f, 'address') +
          '\nQuantity: ' + qty + '\nEstimated total: Rs ' + (qty * PRICE) +
          '\nPayment: ' + val(f, 'pay') +
          (val(f, 'link') ? '\nGoogle review link: ' + val(f, 'link') : '') +
          (val(f, 'message') ? '\nNotes: ' + val(f, 'message') : '')
      };
    },
    service: function (f) {
      return {
        need: ['name', 'phone', 'business', 'city', 'issue'],
        text: 'Hello THE TAPPERZ, I need support with my review card.\n\n' +
          'Name: ' + val(f, 'name') + '\nPhone: ' + val(f, 'phone') + '\nBusiness: ' + val(f, 'business') +
          '\nCity: ' + val(f, 'city') + '\nProblem: ' + val(f, 'issue') +
          (val(f, 'date') ? '\nReceived: ' + val(f, 'date') : '') +
          (val(f, 'message') ? '\nDetails: ' + val(f, 'message') : '')
      };
    }
  };

  Array.prototype.forEach.call(document.querySelectorAll('form[data-kind]'), function (form) {
    var box = form.parentNode;
    var err = form.querySelector('.form-error');
    var result = box.querySelector('.result');
    var text = result.querySelector('textarea');
    var wa = result.querySelector('.wa');
    var copyBtn = result.querySelector('.copy');
    var copyStatus = result.querySelector('.copy-status');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = builders[form.getAttribute('data-kind')](form);
      for (var i = 0; i < m.need.length; i++) {
        if (!val(form, m.need[i])) {
          err.textContent = 'Please fill in all the required fields.';
          form.elements[m.need[i]].focus();
          return;
        }
      }
      var digits = val(form, 'phone').replace(/[^0-9]/g, '').replace(/^(91|0)(?=[0-9]{10}$)/, '');
      if (!/^[6-9][0-9]{9}$/.test(digits)) {
        err.textContent = 'Please enter a valid 10-digit mobile number.';
        form.elements.phone.focus();
        return;
      }
      err.textContent = '';
      text.value = m.text;
      wa.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(m.text);
      copyStatus.textContent = '';
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    copyBtn.addEventListener('click', function () {
      function fallback() {
        text.focus(); text.select();
        copyStatus.textContent = 'Message selected. Use your keyboard or menu to copy it.';
      }
      try {
        navigator.clipboard.writeText(text.value).then(function () { copyStatus.textContent = 'Copied.'; }, fallback);
      } catch (x) { fallback(); }
    });
  });

  /* Footer email, demo video and reveal animation */
  var em = document.getElementById('email-link');
  if (CONTACT.email && em) { em.href = 'mailto:' + CONTACT.email; em.textContent = CONTACT.email; em.hidden = false; }
  var demo = document.getElementById('demo');
  if (demo && window.fetch) fetch('assets/demo.mp4', { method: 'HEAD' }).then(function (r) { if (r.ok) demo.hidden = false; }, function () {});
  document.documentElement.classList.add('js');
  var rv = document.querySelectorAll('.step, .tile, .ind, .person, .city, .qa, .product, .path, .tablewrap');
  Array.prototype.forEach.call(rv, function (el) { el.classList.add('rv'); });
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: 0.08 });
    Array.prototype.forEach.call(rv, function (el) { ro.observe(el); });
  } else { Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); }); }

  /* Live order total */
  var qty = document.getElementById('o-qty'), total = document.getElementById('o-total');
  if (qty && total) qty.addEventListener('input', function () {
    var q = Math.max(1, parseInt(qty.value, 10) || 1);
    total.textContent = '\u20B9' + (q * PRICE).toLocaleString('en-IN');
  });

  /* Product gallery */
  var shot = document.getElementById('shot');
  Array.prototype.forEach.call(document.querySelectorAll('.thumb'), function (b) {
    b.addEventListener('click', function () {
      shot.src = b.getAttribute('data-src');
      shot.alt = b.getAttribute('data-alt');
      Array.prototype.forEach.call(document.querySelectorAll('.thumb'), function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
  });

  /* Hide the bottom bar while an order, support or contact section is on screen. */
  var dock = document.getElementById('dock');
  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { seen[en.target.id] = en.isIntersecting; });
      dock.classList.toggle('gone', Object.keys(seen).some(function (k) { return seen[k]; }));
    }, { threshold: 0.2 });
    ['order', 'service', 'contact'].forEach(function (id) { io.observe(document.getElementById(id)); });
  }
})();
