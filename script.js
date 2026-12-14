/* Contact details. whatsapp is digits only with the country code. */
var CONTACT = { whatsapp: "916283012740", instagram: "the.tapperz" };

(function () {
  var form = document.getElementById('enquiry');
  var err = document.getElementById('form-error');
  var result = document.getElementById('result');
  var text = document.getElementById('result-text');
  var wa = document.getElementById('wa-link');
  var copyBtn = document.getElementById('copy-btn');
  var copyStatus = document.getElementById('copy-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var biz = form.elements.business.value.trim();
    var city = form.elements.city.value;
    var msg = form.elements.message.value.trim();
    if (!name || !biz || !city) {
      err.textContent = 'Please add your name, business name and city.';
      return;
    }
    err.textContent = '';
    var body = 'Hello THE TAPPERZ, I would like to know more about your NFC Google review cards.\n\n' +
      'Name: ' + name + '\nBusiness: ' + biz + '\nCity: ' + city + (msg ? '\nDetails: ' + msg : '');
    text.value = body;
    wa.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(body);
    copyStatus.textContent = '';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  copyBtn.addEventListener('click', function () {
    function fallback() {
      text.focus();
      text.select();
      copyStatus.textContent = 'Message selected. Use your keyboard or menu to copy it.';
    }
    try {
      navigator.clipboard.writeText(text.value).then(function () {
        copyStatus.textContent = 'Copied.';
      }, fallback);
    } catch (x) { fallback(); }
  });

  /* Hide the bottom bar while the contact section is on screen. */
  var dock = document.getElementById('dock');
  var contact = document.getElementById('contact');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      dock.classList.toggle('gone', entries[0].isIntersecting);
    }, { threshold: 0.25 }).observe(contact);
  }
})();
