/**
 * product-list-page — search-type product list (the source's own block of the same
 * name, an Adobe Commerce LiveSearch PLP widget). The source authors config rows
 * only; the widget renders the result set, which on the live site is the empty
 * state ("0 products" hidden, "Your search returned no results." notice).
 *
 * Authoring rows: `category | <id>`, `urlPath | <category path>` (the source model).
 * The block renders the captured snapshot (the empty-result state). When the site
 * serves the commerce config (`/config.json`: commerce-endpoint + headers.cs) it
 * passes through to the same catalog service the source calls and, if the category
 * returns products, replaces the empty state with the live tiles (rows
 * a-commerce-catalog / x-commerce-cart); otherwise the snapshot stands.
 *
 * @ew-exempt config rows (category, urlPath) — text-as-metadata, never displayed
 * @ew-exempt widget UI texts (count, no-results notice) — rendered by the widget,
 *   never authored on the source
 */

import t from '../../scripts/i18n.js';

const NO_RESULTS = 'Your search returned no results.';
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" '
  + 'viewBox="0 0 16 16" aria-hidden="true"><path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 '
  + '13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 '
  + '0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 '
  + '0 1 1 0 2 1 1 0 0 1 0-2z"></path></svg>';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function formatPrice(amount) {
  if (!amount || amount.value == null) return '';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: amount.currency || 'USD' })
    .format(amount.value);
}

function buildTile(pv) {
  const href = pv.urlKey ? `/products/${pv.urlKey}/${String(pv.sku).toLowerCase()}` : null;
  const link = (child) => {
    const a = el(href ? 'a' : 'span', '', child);
    if (href) a.href = href;
    return a;
  };
  const li = el('li', 'plp-product');
  const image = pv.images && pv.images[0];
  if (image && image.url) {
    const img = document.createElement('img');
    img.src = image.url;
    img.alt = image.label || pv.name || '';
    img.loading = 'lazy';
    li.append(el('div', 'plp-picture', link(img)));
  }
  li.append(el('div', 'plp-name', link(pv.name || '')));
  const amount = pv.price?.final?.amount || pv.priceRange?.minimum?.final?.amount;
  li.append(el('div', 'plp-price', formatPrice(amount)));
  return li;
}

async function loadLive(block, results) {
  const { urlpath } = block.dataset;
  if (!urlpath) return;
  try {
    const resp = await fetch('/config.json');
    if (!resp.ok) return;
    const json = await resp.json();
    const cfg = json?.public?.default;
    const endpoint = cfg?.['commerce-endpoint'];
    if (!endpoint) return;
    const headers = { ...(cfg.headers?.all || {}), ...(cfg.headers?.cs || {}) };
    const query = 'query ProductSearch($filter: [SearchClauseInput!]) { productSearch(phrase: "", '
      + 'page_size: 100, filter: $filter) { total_count items { productView { sku name urlKey '
      + 'images(roles: ["small_image"]) { url label } '
      + '... on SimpleProductView { price { final { amount { value currency } } } } '
      + '... on ComplexProductView { priceRange { minimum { final { amount { value currency } } } } } '
      + '} } } }';
    const url = new URL(endpoint);
    url.searchParams.set('query', query);
    url.searchParams.set('variables', JSON.stringify({
      filter: [{ attribute: 'categoryPath', eq: urlpath }, { attribute: 'inStock', eq: 'true' }],
    }));
    const data = await (await fetch(url, { headers })).json();
    const items = (data?.data?.productSearch?.items || [])
      .map((i) => i.productView)
      .filter(Boolean);
    if (!items.length) return;
    const count = results.querySelector('.plp-count');
    count.textContent = t('{0} products', items.length);
    count.hidden = false;
    results.querySelector('.plp-empty').replaceWith(el('ol', 'plp-list', ...items.map(buildTile)));
  } catch (e) {
    // passthrough unavailable: the captured snapshot (empty-result state) stands
  }
}

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const key = cells[0] ? cells[0].textContent.trim() : '';
    if (cells.length >= 2 && /^[a-z][a-z-]*$/i.test(key)) {
      block.dataset[key.toLowerCase()] = cells[1].textContent.trim();
    }
  });

  const count = el('p', 'plp-count', t('{0} products', 0));
  count.hidden = true;
  const icon = el('span', 'plp-icon');
  icon.innerHTML = ICON;
  const notice = el('div', 'plp-notice', icon, el('h3', 'plp-message', t(NO_RESULTS)));
  notice.setAttribute('role', 'status');
  const results = el('div', 'plp-results', count, el('div', 'plp-empty', notice));

  block.dataset.type = 'search';
  block.replaceChildren(results);
  loadLive(block, results);
}
