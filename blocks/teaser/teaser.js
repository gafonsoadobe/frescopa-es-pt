/**
 * teaser — full-width rounded banner: optional background picture, eyebrow,
 * title, description and CTA links over a brand-colour or image ground
 * (the source's own `teaser` block).
 *
 * Authoring rows (the source model, one cell each, empty rows allowed):
 *   1. picture (background) · 2. eyebrow · 3. title heading · 4. long description
 *   5. short description · 6. first CTA link · 7. second CTA link
 * Rows are classified by content, never by index: a picture anywhere is the
 * background, the first heading is the title, link-free text before it is the
 * eyebrow, link paragraphs are CTAs, every other element is description.
 *
 * @variants block class: half-height | left | right | dark | light
 *   | frescopa-background-blue | frescopa-background-yellow | frescopa-background-red
 *   | bg-<token> (default: full height, no ground colour)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

// Existing authored elements, cell by cell (DA-flattened tolerant). Bare text in a
// cell is moved into a <p> (harness/off-pipeline only; DA cells carry elements).
function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].textContent.trim()) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        if (!n.textContent.trim()) return null;
        const p = document.createElement('p');
        p.append(n);
        return p;
      }).filter(Boolean);
    }
    if (kids.length) {
      out.push(...kids);
    } else if (cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const isMedia = (el) => el.matches('picture, img') || (!el.textContent.trim() && el.querySelector('picture, img'));
const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
const hasLink = (el) => el.matches('a') || !!el.querySelector('a');

export default function decorate(block) {
  const nodes = collectNodes(block);
  const titleIndex = nodes.findIndex(isHeading);

  const media = wrapNode(null, 'teaser-media');
  const eyebrow = wrapNode(null, 'teaser-eyebrow');
  const title = wrapNode(null, 'teaser-title');
  const desc = wrapNode(null, 'teaser-desc');
  const cta = wrapNode(null, 'teaser-cta');

  nodes.forEach((node, i) => {
    if (isMedia(node)) {
      if (!media.childElementCount) media.append(node.querySelector('picture') || node);
      return;
    }
    if (i === titleIndex) title.append(node);
    else if (hasLink(node)) cta.append(node);
    else if (titleIndex > -1 && i < titleIndex) eyebrow.append(node);
    else desc.append(node);
  });

  const text = document.createElement('div');
  text.className = 'teaser-text';
  if (eyebrow.childElementCount) text.append(eyebrow);
  text.append(title, desc, cta);

  const content = wrapNode(text, 'teaser-content');
  const onlyTitle = !eyebrow.childElementCount && !desc.childElementCount
    && !cta.childElementCount;
  block.classList.toggle('title-only', onlyTitle);

  block.replaceChildren(...(media.childElementCount ? [media] : []), content);
}
