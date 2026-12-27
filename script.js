(() => {
  'use strict';
  const menu = document.getElementById('main-nav');
  const toggle = document.getElementById('menu-toggle');
  const toast = document.getElementById('site-toast');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  let timer;
  document.getElementById('registration-info')?.addEventListener('click', () => {
    if (!toast) return;
    toast.textContent = 'Registration is not open yet. Event dates and secure applications will be announced here.';
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => {toast.hidden = true;}, 6500);
  });
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.main-nav a[href^="#"]')];
    const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const item = entries.find(entry => entry.isIntersecting);
      if (!item) return;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + item.target.id));
    }, {rootMargin:'-15% 0px -70% 0px'});
    targets.forEach(t => observer.observe(t));
  }
})();
