/* Portfolio interactions: theme, typing, reveal, nav, form validation */
(function () {
  'use strict';
  const root = document.documentElement;

  /* ---- Dark / light mode (saved in localStorage) ---- */
  const toggle = document.getElementById('themeToggle');
  const setTheme = (t) => {
    root.setAttribute('data-bs-theme', t);
    toggle.innerHTML = t === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || 'dark');
  toggle.addEventListener('click', () => setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark'));

  /* ---- Typing effect for the professional title ---- */
  const titles = ['IT Support Professional', 'Web Designer', 'Service Engineer', 'CSE Student'];
  const el = document.getElementById('typed');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = titles.join(' | '); }
  else {
    let i = 0, c = 0, del = false;
    (function tick() {
      const word = titles[i];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; i = (i + 1) % titles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  /* ---- Scroll reveal ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((n) => io.observe(n));

  /* ---- Active nav link on scroll + close mobile menu on click ---- */
  const links = document.querySelectorAll('#navMenu .nav-link');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
  links.forEach((l) => l.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  /* ---- Back to top ---- */
  const top = document.getElementById('toTop');
  window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 500), { passive: true });
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---- Contact form validation ---- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const rules = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    subject: (v) => v.trim().length >= 3,
    message: (v) => v.trim().length >= 10
  };
  const check = (field) => {
    const ok = rules[field.id](field.value);
    field.classList.toggle('is-invalid', !ok);
    field.classList.toggle('is-valid', ok);
    return ok;
  };
  Object.keys(rules).forEach((id) => document.getElementById(id).addEventListener('input', (e) => check(e.target)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = '';
    const valid = Object.keys(rules).map((id) => check(document.getElementById(id))).every(Boolean);
    if (!valid) { status.textContent = 'Please fix the highlighted fields.'; return; }
    /* TODO: connect to a real backend (PHP script, Formspree, etc.). Until then this opens the visitor's email app. */
    const d = Object.fromEntries(Object.keys(rules).map((id) => [id, document.getElementById(id).value.trim()]));
    window.location.href = 'mailto:sazzad.dev360@gmail.com?subject=' + encodeURIComponent(d.subject) +
      '&body=' + encodeURIComponent(d.message + '\n\n' + d.name + ' (' + d.email + ')');
    status.className = 'ok';
    status.textContent = 'Thanks, ' + d.name + '. Your email app should open to send the message.';
    form.reset();
    form.querySelectorAll('.is-valid').forEach((f) => f.classList.remove('is-valid'));
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
