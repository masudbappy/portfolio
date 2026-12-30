// Masud Bappy — portfolio interactions
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // Preloader
  window.addEventListener('load', function () { $('.preloader').classList.add('done'); });

  // Sticky header, back-to-top and active nav link
  var header = $('.header');
  var toTop = $('.to-top');
  var navLinks = $$('.nav a');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); });

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('sticky', y > 60);
    toTop.classList.toggle('show', y > 500);

    var current = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop - 120 <= y) current = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var nav = $('#nav');
  $('#menuToggle').addEventListener('click', function () { nav.classList.toggle('open'); });
  navLinks.forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });

  // Typing effect
  var typed = $('.typed');
  var words = typed.dataset.words.split(',');
  var w = 0, c = 0, deleting = false;
  (function type() {
    var word = words[w];
    c += deleting ? -1 : 1;
    typed.textContent = word.slice(0, c);
    var delay = deleting ? 50 : 110;
    if (!deleting && c === word.length) { deleting = true; delay = 1600; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  })();

  // Counters
  function countUp(el) {
    var to = +el.dataset.to, start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1600, 1);
      el.textContent = Math.floor(p * to);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Reveal on scroll, counters and skill bars
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.classList.contains('counter')) countUp(el);
      else if (el.dataset.width) el.style.width = el.dataset.width + '%';
      else el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  $$('.reveal, .counter, .skill-bar span').forEach(function (el) { io.observe(el); });

  // Portfolio filter
  var filterBtns = $$('.filters button');
  var works = $$('.work');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      works.forEach(function (item) { item.classList.toggle('hide', f !== 'all' && item.dataset.cat !== f); });
    });
  });

  // Portfolio modal
  var modal = $('#workModal');
  works.forEach(function (item) {
    item.addEventListener('click', function () {
      $('[data-field="cat"]', modal).textContent = $('.work-cat', item).textContent;
      $('[data-field="title"]', modal).textContent = $('h5', item).textContent;
      $('[data-field="role"]', modal).textContent = $('.work-role', item).textContent;
      $('[data-field="details"]', modal).innerHTML = $('.work-details', item).innerHTML;
      modal.classList.add('open');
    });
  });
  function closeModal() { modal.classList.remove('open'); }
  $('.modal-close', modal).addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // Contact form: opens the visitor's mail client (works on static hosting)
  var form = $('#contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var subject = $('#subject').value || 'Hello from ' + $('#name').value;
    var body = $('#message').value + '\n\n— ' + $('#name').value + ' (' + $('#email').value + ')';
    window.location.href = 'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  $('#year').textContent = new Date().getFullYear();
})();
