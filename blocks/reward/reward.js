/**
 * reward — gift/rewards banner: illustrated background (CSS), title + copy on the left,
 * one secondary CTA on the right (the source's own `reward` block).
 *
 * Authoring rows (the source model, one cell each, empty rows allowed):
 *   1. banner picture · 2. (empty) · 3. title heading · 4. description
 *   5. (empty) · 6. CTA link (`<em>` = secondary button) · 7. (empty)
 * Rows are classified by content, never by index: the first heading is the title, a
 * paragraph holding a link is the CTA, any other text is description.
 *
 * @variants block class: light | dark | left | right (the source authors `light left`; the
 *   source CSS styles no variant, so neither does this block)
 * @ew-exempt <picture> banner image (row 1) — authored but never displayed, as on the source;
 *   the banner art is the block CSS background
 */

function slot(className) {
  const div = document.createElement('div');
  div.className = className;
  return div;
}

// Authored elements cell by cell; a bare-text cell (single-paragraph cells are delivered
// unwrapped) is moved into a <p> so it can be slotted and buttonised.
function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    if (cell.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6, p, ul, ol, picture)')) {
      out.push(...cell.children);
    } else if (cell.textContent.trim() || cell.querySelector('picture, img')) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

// The source turns the CTA into a secondary button; the EDS button decorator only sees
// links inside a <p> before the block runs, so apply its classes to the authored anchor.
function buttonise(p) {
  const a = p.querySelector('a[href]');
  if (!a || a.classList.contains('button')) return;
  const wrap = a.closest('strong, em');
  const kind = a.closest('strong') ? 'primary' : 'secondary';
  p.classList.add('button-wrapper');
  a.classList.add('button', kind);
  if (wrap && p.contains(wrap)) wrap.replaceWith(a);
}

export default function decorate(block) {
  if (block.querySelector('.reward-content')) return;
  const nodes = collectNodes(block);

  const content = slot('reward-content');
  const copy = slot('reward-copy');
  const title = slot('reward-title');
  const detail = slot('reward-detail');
  const action = slot('reward-action');
  const hidden = slot('reward-media');

  nodes.forEach((node) => {
    if (node.matches('picture, img') || (node.querySelector('picture, img')
      && !node.textContent.trim())) {
      hidden.append(node);
    } else if (/^H[1-6]$/.test(node.tagName) && !title.childElementCount) {
      title.append(node);
    } else if (node.querySelector('a[href]')) {
      buttonise(node);
      action.append(node);
    } else {
      detail.append(node);
    }
  });

  copy.append(title, detail);
  content.append(copy, action);
  block.replaceChildren(...(hidden.childElementCount ? [hidden] : []), content);
}
