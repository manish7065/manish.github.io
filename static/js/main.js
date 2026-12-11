(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var menuButton = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }

  function closeMenu(returnFocus) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mobileNav.hidden = true;
    header.classList.remove('menu-active');
    document.body.classList.remove('menu-open');
    if (returnFocus) menuButton.focus();
  }

  function openMenu() {
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    mobileNav.hidden = false;
    header.classList.add('menu-active');
    document.body.classList.add('menu-open');
    mobileNav.querySelector('a').focus();
  }

  menuButton.addEventListener('click', function () {
    if (menuButton.getAttribute('aria-expanded') === 'true') closeMenu(false);
    else openMenu();
  });

  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { closeMenu(false); });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(false);
  });

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  var revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  var navLinks = document.querySelectorAll('.desktop-nav a');
  var sections = document.querySelectorAll('main section[id]:not(#home)');
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var isCurrent = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  document.getElementById('current-year').textContent = new Date().getFullYear();
}());
