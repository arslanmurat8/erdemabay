(function () {
  function watch(img, host) {
    function ok() { host.classList.add('is-loaded'); }
    function fail() { host.classList.add('is-failed'); }
    if (img.complete) { (img.naturalWidth > 0 ? ok : fail)(); return; }
    img.addEventListener('load', ok);
    img.addEventListener('error', fail);
  }
  document.querySelectorAll('.photo, .logo, .hero-visual, .barber-icon').forEach(function (host) {
    var img = host.tagName === 'IMG' ? host : host.querySelector(host.classList.contains('hero-visual') ? '.hero-character' : 'img');
    if (img) watch(img, host);
  });

  // Instagram reels: dokununca resmi Instagram gömmesi yüklenir (sayfa hızlı kalır).
  var embedLoading = false;
  function processEmbeds() {
    if (window.instgrm && window.instgrm.Embeds) { window.instgrm.Embeds.process(); return; }
    if (embedLoading) return;
    embedLoading = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.instagram.com/embed.js';
    s.onload = function () { if (window.instgrm) window.instgrm.Embeds.process(); };
    document.body.appendChild(s);
  }
  document.querySelectorAll('.reel[data-reel]').forEach(function (box) {
    var btn = box.querySelector('.reel-card');
    var v = (box.getAttribute('data-reel') || '').trim();
    var m = v.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/);
    var code = m ? m[1] : v;
    if (!btn || !code) return;
    btn.addEventListener('click', function () {
      var url = 'https://www.instagram.com/reel/' + code + '/';
      var bq = document.createElement('blockquote');
      bq.className = 'instagram-media';
      bq.setAttribute('data-instgrm-permalink', url);
      bq.setAttribute('data-instgrm-version', '14');
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = "Instagram'da izle";
      bq.appendChild(a);
      box.textContent = '';
      box.appendChild(bq);
      box.classList.add('is-ready');
      processEmbeds();
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Kaydırınca belirme
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.eyebrow, .section h2, .sub, .services li, .reel, .photo, .contact-btn, .works-link').forEach(function (el, i) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Sabit WhatsApp butonu + okuma çubuğu
  var fab = document.querySelector('.fab');
  var header = document.querySelector('.site-header');
  var contact = document.getElementById('iletisim');
  var contactVisible = false;
  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { contactVisible = en[0].isIntersecting; update(); }).observe(contact);
  }
  var ticking = false;
  function update() {
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.style.setProperty('--p', max > 0 ? Math.min(y / max, 1).toFixed(3) : 0);
    if (fab) fab.classList.toggle('show', y > 420 && !contactVisible);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
