/**
 * product-list-page-custom — catalog product grid (the source's own block of the
 * same name): count, sort menu, mobile filter/sort toolbar, product tiles and
 * pagination.
 *
 * Authoring rows:
 *   - config rows `category | <id>` and `urlPath | <category path>` (the source model)
 *   - one row per product, the static snapshot of the catalog (prices as captured):
 *     picture | name link | description link | price
 *     (cells may be merged; classified by content: picture, first link = name,
 *     second link = description, link-free text = price)
 * When the site serves the commerce config (`/config.json`: commerce-endpoint +
 * headers.cs) the block passes through to the same catalog service the source
 * calls and refreshes the snapshot prices by SKU; otherwise the snapshot stands.
 *
 * @ew-exempt config rows (category, urlPath) — text-as-metadata, never displayed
 */

import translate from '../../scripts/i18n.js';

const SORTS = ['Price: High to Low', 'Price: Low to High', 'Product Name', 'Relevance'];

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function cellNodes(row) {
  const out = [];
  [...row.children].forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length) {
      kids.forEach((k) => {
        // a media-led cell folded into one <p>: expand it back
        if (k.tagName === 'P' && k.querySelector('picture, img') && k.textContent.trim()) {
          out.push(...[...k.children]);
        } else out.push(k);
      });
    } else if (cell.textContent.trim()) {
      // off-pipeline bare text (DA cells carry elements): move the text into a <p>
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const parsePrice = (s) => parseFloat(String(s).replace(/[^0-9.]/g, '')) || 0;

function buildProduct(nodes) {
  const li = el('li', 'plp-product');
  const media = nodes.find((n) => n.matches('picture, img') || n.querySelector('picture, img'));
  const links = nodes.filter((n) => n !== media && (n.matches('a') || n.querySelector('a')));
  const texts = nodes.filter((n) => n !== media && !links.includes(n));
  const firstLink = links[0] && (links[0].matches('a') ? links[0] : links[0].querySelector('a'));
  const href = firstLink ? firstLink.getAttribute('href') : null;

  const pic = el('div', 'plp-picture');
  if (media) {
    const image = media.matches('picture, img') ? media : media.querySelector('picture') || media.querySelector('img');
    const a = el(href ? 'a' : 'span', '', image);
    if (href) a.href = href;
    pic.append(a);
    const img = image.matches('img') ? image : image.querySelector('img');
    if (img) img.loading = 'eager';
  }
  li.append(pic);
  li.append(el('div', 'plp-name', ...(links[0] ? [links[0]] : [])));
  li.append(el('div', 'plp-description', ...links.slice(1)));
  li.append(el('div', 'plp-price', ...texts));
  li.dataset.sku = href ? href.split('/').filter(Boolean).pop().toLowerCase() : '';
  li.dataset.price = parsePrice(texts.map((t) => t.textContent).join(' '));
  li.dataset.name = links[0] ? links[0].textContent.trim() : '';
  return li;
}

function sortList(list, label) {
  const items = [...list.children];
  const by = {
    'Price: High to Low': (a, b) => b.dataset.price - a.dataset.price,
    'Price: Low to High': (a, b) => a.dataset.price - b.dataset.price,
    'Product Name': (a, b) => a.dataset.name.localeCompare(b.dataset.name),
    Relevance: (a, b) => a.dataset.index - b.dataset.index,
  }[label];
  if (by) list.append(...items.sort(by));
}

async function refreshPrices(block, list) {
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
      + 'page_size: 100, filter: $filter) { items { productView { sku '
      + '... on SimpleProductView { price { final { amount { value currency } } } } '
      + '... on ComplexProductView { priceRange { minimum { final { amount { value currency } } } } } '
      + '} } } }';
    const url = new URL(endpoint);
    url.searchParams.set('query', query);
    url.searchParams.set('variables', JSON.stringify({
      filter: [{ attribute: 'categoryPath', eq: urlpath }, { attribute: 'inStock', eq: 'true' }],
    }));
    const data = await (await fetch(url, { headers })).json();
    const items = data?.data?.productSearch?.items || [];
    items.forEach(({ productView: pv }) => {
      const amount = pv?.price?.final?.amount || pv?.priceRange?.minimum?.final?.amount;
      const li = list.querySelector(`[data-sku="${String(pv?.sku).toLowerCase()}"]`);
      const p = li && li.querySelector('.plp-price p, .plp-price span');
      if (!amount || !p) return;
      const text = new Intl.NumberFormat('en-US', { style: 'currency', currency: amount.currency || 'USD' })
        .format(amount.value);
      if (p.textContent.trim() !== text) p.textContent = text;
      li.dataset.price = amount.value;
    });
  } catch (e) {
    // passthrough unavailable: the authored snapshot stands
  }
}

