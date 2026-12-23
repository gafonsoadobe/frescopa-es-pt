/**
 * video — the source's video blocks (`dm-video` on /sustainability, `video` on its
 * locale siblings): one authored link to a video, optionally a poster picture.
 *
 * Authoring (cells classified by content, never by index; empty rows allowed):
 *   - a link to the video: a Dynamic Media `/play` player URL or a direct mp4/webm/ogg
 *   - optional: a poster picture
 * Delivery (embed passthrough, dynamic-features rows cr-video-player / v-runtime-iframe):
 *   - `/play` URL -> the DM player in an iframe with the FULL authored URL, so the
 *     player's own query (autoplay, muted, mode, customcss, lang) behaves as on the source
 *     (`autoplay=true&muted=true` autoplays muted; without it the player waits for a click)
 *   - direct media -> native <video controls> with the poster
 * @variants inline (the source `video inline` card grid: one card per row, the poster
 *   picture (3:2, top-aligned) fills the 16:9 card at rest, optional title/description;
 *   the source's VideoJS player never paints over its poster (it errors on the DASH
 *   manifest and sits under the poster), so the card is the poster, with no click
 *   behaviour, exactly as on the source)
 * @ew-exempt <a> video URL — a media reference rendered as the player, never as text
 */

const MEDIA_EXT = /\.(mp4|webm|ogg|ogv)(\?|$)/i;
const MIME = {
  mp4: 'video/mp4', webm: 'video/webm', ogg: 'video/ogg', ogv: 'video/ogg',
};
const ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';

function findUrl(block) {
  const a = block.querySelector('a[href]');
  if (a) return a.href;
  const match = block.textContent.match(/https?:\/\/[^\s<>"']+/i);
  return match ? match[0] : '';
}

function resolve(raw) {
  try {
    const u = new URL(raw, window.location.href);
    if (/\/play\/?$/i.test(u.pathname)) return { href: u.href, mode: 'iframe' };
    return { href: u.href, mode: 'progressive' };
  } catch (e) {
    return { href: raw, mode: 'progressive' };
  }
}

function createIframe(href) {
  const wrap = document.createElement('div');
  wrap.className = 'video-iframe-wrap';
  const iframe = document.createElement('iframe');
  iframe.className = 'video-iframe';
  iframe.src = href;
  iframe.title = 'Video';
  iframe.loading = 'lazy';
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', ALLOW);
  wrap.append(iframe);
  return wrap;
}

function createPlayer(href, poster) {
  const video = document.createElement('video');
  video.className = 'video-player';
  video.controls = true;
  video.preload = 'metadata';
  video.playsInline = true;
  const img = poster?.querySelector('img') || poster;
  if (img?.src) video.poster = img.currentSrc || img.src;
  const source = document.createElement('source');
  source.src = href;
  const ext = (href.match(MEDIA_EXT) || [])[1];
  if (ext) source.type = MIME[ext.toLowerCase()];
  video.append(source);
  return video;
}

// one video card per authored row (the source `video inline` card grid)
function createCard(row) {
  if (!findUrl(row)) return null;
  const poster = row.querySelector('picture') || row.querySelector('img');
  const title = row.querySelector('h1, h2, h3, h4, h5, h6');
  const texts = [...row.querySelectorAll('p')].filter((p) => p.textContent.trim()
    && !p.querySelector('a, picture, img'));

  const li = document.createElement('li');
  li.className = 'video-card-grid-item';
  const article = document.createElement('article');
  article.className = 'video-card';
  const container = document.createElement('div');
  container.className = 'video-container';
  if (poster) container.append(poster);
  article.append(container);

  if (title || texts.length) {
    const content = document.createElement('div');
    content.className = 'video-card-content';
    if (title) {
      title.classList.add('video-card-title');
      content.append(title);
    }
    texts.forEach((p) => {
      p.classList.add('video-card-description');
      content.append(p);
    });
    article.append(content);
  }
  li.append(article);
  return li;
}

export default function decorate(block) {
  if (block.classList.contains('inline')) {
    const ul = document.createElement('ul');
    ul.className = 'video-card-grid';
    [...block.children].forEach((row) => {
      const card = createCard(row);
      if (card) ul.append(card);
    });
    if (ul.childElementCount) block.replaceChildren(ul);
    return;
  }

  const raw = findUrl(block);
  if (!raw) return;
  const { href, mode } = resolve(raw);
  const poster = block.querySelector('picture') || block.querySelector('img');

  let content;
  if (mode === 'iframe') {
    content = createIframe(href);
  } else if (MEDIA_EXT.test(href) || poster) {
    content = createPlayer(href, poster);
  } else {
    content = createIframe(href);
  }
  block.replaceChildren(content);
}
