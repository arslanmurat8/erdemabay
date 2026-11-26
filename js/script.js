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

  // Instagram reels: data-reel alanına reel bağlantısını veya kodunu yazın.
  document.querySelectorAll('.reel').forEach(function (box) {
    var v = (box.getAttribute('data-reel') || '').trim();
    if (!v) return;
    var m = v.match(/\/(?:reels?|p)\/([A-Za-z0-9_-]+)/);
    var code = m ? m[1] : v;
    var f = document.createElement('iframe');
    f.src = 'https://www.instagram.com/reel/' + code + '/embed';
    f.title = 'Erdem Abay Instagram reel';
    f.loading = 'lazy';
    f.allowFullscreen = true;
    f.setAttribute('scrolling', 'no');
    box.appendChild(f);
    box.classList.add('is-ready');
  });
})();
