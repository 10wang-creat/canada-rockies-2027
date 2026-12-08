(function () {
  var nav = document.querySelector('nav');
  function setNavH() { if (nav) document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px'); }
  setNavH(); window.addEventListener('resize', setNavH);

  // close the menu after tapping a link or tapping outside
  var menu = document.getElementById('navMenu');
  if (menu) {
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('active'); });
    document.addEventListener('click', function (e) { if (nav && !nav.contains(e.target)) menu.classList.remove('active'); });
  }

  // table cells get their column name, used by the stacked mobile layout
  document.querySelectorAll('.trail-table').forEach(function (t) {
    var heads = [].map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    t.querySelectorAll('tbody tr').forEach(function (tr) {
      [].forEach.call(tr.children, function (td, i) { if (i >= 2 && heads[i]) td.setAttribute('data-label', heads[i]); });
    });
  });

  // day jump bar on the itinerary page
  var cards = document.querySelectorAll('.day-card');
  if (cards.length > 3) {
    var bar = document.createElement('div'); bar.className = 'day-jump'; bar.setAttribute('aria-label', '跳到某一天');
    var links = [];
    cards.forEach(function (c, i) {
      c.id = 'day' + (i + 1);
      var a = document.createElement('a'); a.href = '#day' + (i + 1); a.textContent = 'D' + (i + 1);
      bar.appendChild(a); links.push(a);
    });
    var header = document.querySelector('.page-header');
    (header || nav).insertAdjacentElement('afterend', bar);
    var cur = -1;
    function mark() {
      var line = (nav ? nav.offsetHeight : 60) + bar.offsetHeight + 30, k = 0;
      cards.forEach(function (c, i) { if (c.getBoundingClientRect().top <= line) k = i; });
      if (k === cur) return; cur = k;
      links.forEach(function (a, i) { a.classList.toggle('on', i === k); });
      var a = links[k]; bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
    }
    window.addEventListener('scroll', mark, { passive: true }); mark();
    if (location.hash && document.querySelector(location.hash)) setTimeout(function () { document.querySelector(location.hash).scrollIntoView(); }, 50);
  }

  // phone numbers in the emergency card become tappable
  document.querySelectorAll('.emergency-card .e-value, .emergency-card .e-sub').forEach(function (el) {
    el.innerHTML = el.innerHTML.replace(/(\d{3})-(\d{3})-(\d{4})/g, '<a href="tel:+1$1$2$3">$&</a>').replace(/(^|[^\d>])(911)(?!\d)/g, '$1<a href="tel:911">911</a>');
  });

  // back to top
  var top = document.createElement('button'); top.className = 'to-top'; top.type = 'button'; top.setAttribute('aria-label', '回到頂端'); top.textContent = '↑';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(top);
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 700); }, { passive: true });
})();
