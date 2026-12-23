/**
 * Store locator — heading, "find a location" search panel and a Google Maps canvas.
 * Map = embed passthrough (stardust/dynamic-features.md row 11, v-store-locator-map): the
 * source's own public Maps JS API key and map options
 * (https://frescopa.coffee/blocks/store-locator/store-locator.js). The key is not
 * billing-enabled, so Google renders its development-mode tiles and load-error dialog,
 * exactly as on the source page.
 *
 * Rows (one cell each; omitted rows tolerated): [optional media/link row, not displayed, as on
 * the source] · title (h3) · search label · input placeholder · button label.
 * @ew-exempt <p> input placeholder (text row 3) — metadata: rendered as the placeholder attribute
 * @ew-exempt <p> button label (text row 4) — form control text (EW7: no editor in a button)
 * No text rows authored = empty block (no panel, no map), as the source renders it.
 * @ew-exempt <a> media row — image reference the source block never displays
 */

import t from '../../scripts/i18n.js';

const MAPS_KEY = 'AIzaSyB4er8NcF-CGHY4ELZbqMlqzAkgsyt798g';
const MAP_DEFAULTS = { lat: 36.121, lng: -115.17, zoom: 17 };
const pendingMaps = [];
let mapsRequested = false;

async function renderMap(el) {
  // eslint-disable-next-line no-undef
  const { Map } = await google.maps.importLibrary('maps');
  const map = new Map(el, {
    center: { lat: MAP_DEFAULTS.lat, lng: MAP_DEFAULTS.lng },
    zoom: MAP_DEFAULTS.zoom,
    disableDefaultUI: true,
    keyboardShortcuts: false,
    styles: [{
      featureType: 'all',
      stylers: [{ lightness: -5 }, { saturation: -100 }, { visibility: 'simplified' }],
    }],
  });
  // eslint-disable-next-line no-undef, no-new
  new google.maps.InfoWindow({ map });
}

function loadMap(el) {
  if (window.google?.maps?.importLibrary) {
    renderMap(el);
    return;
  }
  pendingMaps.push(el);
  if (mapsRequested) return;
  mapsRequested = true;
  window.frescopaInitMap = () => {
    pendingMaps.splice(0).forEach((m) => renderMap(m));
  };
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?libraries=maps&key=${MAPS_KEY}&v=weekly&callback=frescopaInitMap`;
  script.async = true;
  document.head.append(script);
}

/** Wraps a bare-text cell (DA unwraps single-paragraph cells) in a <p>, moving its nodes. */
function asElement(cell) {
  const el = cell.querySelector('h1, h2, h3, h4, h5, h6, p');
  if (el) return el;
  const p = document.createElement('p');
  p.append(...cell.childNodes);
  return p;
}

function localePrefix() {
  const m = window.location.pathname.match(/^\/(en|fr|es|jp|pt-br)\//);
  return m ? `/${m[1]}/` : '/';
}

/**
 * Decorates the store-locator block.
 * @param {Element} block
 */
export default function decorate(block) {
  if (block.querySelector('.store-locator-frame')) return;
  const cells = [...block.children].map((row) => row.firstElementChild || row);
  const textCells = cells.filter((cell) => {
    const isMedia = cell.querySelector('picture, img')
      || (cell.querySelector('a') && !cell.querySelector('h1, h2, h3, h4, h5, h6'));
    return !isMedia && cell.textContent.trim();
  });
  // nothing authored (the en/fr/es/jp locations documents): the source block renders empty
  if (!textCells.length) {
    block.classList.add('store-locator-empty');
    return;
  }
  const headingCell = textCells.find((c) => c.querySelector('h1, h2, h3, h4, h5, h6'))
    || textCells[0];
  const [labelCell, placeholderCell, buttonCell] = textCells.filter((c) => c !== headingCell);

  const frame = document.createElement('div');
  frame.className = 'store-locator-frame';

  const panel = document.createElement('div');
  panel.className = 'store-locator-panel';
  if (headingCell) {
    const title = document.createElement('div');
    title.className = 'store-locator-title';
    title.append(asElement(headingCell));
    panel.append(title);
  }

  const form = document.createElement('form');
  form.className = 'store-locator-search';
  form.action = `${localePrefix()}locations`;
  form.setAttribute('role', 'search');
  if (labelCell) {
    const label = document.createElement('div');
    label.className = 'store-locator-label';
    label.append(asElement(labelCell));
    form.append(label);
  }
  const box = document.createElement('div');
  box.className = 'store-locator-box';
  const input = document.createElement('input');
  input.className = 'store-locator-input';
  input.type = 'text';
  input.name = 'search';
  input.placeholder = placeholderCell ? placeholderCell.textContent.trim() : '';
  input.setAttribute('aria-label', input.placeholder || t('Search'));
  const button = document.createElement('button');
  button.className = 'store-locator-button';
  button.type = 'submit';
  button.textContent = buttonCell ? buttonCell.textContent.trim() : t('Search');
  box.append(input, button);
  form.append(box);
  panel.append(form);

  const map = document.createElement('div');
  map.className = 'store-locator-map';
  if (!document.getElementById('locator-map')) map.id = 'locator-map';

  frame.append(panel, map);
  block.replaceChildren(frame);

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      loadMap(map);
    }
  }, { rootMargin: '200px' });
  io.observe(map);
}
