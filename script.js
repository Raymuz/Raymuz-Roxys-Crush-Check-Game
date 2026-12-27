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

/* V3: checked age/consent, real submission only after endpoint configuration. */
(() => {
  'use strict';
  const form=document.getElementById('roxy-interest-form');
  const notice=document.getElementById('registration-status');
  if(!form||!notice)return;
  const endpoint=String(window.ROXY_REGISTRATION_ENDPOINT||'').trim();
  const enabled=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
  const setNotice=(headline,body)=>{notice.replaceChildren();const strong=document.createElement('strong');strong.textContent=headline;const span=document.createElement('span');span.textContent=body;notice.append(strong,span)};
  if(enabled){form.action=endpoint;setNotice('Event interest list is open','You can submit your interest. A new confirmation tab will display the result. No payment is taken.');}
  else {setNotice('Registration connection not active','You may fill the fields, but submission is not available until management connects the private Google Sheet.');}
  form.addEventListener('submit',(event)=>{
    if(!enabled){event.preventDefault();setNotice('Registration is not yet connected','Please return when the Google Sheets receiver is activated. No information has been submitted.');notice.scrollIntoView({behavior:'smooth',block:'nearest'});return;}
    if(!form.reportValidity()){event.preventDefault();return;}
    if(form.elements.age_confirmed.value!=='Yes'){
      event.preventDefault();setNotice('Adults only','You must confirm you are at least 18 years old.');return;
    }
    // The native browser POST opens the Apps Script confirmation in a separate tab.
    setNotice('Review the confirmation tab','Your browser opens the registration receipt in a new tab. Confirm it reports success before considering your interest submitted.');
  });
})();
