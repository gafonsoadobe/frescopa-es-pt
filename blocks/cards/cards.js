/**
 * cards — the source's own `cards` block: one card per row, an image cell and a body cell.
 *
 * Authoring rows (the source model): | picture (or a link to an image URL) | body |
 * Cells are classified by content, never by index: a cell holding only a picture (or a
 * bare link to an image asset, as the subscription page authors its delivery-tier images)
 * is the card image, every other cell is the card body. Empty cells are dropped.
 *
 * Section styles (section-metadata `style`) set the layout, as on the source:
 *   numbered (sustainability, subscription) | home (feature cards) | card-tiles (index tiles)
 *   | background (tiles after another section). Default: auto-fill grid.
 */
const IMAGE_URL = /\.(avif|gif|jpe?g|png|svg|webp)(\?.*)?$/i;

// the aem.js createOptimizedPicture contract (webp source + original-format fallback),
// inlined so the block stays import-free
function optimizedPicture(src, alt, width) {
  const url = new URL(src, window.location.href);
  const ext = url.pathname.split('.').pop();
  const picture = document.createElement('picture');
  const source = document.createElement('source');
  source.type = 'image/webp';
  source.srcset = `${url.pathname}?width=${width}&format=webply&optimize=medium`;
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.alt = alt;
  img.src = `${url.pathname}?width=${width}&format=${ext}&optimize=medium`;
  picture.append(source, img);
  return picture;
}

function isSameOrigin(src) {
  try {
    return new URL(src, window.location.href).origin === window.location.origin;
  } catch (e) {
    return false;
  }
}

// a cell whose only content is a link to an image asset becomes a picture
function linkToPicture(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1 || cell.querySelector('picture, img')) return;
  const a = links[0];
  if (cell.textContent.trim() !== a.textContent.trim() || !IMAGE_URL.test(a.href)) return;
  const picture = document.createElement('picture');
  const img = document.createElement('img');
  img.src = a.href;
  img.alt = '';
  img.loading = 'lazy';
  picture.append(img);
  cell.replaceChildren(picture);
}

function isImageCell(cell) {
  const pics = cell.querySelectorAll('picture, img');
  return pics.length > 0 && !cell.textContent.trim()
    && !cell.querySelector('h1, h2, h3, h4, h5, h6, a');
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    [...row.children].forEach((cell) => {
      linkToPicture(cell);
      if (!cell.textContent.trim() && !cell.querySelector('picture, img')) return;
      if (isImageCell(cell)) {
        const picture = cell.querySelector('picture') || cell.querySelector('img');
        cell.replaceChildren(picture);
        cell.className = 'cards-card-image';
      } else {
        cell.className = 'cards-card-body';
      }
      li.append(cell);
    });
    if (li.childElementCount) ul.append(li);
  });

  ul.querySelectorAll('.cards-card-image img').forEach((img) => {
    // cross-origin (delivery-tier) images cannot be resized by this site: keep them as-is
    if (!isSameOrigin(img.src)) return;
    const optimized = optimizedPicture(img.src, img.alt, 750);
    const target = img.closest('picture') || img;
    target.replaceWith(optimized);
  });

  block.replaceChildren(ul);
}
