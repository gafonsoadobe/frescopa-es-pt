/*
 * Canon chrome behaviour (shared by every archetype): the mobile drawer and the
 * header tool panels (search, account), as the source header block wires them.
 */
(() => {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const hamburger = nav.querySelector('.nav__hamburger');
  if (hamburger) {
    nav.setAttribute('aria-expanded', 'false');
    hamburger.addEventListener('click', () => {
      const open = nav.getAttribute('aria-expanded') !== 'true';
      nav.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      document.body.style.overflowY = open && window.innerWidth < 900 ? 'hidden' : '';
    });
  }

  const SHOW = 'nav-tools-panel--show';
  const toggles = [...nav.querySelectorAll('.nav__tool[aria-controls]')];
  const closeAll = (except) => toggles.forEach((btn) => {
    if (btn === except) return;
    btn.setAttribute('aria-expanded', 'false');
    document.getElementById(btn.getAttribute('aria-controls')).classList.remove(SHOW);
  });

  toggles.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !panel.classList.contains(SHOW);
      closeAll(btn);
      panel.classList.toggle(SHOW, open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) panel.querySelector('input')?.focus();
    });
    panel.addEventListener('click', (e) => e.stopPropagation());
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
})();
