/* Nnamdi Ujah — Portfolio. No dependencies. */
(function () {
  document.documentElement.classList.add('js');

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Header border once the page scrolls
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Contact form: send to Formspree without leaving the page
  var form = document.querySelector('.contact-form');
  if (form && window.fetch && window.FormData) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = 'Sending…';
      button.disabled = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          status.classList.add('is-success');
          status.textContent = 'Thanks, your message is on its way. I\'ll get back to you soon.';
        })
        .catch(function () {
          status.classList.add('is-error');
          status.textContent = 'Something went wrong. Please email me at ujah_nnamdi@yahoo.com instead.';
        })
        .then(function () { button.disabled = false; });
    });
  }

  // Project filters (projects.html)
  var filters = document.querySelectorAll('.filter');
  if (filters.length) {
    var items = document.querySelectorAll('[data-category]');
    var groups = document.querySelectorAll('[data-group]');

    var counts = {};
    items.forEach(function (el) {
      var c = el.getAttribute('data-category');
      counts[c] = (counts[c] || 0) + 1;
    });
    filters.forEach(function (btn) {
      var f = btn.getAttribute('data-filter');
      var span = btn.querySelector('.count');
      if (span) span.textContent = f === 'all' ? items.length : (counts[f] || 0);
    });

    var apply = function (filter) {
      filters.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === filter));
      });
      items.forEach(function (el) {
        el.hidden = !(filter === 'all' || el.getAttribute('data-category') === filter);
      });
      // Hide a whole section when nothing in it is showing
      groups.forEach(function (g) {
        g.hidden = !g.querySelector('[data-category]:not([hidden])');
      });
      if (history.replaceState) {
        history.replaceState(null, '', filter === 'all' ? location.pathname : '#' + filter);
      }
    };

    filters.forEach(function (btn) {
      btn.addEventListener('click', function () { apply(btn.getAttribute('data-filter')); });
    });

    var initial = location.hash.slice(1);
    var valid = Array.prototype.some.call(filters, function (b) { return b.getAttribute('data-filter') === initial; });
    apply(valid ? initial : 'all');
  }
})();
