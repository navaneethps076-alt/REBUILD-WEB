(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const menuToggle = $('.menu-toggle');
  const navLinks = $('#nav-links');
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    navLinks.classList.toggle('open', !open);
  });
  $$('#nav-links a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open'); menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const announcements = [
    { title: 'വ്യക്തികേന്ദ്രീകൃത പരിചരണം, അവകാശാധിഷ്ഠിത വികസനം; ഭിന്നശേഷി സൗഹൃദ കേരളത്തിനായി CM കാവൽ മിഷൻ', description: 'സമത്വവും അന്തസ്സും ഉറപ്പാക്കി ഭിന്നശേഷി സൗഹൃദ കേരളം കെട്ടിപ്പടുക്കാനുള്ള സമഗ്ര ദൗത്യം.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=90', label: 'പ്രധാന അറിയിപ്പ്' },
    { title: 'വ്യക്തികേന്ദ്രീകൃത പരിചരണം, അവകാശാധിഷ്ഠിത വികസനം; ഭിന്നശേഷി സൗഹൃദ കേരളത്തിനായി CM കാവൽ മിഷൻ', description: 'സമത്വവും അന്തസ്സും ഉറപ്പാക്കി ഭിന്നശേഷി സൗഹൃദ കേരളം കെട്ടിപ്പടുക്കാനുള്ള സമഗ്ര ദൗത്യം.', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2200&q=90', label: 'പ്രധാന അറിയിപ്പ്' },
    { title: 'വ്യക്തികേന്ദ്രീകൃത പരിചരണം, അവകാശാധിഷ്ഠിത വികസനം; ഭിന്നശേഷി സൗഹൃദ കേരളത്തിനായി CM കാവൽ മിഷൻ', description: 'സമത്വവും അന്തസ്സും ഉറപ്പാക്കി ഭിന്നശേഷി സൗഹൃദ കേരളം കെട്ടിപ്പടുക്കാനുള്ള സമഗ്ര ദൗത്യം.', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=2200&q=90', label: 'പ്രധാന അറിയിപ്പ്' }
  ];
  let slide = 0;
  const updateSlide = (next) => {
    slide = (next + announcements.length) % announcements.length;
    const item = announcements[slide];
    const title = $('#hero-title'), desc = $('#hero-description'), image = $('#hero-image');
    const apply = () => {
      title.textContent = item.title; desc.textContent = item.description;
      image.style.backgroundImage = `url("${item.image}")`;
      $('#slide-current').textContent = String(slide + 1).padStart(2, '0');
      $('.hero-caption span:last-child').textContent = item.label;
      $('#hero-progress').style.width = `${((slide + 1) / announcements.length) * 100}%`;
      if (window.gsap) gsap.fromTo([title, desc], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .08, ease: 'power2.out' });
    };
    if (window.gsap && slide !== 0) gsap.to(image, { opacity: .35, duration: .18, onComplete: () => { apply(); gsap.to(image, { opacity: 1, duration: .6 }); } });
    else apply();
  };
  $('#hero-next')?.addEventListener('click', () => updateSlide(slide + 1));
  $('#hero-prev')?.addEventListener('click', () => updateSlide(slide - 1));

  $('#search-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const query = $('#site-search').value.trim().toLocaleLowerCase();
    if (!query) { $('#site-search').focus(); return; }
    const match = $$('main h1, main h2, main h3').find(el => el.textContent.toLocaleLowerCase().includes(query));
    if (match) { match.scrollIntoView({ behavior: 'smooth', block: 'center' }); match.closest('section')?.classList.add('search-highlight'); setTimeout(() => match.closest('section')?.classList.remove('search-highlight'), 1800); }
    else { $('#site-search').setCustomValidity('പൊരുത്തമുള്ള ഉള്ളടക്കം കണ്ടെത്തിയില്ല'); $('#site-search').reportValidity(); setTimeout(() => $('#site-search').setCustomValidity(''), 1500); }
  });
  let textScale = 1;
  $('#font-up')?.addEventListener('click', () => { textScale = Math.min(1.16, textScale + .04); document.documentElement.style.setProperty('--text-scale', textScale); });
  $('#font-down')?.addEventListener('click', () => { textScale = Math.max(.9, textScale - .04); document.documentElement.style.setProperty('--text-scale', textScale); });
  $('#contrast-toggle')?.addEventListener('click', () => document.body.classList.toggle('high-contrast'));
  $('#subscribe-form')?.addEventListener('submit', e => { e.preventDefault(); $('.subscribe-status').textContent = 'സബ്സ്ക്രിപ്ഷൻ സേവനം നിലവിൽ ബന്ധിപ്പിച്ചിട്ടില്ല.'; });

  const modal = $('#lead-modal'), panel = $('.modal-panel', modal), form = $('#lead-form');
  const dismissedKey = 'keralaGovLeadDismissed';
  let modalTimer;
  const openModal = () => {
    if (!modal || localStorage.getItem(dismissedKey)) return;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
    if (window.gsap) gsap.fromTo(panel, { y: 28, scale: .96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .55, ease: 'power3.out' });
    else panel.style.opacity = '1';
    setTimeout(() => $('#lead-name')?.focus(), 250);
  };
  const closeModal = (remember = true) => {
    if (!modal?.classList.contains('is-open')) return;
    const done = () => { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); };
    if (remember) localStorage.setItem(dismissedKey, 'true');
    if (window.gsap) gsap.to(panel, { y: 18, scale: .97, opacity: 0, duration: .22, onComplete: done }); else done();
  };
  if (!localStorage.getItem(dismissedKey)) modalTimer = setTimeout(openModal, 30000);
  $$('[data-close-modal]', modal).forEach(button => button.addEventListener('click', () => closeModal(true)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(true); });
  const validateName = value => /^[\p{L}][\p{L}\p{M} .'-]{1,79}$/u.test(value.trim());
  const validatePhone = value => { const digits = value.replace(/\D/g, ''); return /^[+\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15; };
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const name = $('#lead-name').value.trim(), phone = $('#lead-phone').value.trim();
    const nameError = $('#name-error'), phoneError = $('#phone-error');
    nameError.textContent = validateName(name) ? '' : 'ദയവായി ശരിയായ പേര് നൽകുക.';
    phoneError.textContent = validatePhone(phone) ? '' : 'ദയവായി ശരിയായ ഫോൺ നമ്പർ നൽകുക.';
    if (nameError.textContent || phoneError.textContent) return;
    // BACKEND / GOOGLE SHEETS PLACEHOLDER: send { name, phone } here when an API endpoint is available.
    const submit = $('.modal-submit', form); submit.disabled = true;
    $('.modal-success', form).textContent = 'നന്ദി! നിങ്ങളുടെ വിവരങ്ങൾ ഈ ബ്രൗസറിൽ മാത്രം പരിശോധിച്ചു. സെർവറിൽ സംരക്ഷിച്ചിട്ടില്ല.';
    localStorage.setItem(dismissedKey, 'true');
    setTimeout(() => closeModal(false), 2300);
  });
  $('#back-to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => $('#back-to-top')?.classList.toggle('visible', window.scrollY > 560), { passive: true });

  const initAnimations = () => {
    if (!window.gsap || !window.ScrollTrigger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.utility-inner', { y: -12, opacity: 0, duration: .55, ease: 'power2.out' });
    gsap.from('.masthead', { y: -16, opacity: 0, duration: .65, delay: .12, ease: 'power2.out' });
    gsap.from('.main-nav', { y: -10, opacity: 0, duration: .55, delay: .24, ease: 'power2.out' });
    gsap.from('.hero-copy > *', { y: 24, opacity: 0, duration: .8, stagger: .12, delay: .35, ease: 'power3.out' });
    gsap.fromTo('.hero-image', { scale: 1.08 }, { scale: 1, duration: 1.5, ease: 'power2.out' });
    $$('.section-head, .reveal, .contact-intro').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: .72, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $$('.initiative-grid, .services-grid, .news-list').forEach(grid => gsap.from(grid.children, { y: 18, opacity: 0, duration: .58, stagger: .075, ease: 'power2.out', scrollTrigger: { trigger: grid, start: 'top 86%', once: true } }));
    $$('.tour-tile img').forEach(img => gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: img, start: 'top 90%', once: true } }));
    gsap.from('.footer-top, .footer-middle, .footer-bottom', { y: 16, opacity: 0, duration: .6, stagger: .1, scrollTrigger: { trigger: '.footer', start: 'top 88%', once: true } });
    $$('.button, .nav-pill').forEach(button => button.addEventListener('mouseenter', () => gsap.to(button, { y: -2, duration: .2 })));
    $$('.button, .nav-pill').forEach(button => button.addEventListener('mouseleave', () => gsap.to(button, { y: 0, duration: .2 })));
  };
  if (document.readyState === 'complete') initAnimations(); else window.addEventListener('load', initAnimations, { once: true });
})();
