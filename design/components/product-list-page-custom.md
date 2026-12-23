---
id: product-list-page-custom
version: 0.1.0
lifecycle: interim
---

# Product list page custom

## 1. Requirements

## 2. Rules and reasons

catalog product grid (the source's own block of the
same name): count, sort menu, mobile filter/sort toolbar, product tiles and
pagination.

Authoring rows:
  - config rows `category | <id>` and `urlPath | <category path>` (the source model)
  - one row per product, the static snapshot of the catalog (prices as captured):
    picture | name link | description link | price
    (cells may be merged; classified by content: picture, first link = name,
    second link = description, link-free text = price)
When the site serves the commerce config (`/config.json`: commerce-endpoint +
headers.cs) the block passes through to the same catalog service the source
calls and refreshes the snapshot prices by SKU; otherwise the snapshot stands.

@ew-exempt config rows (category, urlPath) — text-as-metadata, never displayed
