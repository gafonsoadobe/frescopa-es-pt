/**
 * offer — beige promotional band: headline + detail copy on the left, one secondary CTA
 * on the right (the source's own `offer` block).
 *
 * Authored structure (as the source authors it): row 1 = a link to the offer content
 * fragment (e.g. /content/dam/frescopa/en/offers/fall-in-love-my-barista-subscription),
 * row 2 = the CF variation name (default `main`). The copy is fetched at load through the
 * AEM publish persisted query `frescopa/OfferByPath` (stardust/dynamic-features.md row 3,
 * a-aem-graphql-offers: embed-passthrough, the same endpoint the source calls).
 * Fallback: when no CF link is authored, an authored heading / paragraphs / CTA link are
 * MOVED into the same slots instead.
 *
 * @ew-exempt headline, detail and CTA label are content-fragment data (edited in the AEM
 * content fragment editor), not document text; the authored nodes are the CF link and the
 * variation word, neither of which the source displays.
 */

const AEM_PUBLISH = 'https://publish-p149891-e1546481.adobeaemcloud.com';
const PERSISTED_QUERY = '/graphql/execute.json/frescopa/OfferByPath';

function slot(className) {
  const div = document.createElement('div');
  div.className = className;
  return div;
}

function readFragmentRef(block) {
  const link = [...block.querySelectorAll('a[href]')]
    .find((a) => a.getAttribute('href').includes('/content/dam/'));
  if (!link) return null;
  let path = link.getAttribute('href');
  try {
    path = new URL(path, window.location.href).pathname;
  } catch (e) {
    // keep the authored value
  }
  const linkRow = link.closest('.offer > div');
  const otherRows = [...block.children].filter((row) => row !== linkRow);
  const variationRow = otherRows.find((row) => row.textContent.trim());
  const variation = variationRow ? variationRow.textContent.trim() : 'main';
  return { path, variation: variation || 'main' };
}

async function fetchOffer({ path, variation }) {
  const url = `${AEM_PUBLISH}${PERSISTED_QUERY};path=${path};variation=${variation}`
    + `;ts=${Math.random() * 1000}`;
  try {
    const resp = await fetch(url, { credentials: 'include' });
    if (!resp.ok) return null;
    const json = await resp.json();
    return json?.data?.offerByPath?.item || null;
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to fetch offer content fragment', e);
    return null;
  }
}

function fromFragment(item, copy, action) {
  if (item.headline) {
    const h4 = document.createElement('h4');
    h4.textContent = item.headline;
    copy.querySelector('.offer-title').append(h4);
  }
  const detail = item.detail?.plaintext;
  if (detail) {
    const p = document.createElement('p');
    p.textContent = detail;
    copy.querySelector('.offer-detail').append(p);
  }
  if (item.callToAction) {
    const p = document.createElement('p');
    p.className = 'button-wrapper';
    const a = document.createElement('a');
    a.className = 'button secondary';
    a.href = item.ctaUrl || '#';
    a.title = item.callToAction;
    a.textContent = item.callToAction;
    p.append(a);
    action.append(p);
  }
}

function fromAuthored(block, copy, action) {
  const nodes = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    if (cell.children.length) {
      nodes.push(...cell.children);
    } else if (cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      nodes.push(p);
    }
  });
  nodes.forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) && !copy.querySelector('.offer-title').childElementCount) {
      copy.querySelector('.offer-title').append(node);
    } else if (node.querySelector('a') || node.matches('a')) {
      action.append(node);
    } else {
      copy.querySelector('.offer-detail').append(node);
    }
  });
}

export default async function decorate(block) {
  if (block.querySelector('.offer-content')) return;
  const ref = readFragmentRef(block);

  const content = slot('offer-content');
  const copy = slot('offer-copy');
  copy.append(slot('offer-title'), slot('offer-detail'));
  const action = slot('offer-action');

  if (ref) {
    const item = await fetchOffer(ref);
    if (item) fromFragment(item, copy, action);
  } else {
    fromAuthored(block, copy, action);
  }

  content.append(copy, action);
  block.replaceChildren(content);
}
