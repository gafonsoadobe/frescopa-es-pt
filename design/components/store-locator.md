---
id: store-locator
version: 0.1.0
lifecycle: interim
---

# Store locator

## 1. Requirements

## 2. Rules and reasons

Contract: design/components/store-locator.json

Source block `store-locator` (https://frescopa.coffee/blocks/store-locator/), used by /locations,
its en/fr/es/jp siblings and the home page. Kept general: the title, label, placeholder and button
come from the authored rows; nothing is page-specific.

Authored structure (as the source authors it): one cell per row — optional media/link row (the
home page's holdingcup.png link; empty on /locations, so omitted there), title, search label,
placeholder, button label. Rows are classified by content (media row = picture/img or a bare
link), never by index, so an omitted row does not shift the others.

Map: dynamic-features.md row v-store-locator-map, embed passthrough — the source's public Maps JS
key and options (center 36.121, -115.170, zoom 17, greyscale styles, InfoWindow). The key is not
billing-enabled; Google renders its development-mode tiles and load-error dialog, as on the source.
The Maps script loads once per page, when the first map nears the viewport.

@ew-exempt placeholder (attribute) and button label (EW7) — see the block JS header.
