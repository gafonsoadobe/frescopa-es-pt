---
id: article
version: 0.1.0
lifecycle: interim
---

# Article

## 1. Requirements

## 2. Rules and reasons

article teaser on a brand-red panel: headline and detail of an AEM content
fragment (the source's own block of the same name).

Authoring rows (the source model, one cell each):
  1. link to the article content fragment (`/content/dam/.../articles/<name>`)
  2. fragment variation (empty = `main`)
  3. snapshot of the fragment: headline heading + detail paragraph (the text as captured)
The snapshot renders immediately; the fragment is then read through the same AEM
publish persisted query the source calls (stardust/dynamic-features.md row 3,
embed-passthrough) and, when it answers, its title and plain text replace the snapshot.

@ew-exempt <a> row 1 — content-fragment reference (data), never displayed
@ew-exempt row 2 — fragment variation name (metadata), never displayed
