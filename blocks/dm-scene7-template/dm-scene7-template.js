/**
 * dm-scene7-template — a Dynamic Media Scene7 image template (`/is/image/...`) shown as a
 * plain full-width image (the source's own block of the same name). The Scene7 URL stays
 * the public delivery URL (stardust/dynamic-features.md row 4, media-as-url).
 *
 * Authoring rows (one cell each, as the source authors them):
 *   1. Scene7 image URL (a link, an image or bare text) · 2. optional alt text
 * A missing or non-Scene7 URL leaves the block as authored.
 *
 * @ew-exempt <a> row 1 — the template URL is rendered as the image source, never shown
 */

function urlFromRow(row) {
  if (!row) return '';
  const a = row.querySelector('a[href]');
  if (a) return a.href;
  const img = row.querySelector('img[src]');
  if (img) return img.src;
  return row.textContent.trim();
}

function isScene7Image(href) {
  try {
    const u = new URL(href);
    return /\.scene7\.com$/i.test(u.hostname) && /\/is\/image\//i.test(u.pathname);
  } catch {
    return false;
  }
}

export default function decorate(block) {
  const [urlRow, altRow] = [...block.children];
  const src = urlFromRow(urlRow);
  if (!src || !isScene7Image(src)) return;
  const alt = altRow ? altRow.textContent.trim() : '';

  const noscript = document.createElement('noscript');
  const fallback = document.createElement('a');
  fallback.href = src;
  fallback.textContent = alt || 'Dynamic Media template';
  noscript.append(fallback);

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';

  block.replaceChildren(noscript, img);
}
