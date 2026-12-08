// Homepage behaviour: nav background, mobile menu, section highlight in the
// nav, off-site links in new tabs, and playing only the videos on screen.
(function () {
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var nav = document.getElementById('topnav');
  var toggle = nav.querySelector('.navtoggle');
  var links = nav.querySelectorAll('.navlinks a');

  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  each(links, function (a) { a.addEventListener('click', function () { setOpen(false); }); });

  each(document.querySelectorAll('a[href^="http"]'), function (a) {
    if (a.hostname !== window.location.hostname) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  // the hero counts as "About Me"; each section as the heading it starts with.
  // The active link is the last region whose top has passed the middle of the
  // screen, or the last one once the page is scrolled to the bottom.
  var regions = [];
  each(links, function (a) {
    var target = document.getElementById(a.getAttribute('href').slice(1));
    var region = target && target.closest('.hero, .section');
    if (region) regions.push({ el: region, link: a });
  });
  var current = null;
  function spy() {
    var line = window.innerHeight * 0.45;
    var pick = regions[0];
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    each(regions, function (r) {
      if (atBottom || r.el.getBoundingClientRect().top <= line) pick = r;
    });
    if (!pick || pick === current) return;
    if (current) current.link.classList.remove('active');
    pick.link.classList.add('active');
    current = pick;
  }
  spy();
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);

  if (!('IntersectionObserver' in window)) return;

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var player = new IntersectionObserver(function (entries) {
    each(entries, function (entry) {
      var video = entry.target;
      if (entry.isIntersecting && !still) {
        var started = video.play();
        if (started && started.catch) started.catch(function () {});
      } else {
        video.pause();
      }
    });
  }, { rootMargin: '200px 0px' });
  each(document.querySelectorAll('video[autoplay]'), function (video) { player.observe(video); });
})();
