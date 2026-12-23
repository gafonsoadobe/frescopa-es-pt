/**
 * footer — the Frescopa site footer, template-slotted from the replica canon.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import t from '../../scripts/i18n.js';

const LOCALES = ['es', 'fr', 'jp', 'de', 'pt-br'];
const HOME_LABEL = 'Home - Frescopa';

/**
 * Resolves a chrome document path for the current locale (/fr/footer on /fr/*).
 * @param {string} key metadata key (footer)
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

function div(className, children = []) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(chromePath('footer'));
  if (!fragment) return;
  const [top, bottom] = fragment.querySelectorAll(':scope > .section');

  // brand column: the logo paragraph gets its own slot; the rest stays in order
  const brand = div('site-footer-brand');
  const cols = div('site-footer-cols');
  if (top) {
    top.querySelectorAll(':scope > .default-content-wrapper').forEach((wrapper) => {
      [...wrapper.children].forEach((child) => {
        const link = child.tagName === 'P' ? child.querySelector('a') : null;
        const isLogo = !brand.children.length && link
          && child.textContent.trim() === link.textContent.trim();
        brand.append(isLogo ? div('site-footer-logo', [child]) : child);
      });
    });
    // link columns: each authored cell becomes one column (reconstructive, by cell)
    top.querySelectorAll('.columns > div > div').forEach((cell) => {
      cols.append(div('site-footer-col', [...cell.childNodes]));
    });
  }

  const bottomRow = div('site-footer-bottom-row');
  if (bottom) {
    bottom.querySelectorAll(':scope > .default-content-wrapper').forEach((wrapper) => {
      bottomRow.append(...wrapper.children);
    });
  }

  // the source decorates every chrome link with a title (its own text when unauthored)
  [brand, cols].forEach((slot) => slot.querySelectorAll('a').forEach((a) => {
    a.title = a.title || a.textContent;
  }));

  brand.querySelectorAll('a').forEach((a) => {
    if (!a.textContent.trim() && !a.getAttribute('aria-label')) {
      a.setAttribute('aria-label', t(HOME_LABEL));
    }
  });

  const footer = div('site-footer', [
    div('site-footer-inner', [
      div('site-footer-top', [brand, cols]),
      div('site-footer-bottom', [bottomRow]),
    ]),
  ]);
  block.replaceChildren(footer);
}