let instances = 0;

export default function decorate(block) {
  instances += 1;
  const suffix = instances > 1 ? `-${instances}` : '';
  const products = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const key = cells[0] ? cells[0].textContent.trim() : '';
    const isConfig = cells.length === 2 && /^[a-z][a-z-]*$/i.test(key)
      && !row.querySelector('a, picture, img');
    if (isConfig) {
      block.dataset[key.toLowerCase()] = cells[1].textContent.trim();
      return;
    }
    const nodes = cellNodes(row);
    if (nodes.length) products.push(buildProduct(nodes));
  });

  const list = el('ol', 'plp-list', ...products);
  products.forEach((li, i) => { li.dataset.index = i; });

  const menu = el('ul', '', ...SORTS.map((label) => {
    const a = el('a', label === 'Relevance' ? 'active' : '', translate(label));
    a.dataset.sort = label;
    a.href = '#';
    return el('li', '', a);
  }));
  const sortButton = el('button', '', translate('Sort By: {0}', translate('Relevance')));
  const close = el('button', 'plp-close', translate('Close'));
  const overlay = el('div', 'plp-overlay', close, menu);
  const sort = el('div', 'plp-sort', sortButton, overlay);
  [sortButton, close].forEach((b) => { b.type = 'button'; });
  sortButton.addEventListener('click', () => overlay.classList.toggle('active'));
  close.addEventListener('click', () => overlay.classList.remove('active'));
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    menu.querySelectorAll('a').forEach((x) => x.classList.toggle('active', x === a));
    sortButton.textContent = translate('Sort By: {0}', a.textContent);
    overlay.classList.remove('active');
    sortList(list, a.dataset.sort);
  });

  const title = el('div', 'plp-title', el('span', '', translate('({0} Products)', products.length)), sort);
  const filtersBtn = el('button', '', translate('Filters'));
  const sortByBtn = el('button', '', translate('Sort By'));
  [filtersBtn, sortByBtn].forEach((b) => { b.type = 'button'; });
  sortByBtn.addEventListener('click', () => overlay.classList.toggle('active'));
  const toolbar = el('div', 'plp-menu', filtersBtn, sortByBtn);

  // the source's first page-size option is the base size: 6 at <= 900px, else 12
  const base = window.matchMedia('(width <= 900px)').matches ? 6 : 12;
  const sizes = el('select', '', ...[base, 24, 36].map((n) => {
    const o = el('option', '', translate('{0} Items', n));
    o.value = n;
    return o;
  }));
  sizes.id = `select-pagesize${suffix}`;
  sizes.name = 'pageSize';
  const pages = el('select', '', Object.assign(el('option', '', '1'), { value: 1 }));
  pages.id = `select-page${suffix}`;
  pages.name = 'page';
  const sizeLabel = Object.assign(el('label', '', translate('Show:')), { htmlFor: sizes.id });
  const pageLabel = Object.assign(el('label', '', translate('Page:')), { htmlFor: pages.id });
  const pagination = el(
    'div',
    'plp-pagination',
    el('div', '', sizeLabel, sizes),
    el('div', '', pageLabel, pages, el('span', '', translate('of {0}', 1))),
  );

  const productsBox = el('div', 'plp-products', title, toolbar, list, pagination);
  block.replaceChildren(el('div', 'plp-facets'), productsBox);
  refreshPrices(block, list);
}
