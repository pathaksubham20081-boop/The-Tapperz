/* Contact details. whatsapp is digits only with the country code. */
var CONTACT = { whatsapp: "916283012740", instagram: "the.tapperz" };
var PRICE = 999;

(function () {
  function val(f, n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }

  var builders = {
    order: function (f) {
      var qty = Math.max(1, parseInt(val(f, 'qty'), 10) || 1);
      return {
        need: ['name', 'phone', 'business', 'city', 'address', 'pay'],
        text: 'Hello THE TAPPERZ, I would like to order GOOGLE REVIEW CARD (NFC+QR).\n\n' +
          'Name: ' + val(f, 'name') + '\nPhone: ' + val(f, 'phone') + '\nBusiness: ' + val(f, 'business') +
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
