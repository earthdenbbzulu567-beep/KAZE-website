/* KAZE Traders marketing site — UX + SEO helpers */
(function () {
  'use strict';

  var PAGES = [
    { title: 'Home', url: 'index.html', keywords: 'home start desk shop' },
    { title: 'Features', url: 'features.html', keywords: 'stock sales till books reports modules' },
    { title: 'Pricing', url: 'pricing.html', keywords: 'price package plan cost kwacha free' },
    { title: 'Contact', url: 'contact.html', keywords: 'contact email support help whatsapp' },
    { title: 'FAQ', url: 'faq.html', keywords: 'faq questions answers help' },
    { title: 'About', url: 'about.html', keywords: 'about company story ephraim' },
    { title: 'Services', url: 'services.html', keywords: 'services onboarding support' },
    { title: 'Apps', url: 'apps.html', keywords: 'app access phone tablet browser' },
    { title: 'Product tour', url: 'screenshots.html', keywords: 'screenshots product tour demo' },
    { title: 'Legal', url: 'legal.html', keywords: 'licence license terms legal' },
    { title: 'Sitemap', url: 'sitemap.html', keywords: 'sitemap index pages' }
  ];

  // Year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile nav
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav
  var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (!path) path = 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path) a.classList.add('active');
  });

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // FAQ
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (i) {
        i.classList.remove('open');
        var b = i.querySelector('button');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Contact form → mailto
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      var email = (form.querySelector('[name="email"]') || {}).value || '';
      var topic = (form.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (form.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !email.trim() || !message.trim()) {
        alert('Please fill in your name, email, and message.');
        return;
      }
      var subject = encodeURIComponent('KAZE website — ' + topic);
      var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message);
      window.location.href = 'mailto:hello@kazetraders.com?subject=' + subject + '&body=' + body;
    });
  }

  // Newsletter (mailto list request — no backend)
  var news = document.querySelector('#newsletter-form');
  if (news) {
    news.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = (news.querySelector('[name="email"]') || {}).value || '';
      if (!em.trim()) return;
      window.location.href =
        'mailto:hello@kazetraders.com?subject=' +
        encodeURIComponent('KAZE product updates signup') +
        '&body=' +
        encodeURIComponent('Please add this email to product updates:\n' + em);
    });
  }

  // WhatsApp float
  if (!document.querySelector('.whatsapp-float')) {
    var wa = document.createElement('a');
    wa.href = 'https://wa.me/260970000000';
    wa.className = 'whatsapp-float';
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    wa.setAttribute('aria-label', 'Chat on WhatsApp');
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11 11 0 004.1 17.3L3 21l3.8-1A11 11 0 0020.5 3.5zm-8.6 17a9.1 9.1 0 01-4.6-1.3l-.3-.2-2.7.7.7-2.7-.2-.3a9.1 9.1 0 1112.2 0 9 9 0 01-5.1 3.5zM17 14.3c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.9 1-.3.2-.6.1a7.4 7.4 0 01-2.2-1.4 8.2 8.2 0 01-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5a.5.5 0 000-.5c0-.1-.6-1.5-.8-2s-.4-.5-.6-.5h-.5a1 1 0 00-.7.3 2.9 2.9 0 00-.9 2.2 5 5 0 001.1 2.7 11.5 11.5 0 004.4 3.9 5.2 5.2 0 002.3.7 2.2 2.2 0 001.9-.8 1.8 1.8 0 00.4-1.2c0-.2 0-.3-.1-.4z"/></svg>';
    document.body.appendChild(wa);
  }

  // Back to top
  var back = document.createElement('button');
  back.type = 'button';
  back.className = 'back-top';
  back.setAttribute('aria-label', 'Back to top');
  back.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(back);
  back.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Reading progress
  var bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    back.classList.toggle('show', y > 400);
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = max > 0 ? ((y / max) * 100).toFixed(2) + '%' : '0%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Cookie consent
  if (!localStorage.getItem('kaze_cookie_ok')) {
    var barC = document.createElement('div');
    barC.className = 'cookie-bar';
    barC.setAttribute('role', 'dialog');
    barC.setAttribute('aria-label', 'Cookie notice');
    barC.innerHTML =
      '<div class="cookie-inner">' +
      '<p>We use essential cookies so the site works, and optional analytics only if you allow them. See <a href="legal.html">Legal</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn btn-secondary" data-cookie="essential">Essential only</button>' +
      '<button type="button" class="btn btn-primary" data-cookie="all">Accept all</button>' +
      '</div></div>';
    document.body.appendChild(barC);
    requestAnimationFrame(function () { barC.classList.add('show'); });
    barC.addEventListener('click', function (e) {
      var t = e.target.closest('[data-cookie]');
      if (!t) return;
      localStorage.setItem('kaze_cookie_ok', t.getAttribute('data-cookie'));
      barC.classList.remove('show');
      setTimeout(function () { barC.remove(); }, 400);
    });
  }

  // Site search UI in nav
  var navInner = document.querySelector('.nav-inner');
  if (navInner && !document.querySelector('.site-search-wrap')) {
    var wrap = document.createElement('div');
    wrap.className = 'site-search-wrap';
    wrap.innerHTML =
      '<svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>' +
      '<label class="sr-only" for="site-search">Search site</label>' +
      '<input id="site-search" type="search" placeholder="Search pages…" autocomplete="off" aria-autocomplete="list" aria-controls="site-search-results">' +
      '<div class="site-search-results" id="site-search-results" role="listbox"></div>';
    var cta = navInner.querySelector('.nav-cta');
    if (cta) navInner.insertBefore(wrap, cta);
    else navInner.appendChild(wrap);

    var input = wrap.querySelector('input');
    var results = wrap.querySelector('.site-search-results');

    function render(q) {
      q = (q || '').trim().toLowerCase();
      if (!q) {
        results.classList.remove('open');
        results.innerHTML = '';
        return;
      }
      var hits = PAGES.filter(function (p) {
        return (p.title + ' ' + p.keywords + ' ' + p.url).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
      if (!hits.length) {
        results.innerHTML = '<div class="empty">No pages match “' + q.replace(/</g, '') + '”</div>';
      } else {
        results.innerHTML = hits.map(function (p) {
          return '<a href="' + p.url + '" role="option">' + p.title + '</a>';
        }).join('');
      }
      results.classList.add('open');
    }
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('focus', function () { render(input.value); });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) results.classList.remove('open');
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        results.classList.remove('open');
        input.blur();
      }
    });
  }

  // Share buttons (native share + copy)
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = location.href;
      var title = document.title;
      if (navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          btn.textContent = 'Link copied';
          setTimeout(function () { btn.textContent = 'Share'; }, 2000);
        });
      }
    });
  });

})();
