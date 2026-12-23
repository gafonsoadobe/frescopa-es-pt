/**
 * sticky-cta — a floating call-to-action pinned to the bottom-left of the
 * viewport, its icon inside the link (the source's own `sticky-cta` block).
 *
 * Authoring rows (the source model, one cell each):
 *   1. picture (the icon) · 2. the CTA link
 * Classified by content: the first picture/img is the icon, the first link
 * paragraph is the CTA (the paragraph moves whole, the icon moves into its link).
 */

export default function decorate(block) {
  const icon = block.querySelector('picture') || block.querySelector('img');
  const link = block.querySelector('a[href]');
  if (!link) return;
  const par = link.closest('p');
  const bar = document.createElement('div');
  bar.className = 'sticky-cta-bar';
  bar.append(par || link);
  if (icon) link.prepend(icon);
  block.replaceChildren(bar);
}
