<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-23T01:58:05.082Z · input stardust/current/_dynamics.json (12 pages, 38 findings) · target probe https://main--d83ff13f--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-www-aemshop-net | A | unknown third-party host www.aemshop.net | 12/12 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 12/12 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 3 | a-unknown-third-party-host-publish-p149891-e1546481-adobeaem | A | unknown third-party host publish-p149891-e1546481.adobeaemcloud.com | 3/12 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-catalog-service-sandbox-adobe-io | A | unknown third-party host catalog-service-sandbox.adobe.io | 3/12 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-forms-adobe-com | A | unknown third-party host forms.adobe.com | 2/12 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "forms.adobe.com" |
| 6 | a-unknown-third-party-host-delivery-p149891-e1546481-adobeae | A | unknown third-party host delivery-p149891-e1546481.adobeaemcloud.com | 1/12 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "delivery-p149891-e1546481.adobeaemcloud." |
| 7 | cr-main-empty-at-load-filled-after-client-rendered-page | CR | main empty at load, filled after (client-rendered page) | 2/12 | static-snapshot | content | needs-human-capture | pending | client-rendered-page | human-browser capture; never migrate blank |  |
| 8 | cr-client-rendered-slot-video-js-vjs-paused-vjs-fill | CR | client-rendered slot video-js vjs-paused vjs-fill | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 9 | cr-client-rendered-slot-vjs-loading-spinner | CR | client-rendered slot vjs-loading-spinner | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 10 | cr-client-rendered-slot-vjs-control-bar | CR | client-rendered slot vjs-control-bar | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 11 | cr-client-rendered-slot-vjs-seek-to-live-control-vjs-control | CR | client-rendered slot vjs-seek-to-live-control vjs-control | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 12 | cr-client-rendered-slot-vjs-descriptions-button-vjs-menu-but | CR | client-rendered slot vjs-descriptions-button vjs-menu-button vjs-menu-button-popup | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 13 | cr-client-rendered-slot-vjs-menu | CR | client-rendered slot vjs-menu | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 14 | cr-client-rendered-slot-vjs-menu-content | CR | client-rendered slot vjs-menu-content | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 15 | cr-client-rendered-slot-vjs-menu-item-vjs-selected | CR | client-rendered slot vjs-menu-item vjs-selected | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 16 | cr-client-rendered-slot-vjs-subs-caps-button-vjs-menu-button | CR | client-rendered slot vjs-subs-caps-button vjs-menu-button vjs-menu-button-popup | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 17 | cr-client-rendered-slot-vjs-menu-item-vjs-texttrack-settings | CR | client-rendered slot vjs-menu-item vjs-texttrack-settings | 1/12 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 18 | d-first-party-data-file-get-config-json | D | first-party data file GET /config.json | 12/12 (reach 98/98) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 19 | f-form-signin-form-no-action-js-wired-2-fields | F | form "signIn_form" → no action (JS-wired) (2 fields) | 12/12 | client-only | widget | self | pending | client-compute | none |  |
| 20 | f-form-text-firstname-text-middlename-no-action-js-wired-11- | F | form "text:firstName+text:middleName" → no action (JS-wired) (11 fields) | 1/12 | client-only | widget | self | pending | client-compute | none |  |
| 21 | f-form-text-firstname-text-lastname-no-action-js-wired-5-fie | F | form "text:firstName+text:lastName" → no action (JS-wired) (5 fields) | 1/12 | client-only | widget | self | pending | client-compute | none |  |
| 22 | m-modal-trigger-aria-haspopup-chrome-only-target-outside-dom | M | modal trigger aria-haspopup (chrome only) → target outside DOM at capture | 12/12 (reach 98/98) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 23 | s-site-search-form-search | S | site search form → /search | 12/12 (reach 0/98) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 24 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 12/12 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-unknown-third-party-host-delivery-p149891-e1546481-adobeae | T | unknown third-party host delivery-p149891-e1546481.adobeaemcloud.com | 2/12 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "delivery-p149891-e1546481.adobeaemcloud." |
| 26 | t-unknown-third-party-host-delivery-p149891-e1546482-adobeae | T | unknown third-party host delivery-p149891-e1546482.adobeaemcloud.com | 1/12 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "delivery-p149891-e1546482.adobeaemcloud." |
| 27 | t-unknown-third-party-host-delivery-p154720-e1630809-adobeae | T | unknown third-party host delivery-p154720-e1630809.adobeaemcloud.com | 1/12 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "delivery-p154720-e1630809.adobeaemcloud." |
| 28 | t-unknown-third-party-host-s7d1-scene7-com | T | unknown third-party host s7d1.scene7.com | 1/12 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "s7d1.scene7.com" |
| 29 | v-maps-embedded-map-service | V | maps: embedded map service | 1/12 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 30 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 1/12 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 31 | x-sign-in-account-links | X | sign-in / account links | 12/12 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://frescopa.coffee/accessories" |
| 32 | x-commerce-signals-cart-true-prices-1 | X | commerce signals (cart: true, prices: 1) | 7/12 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 33 | x-commerce-signals-cart-true-prices-0 | X | commerce signals (cart: true, prices: 0) | 3/12 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 34 | x-commerce-signals-cart-true-prices-7 | X | commerce signals (cart: true, prices: 7) | 1/12 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 35 | x-commerce-signals-cart-true-prices-4 | X | commerce signals (cart: true, prices: 4) | 1/12 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 36 | chrome-drawer | M | header drawer: Open navigation (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 37 | chrome-search | S | header search: Search (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |
| 38 | chrome-account | X | header account: account (chrome only) | 1/1 | rebuild-native | widget | needs-backend | pending | chrome-interaction | sign-in on the new host (the menu ships per the contract either way) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 20 row(s) — read-settings, settled-dom-snapshot, sheet-sync, client-compute, chrome-interaction, search-index-backed, media-as-url.
- **One owner decision batch:** 7 row(s) — inspect the XHR, add a vendor row · human-browser capture; never migrate blank · which tags run on the new host; property ids · resolve the runtime src from a rendered capture · sign-in on the new host (the menu ships per the contract either way).
- **Already delivered by the capture pipeline:** 7 row(s) — no work.
- **Host-bound on the target:** 1 of 1 probed API paths — the off-origin data work.
- **Martech:** no CMP · 0/0 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **capture** — 11
- **detect** — 6
- **tags** — 5
- **register** — 5
- **interactive** — 4
- **client tools** — 3
- **data** — 1
- **search** — 1
- **media** — 1
- **embeds** — 1
