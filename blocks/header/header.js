/**
 * header — the Frescopa site header, template-slotted from the replica canon.
 * Contract: design/components/header.json
 *
 * @ew-exempt tool labels, search placeholder and the sign-in form are UI the
 * source header block generates in code (they are not in the authored /nav).
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import t from '../../scripts/i18n.js';

const DESKTOP = window.matchMedia('(width >= 900px)');
const LOCALES = ['es', 'fr', 'jp', 'de', 'pt-br'];
const SHOW = 'nav-tools-panel--show';
const HOME_LABEL = 'Home - Frescopa';

/**
 * Resolves a chrome document path for the current locale (/fr/nav on /fr/*).
 * @param {string} key metadata key (nav)
 * @returns {string} the document path
 */
function chromePath(key) {
  const [first] = window.location.pathname.split('/').filter(Boolean);
  const langRoot = LOCALES.includes(first) ? `/${first}` : '';
  const meta = getMetadata(key);
  let path = meta ? new URL(meta, window.location).pathname : `/${key}`;
  if (langRoot && !path.startsWith(`${langRoot}/`)) path = `${langRoot}${path}`;
  return path;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/** The authored sections of the nav document, in order. */
function sectionsOf(fragment) {
  const sections = [...fragment.querySelectorAll(':scope > .section')];
  return {
    announce: sections[0],
    brand: sections[1],
    links: sections[2],
    tools: sections[3],
  };
}

/** Moves every authored element of a section into a slot (EW1: move, never copy). */
function moveContent(section, slot) {
  if (!section) return;
  section.querySelectorAll(':scope > .default-content-wrapper').forEach((wrapper) => {
    [...wrapper.children].forEach((child) => slot.append(child));
  });
}

function accountIcon() {
  const svg = document.createRange().createContextualFragment(`
    <svg width="25" height="25" viewBox="0 0 24 24" aria-label="${t('My Account')}">
      <g fill="none" stroke="#000000" stroke-width="1.5">
        <circle cx="12" cy="6" r="4"></circle>
        <path d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5Z"></path>
      </g>
    </svg>`);
  return svg;
}

// prototype SVG paths (verbatim), kept as data so every source line stays under 100 chars
const LOCK_PATHS = [
  'M7.33 11H16.66C17.4 11 17.99 11.81 17.99 12.82V19.18C17.99 20.18 17.39 21 16.66 21H7.33'
  + 'C6.59 21 6 20.19 6 19.18V12.82C6 11.82 6.6 11 7.33 11Z',
  'M8.5 10.86V6.5C8.5 4.57 10.07 3 12 3C13.93 3 15.5 4.57 15.5 6.5V10.86',
];
const REVEAL_PATH = 'M17.11 18.12C19.13 17.16 20.85 15.62 22.02 13.67C20.01 10.32 16.28 8.07 11.99'
  + ' 8.07M11.99 8.07C11.09 8.07 10.21 8.17 9.35 8.36M11.99 8.07V4.75M20.5 11.03L23.22 9.03'
  + 'M16.81 8.89L18.45 6.08M3.47 11.03L0.75 9.03M11.3096 10.99C11.5296 10.94 11.7596 10.91'
  + ' 11.9996 10.91C13.5596 10.91 14.8296 12.15 14.8296 13.67C14.8296 14.05 14.7496 14.41'
  + ' 14.6096 14.74M11.9999 16.43C10.4399 16.43 9.16992 15.19 9.16992 13.67C9.16992 13.37'
  + ' 9.21992 13.09 9.30992 12.83M6.13996 9.60001C4.43996 10.57 2.98996 11.96 1.95996'
  + ' 13.67C4.03996 17.15 7.85996 19.27 11.99 19.27C12.57 19.27 13.15 19.23 13.71 19.14'
  + 'M20.4404 22.5L4.44043 2.5';

function signInForm() {
  const lock = LOCK_PATHS.map((d) => `<path vector-effect="non-scaling-stroke" d="${d}"
    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path>`).join('');
  return document.createRange().createContextualFragment(`
    <div class="signin">
      <span class="signin-title">${t('Sign in')}</span>
      <form class="signin-form" name="signIn_form">
        <div class="signin-field">
          <input id="signin-email" type="text" name="email" placeholder="${t('Email')}"
            autocomplete="username">
          <label for="signin-email">${t('Email *')}</label>
        </div>
        <div class="signin-field signin-field-password">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg" class="signin-lock signin-icon" aria-hidden="true">
            <g clip-path="url(#clip0_3785_11045)">${lock}</g>
            <defs><clipPath id="clip0_3785_11045"><rect width="13.5" height="19.5" fill="white"
              transform="translate(5.25 2.25)"></rect></clipPath></defs>
          </svg>
          <input id="signin-password" type="password" name="password"
            autocomplete="current-password" placeholder="${t('Password')}" aria-label="${t('Password')}"
            aria-required="true">
          <label for="signin-password">${t('Password *')}</label>
          <button class="signin-reveal" type="button" aria-label="${t('Click to show password')}"
            title="${t('Click to show password')}">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="${REVEAL_PATH}"
              stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
              stroke-linejoin="round"></path></svg>
          </button>
        </div>
        <div class="signin-actions">
          <button class="signin-forgot" type="button"><span>${t('Forgot password?')}</span></button>
          <button class="signin-submit" type="submit"><span>${t('Sign in')}</span></button>
        </div>
      </form>
    </div>
    <ul class="account-menu" hidden>
      <li><a href="/customer/account">${t('My Account')}</a></li>
      <li><button type="button">${t('Logout')}</button></li>
    </ul>`);
}

/** Builds the tool row: cart, search panel, account panel, sign-in link. */
function buildTools(tools) {
  const cart = el('div', { class: 'nav-tool-wrap' }, [
    el('button', { class: 'nav-tool nav-tool-cart', type: 'button', 'aria-label': t('Cart') }),
  ]);

  const searchBtn = el('button', {
    class: 'nav-tool nav-tool-search',
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': 'nav-search-panel',
  }, [t('Search')]);
  const searchInput = el('input', {
    id: 'search', type: 'search', name: 'q', placeholder: t('Search'), 'aria-label': t('Search'),
  });
  const [first] = window.location.pathname.split('/').filter(Boolean);
  const searchAction = LOCALES.includes(first) ? `/${first}/search` : '/search';
  const searchPanel = el('div', {
    class: 'nav-panel nav-panel-search', id: 'nav-search-panel',
  }, [el('form', { action: searchAction, role: 'search' }, [searchInput])]);
  const search = el('div', { class: 'nav-tool-wrap' }, [searchBtn, searchPanel]);

  const accountBtn = el('button', {
    class: 'nav-tool nav-tool-account',
    type: 'button',
    'aria-haspopup': 'dialog',
    'aria-expanded': 'false',
    'aria-controls': 'nav-account-panel',
  }, [accountIcon()]);
  const accountPanel = el('div', {
    class: 'nav-panel nav-panel-account', id: 'nav-account-panel',
  }, [signInForm()]);
  const account = el('div', { class: 'nav-tool-wrap' }, [accountBtn, accountPanel]);

  const redirect = encodeURIComponent(window.location.pathname);
  const signIn = el('a', { class: 'nav-signin', href: `/login?redirect=${redirect}` }, [t('Sign in')]);

  tools.append(cart, search, account, signIn);

  const reveal = accountPanel.querySelector('.signin-reveal');
  const password = accountPanel.querySelector('#signin-password');
  reveal.addEventListener('click', () => {
    password.type = password.type === 'password' ? 'text' : 'password';
  });
}

/** Wires the search / account panels (class toggle nav-tools-panel--show). */
function wirePanels(nav) {
  const toggles = [...nav.querySelectorAll('.nav-tool[aria-controls]')];
  const panelOf = (btn) => nav.querySelector(`#${btn.getAttribute('aria-controls')}`);
  const closeAll = (except) => toggles.forEach((btn) => {
    if (btn === except) return;
    btn.setAttribute('aria-expanded', 'false');
    panelOf(btn).classList.remove(SHOW);
  });

  toggles.forEach((btn) => {
    const panel = panelOf(btn);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !panel.classList.contains(SHOW);
      closeAll(btn);
      panel.classList.toggle(SHOW, open);
      btn.setAttribute('aria-expanded', String(open));
      // the source's sign-in panel keeps focus on its toggle; only search focuses its field
      if (open && panel.id === 'nav-search-panel') panel.querySelector('input')?.focus();
    });
    panel.addEventListener('click', (e) => e.stopPropagation());
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/** Wires the mobile drawer (hamburger). */
function wireDrawer(nav, hamburger) {
  const setOpen = (open) => {
    nav.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', t(open ? 'Close navigation' : 'Open navigation'));
    document.body.style.overflowY = open && !DESKTOP.matches ? 'hidden' : '';
  };
  setOpen(false);
  hamburger.addEventListener('click', () => {
    setOpen(nav.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      hamburger.focus();
    }
  });
  DESKTOP.addEventListener('change', () => setOpen(false));
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(chromePath('nav'));
  if (!fragment) return;
  const {
    announce, brand, links, tools: toolsSection,
  } = sectionsOf(fragment);

  const announceInner = el('div', { class: 'announce-inner' });
  moveContent(announce, announceInner);

  const hamburger = el('button', {
    class: 'nav-hamburger',
    type: 'button',
    'aria-label': t('Open navigation'),
    'aria-controls': 'nav-sections',
    'aria-expanded': 'false',
  }, [el('span', { class: 'nav-hamburger-icon' })]);

  const brandSlot = el('div', { class: 'nav-brand' });
  moveContent(brand, brandSlot);
  brandSlot.querySelectorAll('a').forEach((a) => {
    if (!a.textContent.trim() && !a.getAttribute('aria-label')) {
      a.setAttribute('aria-label', t(HOME_LABEL));
    }
  });

  const sectionsSlot = el('div', { class: 'nav-sections', id: 'nav-sections' });
  moveContent(links, sectionsSlot);
  sectionsSlot.querySelectorAll('a').forEach((a) => {
    a.title = a.title || a.textContent;
  });

  const toolsSlot = el('div', { class: 'nav-tools' });
  moveContent(toolsSection, toolsSlot);
  buildTools(toolsSlot);

  const nav = el('nav', { class: 'nav', id: 'nav', 'aria-label': t('Main') }, [
    hamburger, brandSlot, sectionsSlot, toolsSlot,
  ]);

  const bar = el('div', { class: 'site-header-bar' }, [
    el('div', { class: 'announce' }, [announceInner]),
    nav,
  ]);

  block.replaceChildren(bar);
  wireDrawer(nav, hamburger);
  wirePanels(nav);
}
