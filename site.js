/* Arhaan Agencies – shared script for every page. */

/* ---- Your contact details: edit here once, every page updates ---- */
var SITE = {
  phone: '8096202268',                        // used only for the WhatsApp button; the number is never shown
  email: 'arhaanagencies21@gmail.com',
  city: '',                                   // e.g. 'Lucknow, Uttar Pradesh'
  hours: 'Monday to Saturday, 10 am to 7 pm',
  erpUrl: 'https://arhaanagencies.com/portal.html',
  orderUrl: 'https://arhaanagencies.com/dairy.html',  // your online ordering page
  swaadUrl: 'https://swaad.arhaanagencies.com/'                   // address of the Swaad POS website
};

{
  var page = document.body.getAttribute('data-page') || 'home';
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var ph = String(SITE.phone || '').replace(/\D/g, '').slice(-10);
  var WA = {
    home: 'Hello Arhaan Agencies, I would like to know more.',
    consultancy: 'Hello Arhaan Agencies, I would like to discuss listing my product.',
    distribution: 'Hello Arhaan Agencies, I would like to know about distribution.',
    software: 'Hello Arhaan Agencies, I would like a demo of your software.'
  };

  /* online ordering links */
  document.querySelectorAll('[data-order]').forEach(function (a) { if (SITE.orderUrl) a.href = SITE.orderUrl; });

  /* Swaad POS links */
  document.querySelectorAll('[data-swaad]').forEach(function (a) { if (SITE.swaadUrl) a.href = SITE.swaadUrl; });

  /* direct contact block */
  document.querySelectorAll('[data-direct]').forEach(function (el) {
    var h = '';
    if (ph) {
      h += '<div><small>WhatsApp</small><a href="https://wa.me/91' + ph + '?text=' + encodeURIComponent(WA[page] || WA.home) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></div>';
    }
    if (SITE.email) h += '<div><small>Email</small><a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a></div>';
    if (SITE.city) h += '<div><small>Office</small><span>' + esc(SITE.city) + '</span></div>';
    if (SITE.hours) h += '<div><small>Hours</small><span>' + esc(SITE.hours) + '</span></div>';
    el.innerHTML = h;
  });

  /* footer */
  var foot = document.getElementById('foot');
  if (foot) {
    foot.innerHTML =
      '<div class="wrap"><div class="cols">' +
        '<div><a class="brand" href="index.html"><img src="logo.png" alt="">Arhaan Agencies</a>' +
        '<p>Product listing consultancy, FMCG distribution and Swaad POS restaurant software' + (SITE.city ? ', from ' + esc(SITE.city) : '') + '.</p></div>' +
        '<div><h4>Consultancy</h4><a href="consultancy.html#channels">Where we list</a><a href="consultancy.html#process">How it works</a><a href="consultancy.html#contact">Discuss a product</a></div>' +
        '<div><h4>Distribution</h4><a href="distribution.html#brands">Brand partners</a><a href="' + esc(SITE.orderUrl) + '">Order online</a><a href="' + esc(SITE.erpUrl) + '">Arhaan Connect login</a></div>' +
        '<div><h4>Swaad POS</h4><a href="' + esc(SITE.swaadUrl) + '">Visit the website</a><a href="https://wa.me/918096202268?text=' + encodeURIComponent('Hello, I want a free trial of Swaad POS') + '" target="_blank" rel="noopener">Free trial on WhatsApp</a></div>' +
      '</div><div class="legal">© ' + new Date().getFullYear() + ' Arhaan Agencies. ' +
        'Arhaan Agencies is an independent consultancy and distributor. We are not part of, or authorised to represent, the Canteen Stores Department, Kendriya Police Kalyan Bhandar, PAC canteens, the Ministry of Defence, the Ministry of Home Affairs or any government department. Listing and tender decisions are made only by the buyer. Brand names belong to their respective owners.' +
      '</div></div>';
  }

  /* enquiry form */
  var f = document.getElementById('enq');
  if (f) {
    var m = document.getElementById('enqMsg'), b = f.querySelector('button[type=submit]');
    var say = function (cls, html) { m.className = 'msg ' + cls; m.innerHTML = html; };
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = {};
      [].forEach.call(f.elements, function (el) { if (el.name) v[el.name] = el.value.trim(); });
      v.source = 'WEBSITE-' + page.toUpperCase();
      if (v.website) return;                                     // spam trap
      if ((v.name || '').length < 2) return say('bad', 'Please enter your name.');
      if (!/^[6-9]\d{9}$/.test(String(v.phone || '').replace(/\D/g, '').slice(-10))) return say('bad', 'Please enter a valid 10-digit mobile number.');
      var mailFallback = 'Could not send just now. Please email <a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>.';
      if (!/^https?:\/\//.test(window.ARHAAN_API_URL || '')) return say('bad', mailFallback);
      b.disabled = true; b.textContent = 'Sending…'; say('', '');
      fetch(window.ARHAAN_API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'submitEnquiry', args: [v] }), credentials: 'omit', redirect: 'follow' })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (r.error) say('bad', esc(r.error));
          else { say('ok', esc((r.result && r.result.message) || 'Thank you. We will call you within one working day.')); f.reset(); }
        })
        .catch(function () { say('bad', mailFallback); })
        .then(function () { b.disabled = false; b.textContent = 'Send enquiry'; });
    });
  }
}
