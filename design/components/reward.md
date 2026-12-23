---
id: reward
version: 0.1.0
lifecycle: interim
---

# Reward

## 1. Requirements

## 2. Rules and reasons

gift/rewards banner: illustrated background (CSS), title + copy on the left,
one secondary CTA on the right (the source's own `reward` block).

Authoring rows (the source model, one cell each, empty rows allowed):
  1. banner picture · 2. (empty) · 3. title heading · 4. description
  5. (empty) · 6. CTA link (`<em>` = secondary button) · 7. (empty)
Rows are classified by content, never by index: the first heading is the title, a
paragraph holding a link is the CTA, any other text is description.

  source CSS styles no variant, so neither does this block)
@ew-exempt <picture> banner image (row 1) — authored but never displayed, as on the source;
  the banner art is the block CSS background
