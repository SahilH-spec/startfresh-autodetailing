/* Start Fresh · shared page script (menu, year, phone booking bar). */
(function () {
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('mnav');
  if (btn && menu) {
    var close = function () { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); };
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  document.querySelectorAll('[data-yr]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Phones: show a Book Now bar once the hero is scrolled past, and hide it over the booking section.
  var bar = document.getElementById('mbar'), hero = document.querySelector('.hero'), book = document.getElementById('book');
  if (bar && hero && 'IntersectionObserver' in window) {
    document.body.classList.add('has-mbar');
    var heroIn = true, bookIn = false;
    var update = function () {
      var show = !heroIn && !bookIn;
      bar.classList.toggle('show', show);
      bar.setAttribute('aria-hidden', show ? 'false' : 'true');
      bar.querySelectorAll('a').forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    };
    new IntersectionObserver(function (es) { heroIn = es[0].isIntersecting; update(); }).observe(hero);
    if (book) new IntersectionObserver(function (es) { bookIn = es[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(book);
  }

  // Google Ads conversions: Book Now clicks and call/text taps, on every page.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    var h = a.getAttribute('href') || '';
    var label = /book\.squareup\.com/.test(h) ? 'AW-18594382150/Ne-BCPCP7b4dEMaCv6JF'
              : /^(tel|sms):/i.test(h) ? 'AW-18594382150/BNhWCO2P7b4dEMaCv6JF' : null;
    if (label) window.gtag('event', 'conversion', { send_to: label });
  });
})();
