---
id: product-list-page
version: 0.1.0
lifecycle: interim
---

# Product list page

## 1. Requirements

## 2. Rules and reasons

search-type product list (the source's own block of the same
name, an Adobe Commerce LiveSearch PLP widget). The source authors config rows
only; the widget renders the result set, which on the live site is the empty
state ("0 products" hidden, "Your search returned no results." notice).

Authoring rows: `category | <id>`, `urlPath | <category path>` (the source model).
The block renders the captured snapshot (the empty-result state). When the site
serves the commerce config (`/config.json`: commerce-endpoint + headers.cs) it
passes through to the same catalog service the source calls and, if the category
returns products, replaces the empty state with the live tiles (rows
a-commerce-catalog / x-commerce-cart); otherwise the snapshot stands.

@ew-exempt config rows (category, urlPath) — text-as-metadata, never displayed
@ew-exempt widget UI texts (count, no-results notice) — rendered by the widget,
  never authored on the source
