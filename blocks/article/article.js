/**
 * article — article teaser on a brand-red panel: headline and detail of an AEM content
 * fragment (the source's own block of the same name).
 *
 * Authoring rows (the source model, one cell each):
 *   1. link to the article content fragment (`/content/dam/.../articles/<name>`)
 *   2. fragment variation (empty = `main`)
 *   3. snapshot of the fragment: headline heading + detail paragraph (the text as captured)
 * The snapshot renders immediately; the fragment is then read through the same AEM
 * publish persisted query the source calls (stardust/dynamic-features.md row 3,
 * embed-passthrough) and, when it answers, its title and plain text replace the snapshot.
 *
 * @ew-exempt <a> row 1 — content-fragment reference (data), never displayed
 * @ew-exempt row 2 — fragment variation name (metadata), never displayed
 */

const AEM_PUBLISH = 'https://publish-p149891-e1546481.adobeaemcloud.com';
const PERSISTED_QUERY = '/graphql/execute.json/frescopa/ArticleByPath';

async function fetchArticle(path, variation) {
  const url = `${AEM_PUBLISH}${PERSISTED_QUERY};path=${path};variation=${variation}`;
  try {
    const resp = await fetch(url, { credentials: 'include' });
    if (!resp.ok) return null;
    const json = await resp.json();
    return (json && json.data && json.data.articleByPath && json.data.articleByPath.item) || null;
  } catch {
    return null;
  }
}

export default async function decorate(block) {
  const rows = [...block.children];
  const link = rows[0] && rows[0].querySelector('a');
  const path = link ? link.getAttribute('href') : (rows[0] && rows[0].textContent.trim()) || '';
  const variation = (rows[1] && rows[1].textContent.trim()) || 'main';

  const snapshot = rows.slice(2).flatMap((r) => [...r.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]);
  const heading = snapshot.find((n) => /^H[1-6]$/.test(n.tagName)) || document.createElement('h4');
  const detail = snapshot.find((n) => n.tagName === 'P' && n.textContent.trim())
    || document.createElement('p');
  heading.classList.add('headline');
  detail.classList.add('detail');

  const inner = document.createElement('div');
  inner.append(heading, detail);
  const content = document.createElement('div');
  content.className = 'article-content';
  content.append(inner);
  block.replaceChildren(content);

  if (!path.startsWith('/content/dam/')) return;
  const item = await fetchArticle(path, variation);
  if (item && item.title) heading.textContent = item.title;
  if (item && item.content && item.content.plaintext) {
    detail.textContent = item.content.plaintext;
  }
}
