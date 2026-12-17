(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const closeMenu = () => { navLinks?.classList.remove('open'); menuButton?.setAttribute('aria-expanded','false'); menuButton?.setAttribute('aria-label','Open navigation'); document.body.classList.remove('menu-open'); };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navLinks?.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
  });
  links.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting){ links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`)); } });
  }, {rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section => activeObserver.observe(section));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  const hero = document.querySelector('.hero-image');
  if(hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){ window.addEventListener('scroll', () => { if(window.scrollY < window.innerHeight) hero.style.transform = `translateY(${window.scrollY * .16}px) scale(1.02)`; }, {passive:true}); }
  document.querySelectorAll('.view-toggle').forEach(button => button.addEventListener('click', () => {
    const image = button.closest('.room-image'); const alt = image.classList.toggle('is-alt'); button.setAttribute('aria-pressed', String(alt)); button.textContent = alt ? '↙ Main view' : '↗ View';
  }));
  const roomSelect = document.querySelector('#room-select');
  document.querySelectorAll('.choose-room').forEach(button => button.addEventListener('click', () => { if(roomSelect) roomSelect.value = button.dataset.room; document.querySelector('#bookings')?.scrollIntoView({behavior:'smooth'}); setTimeout(() => roomSelect?.focus({preventScroll:true}), 650); }));
  const form = document.querySelector('#booking-form'); const feedback = document.querySelector('#form-feedback'); const dialog = document.querySelector('#enquiry-dialog'); const preview = document.querySelector('#enquiry-preview');
  const checkin = form?.elements.checkin; const checkout = form?.elements.checkout;
  const today = new Date(); const localToday = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  if(checkin){ checkin.min = localToday; checkin.addEventListener('change', () => { checkout.min = checkin.value ? new Date(new Date(checkin.value+'T00:00:00').getTime()+86400000).toISOString().slice(0,10) : localToday; if(checkout.value && checkout.value <= checkin.value) checkout.value = ''; }); }
  if(checkout) checkout.min = localToday;
  form?.addEventListener('submit', event => {
    event.preventDefault(); feedback.textContent = ''; feedback.classList.remove('success');
    if(!form.reportValidity()) return;
    if(checkin.value < localToday || checkout.value <= checkin.value){ feedback.textContent = 'Please choose a valid check-in date and a check-out date after it.'; return; }
    const data = new FormData(form); const lines = [
      'VAYORA — THE HIMALAYAN RETREAT','Stay enquiry preview','',`Name: ${data.get('name')}`,`Email: ${data.get('email')}`,`Phone: ${data.get('phone')}`,`Check-in: ${data.get('checkin')}`,`Check-out: ${data.get('checkout')}`,`Guests: ${data.get('guests')}`,`Room: ${data.get('room')}`,'',`Message: ${data.get('message') || '—'}`
    ]; preview.textContent = lines.join('\n'); dialog?.showModal();
  });
  const closeDialog = () => dialog?.close();
  document.querySelector('.dialog-close')?.addEventListener('click', closeDialog); document.querySelector('#close-preview')?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', e => { if(e.target === dialog) closeDialog(); });
  document.querySelector('#copy-enquiry')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(preview.textContent); feedback.textContent = 'Enquiry preview copied. It has not been sent.'; feedback.classList.add('success'); closeDialog(); } catch { feedback.textContent = 'Copy is unavailable in this browser. You can select the preview text manually.'; feedback.classList.remove('success'); } });
  const year = document.querySelector('#year'); if(year) year.textContent = new Date().getFullYear();
})();
