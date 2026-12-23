<!-- stardust provenance: skill=stardust:dynamics · phase=triage (curated, hands-off) · 2026-12-22 · from stardust/dynamics/dynamic-features.generated-plan.md (38 draft rows) + stardust/current/_dynamics.json + stardust/chrome/header-contract.json + stardust/martech-contract.json -->
# Dynamic features — frescopa.coffee

## Listings contract
Product grids (`product-list-page`, `product-list-page-custom`) are fed by the Adobe Commerce catalog service (catalog-service-sandbox.adobe.io / www.aemshop.net GraphQL), not by a query index: no listing reads `/query-index.json`. Listing pages emit no extra `<meta>` fields. The one index-backed consumer is site search (row 9), which reads `/query-index.json` (title, description, image, path) over the migrated pages.

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | d-config-json | first-party `/config.json` (commerce/store config read by scripts) | D | 98/98 | data-fed | content | self | pending | sheet-sync | none — sync from the source origin | dead on target (404); `_dynamics.json` |
| 2 | a-commerce-catalog | product data from Adobe Commerce catalog service + aemshop GraphQL (product-list blocks, offer/reward) | A | 7/12 probed (product, home, offer pages) | embed-passthrough | widget | needs-backend | interim | inspect → endpoint passthrough | ASSUMPTION (hands-off): keep calling the same public commerce endpoints from the new host; owner confirms CORS/allow-list for the new origin | hosts catalog-service-sandbox.adobe.io, www.aemshop.net, commerce.adobedc.net |
| 3 | a-aem-graphql-offers | content fragments via AEM GraphQL persisted queries (offer, quiz fragments) | A | 3/12 | embed-passthrough | widget | needs-backend | interim | inspect → endpoint passthrough | ASSUMPTION: same publish-p149891 persisted queries; owner confirms CORS for the new host | publish-p149891-e1546481.adobeaemcloud.com `/graphql/execute.json/frescopa/OfferByPath` |
| 4 | a-dm-assets | Dynamic Media / AEM delivery assets (images, scene7 template, dm-video) | T→V | 5/12 | embed-passthrough | content | self | pending | media-as-url | none — public delivery URLs kept | delivery-p149891-e1546481/2, delivery-p154720-e1630809, s7d1.scene7.com |
| 5 | a-adobedatalayer | `adobeDataLayer` settings object | A | 12/12 | static-snapshot | content | self | pending | read-settings | none — carried by the martech runtime (off) | `window.adobeDataLayer` |
| 6 | f-adaptive-forms | Adobe adaptive forms (enquire, signup, contact, machines wizard) | F | 17 pages (form block) | embed-passthrough | embed | needs-backend | interim | embed-passthrough | ASSUMPTION: forms.adobe.com form definitions kept, submission to the same AEM Forms service; owner confirms the submit endpoint accepts the new origin | forms.adobe.com; `form`, `embed-adaptive-form` blocks |
| 7 | f-signin-form | header sign-in form (2 fields, JS-wired) | F/X | 98/98 | rebuild-native | widget | needs-backend | scaffolded-awaiting-owner | chrome-interaction | ASSUMPTION: the sign-in UI ships per the header contract; authentication backend stays an owner decision (no credentials captured or sent) | header-contract account control; `signIn_form` |
| 8 | m-header-chrome | header drawer (390) + account menu popup | M | 98/98 | rebuild-native | runtime | self | pending | chrome-interaction | none — the header contract is the spec | stardust/chrome/header-contract.json |
| 9 | s-site-search | header search + /search results page | S | 98/98 | index-backed | widget | self | pending | search-index-backed | none — corpus = migrated pages (smaller than source is a parity note) | form → /search; `helix-query.yaml` needed |
| 10 | cr-video-player | VideoJS player chrome on sustainability pages | CR/V | 4 pages | embed-passthrough | content | self | pending | media-as-url | none — player URL kept, controls are the player's own | `video`, `dm-video` blocks; vjs-* slots |
| 11 | v-store-locator-map | Google Maps store locator (home, locations) | V | 20 pages | embed-passthrough | widget | self | pending | media-as-url | none — public Maps JS API key as on source (source itself shows a Maps load-error dialog; replicate as captured) | maps.googleapis.com; `store-locator` block |
| 12 | cr-empty-main | main empty at load (`en/locations/locationslist`, `locations/locationlist`) | CR | 2 pages | static-snapshot | content | self | pending | settled-dom-snapshot | none — the source renders an empty main after settling too (vision check: header/footer only); migrated as captured, no fabricated copy | `_dynamics.json` MAIN-EMPTY-AT-LOAD; vision check |
| 13 | v-runtime-iframe | runtime-injected iframe (sustainability video) | V | 1/12 | embed-passthrough | embed | self | pending | embed-passthrough | none — src resolved from the rendered capture `stardust/current/pages/sustainability.html` | iframe without src at load |
| 14 | x-commerce-cart | cart / prices (commerce drop-ins) | X | 7/12 | static-snapshot | content | needs-backend | interim | settled-dom-snapshot | ASSUMPTION: prices and cart icon render as captured; live cart/checkout needs the owner's commerce backend on the new host — undecided, revisit at rollout | commerce signals cart:true, prices |
| 15 | t-martech | analytics / tags (Adobe Commerce events collector, adobeDataLayer) | T | 12/12 | embed-passthrough | runtime | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | Owner: turn on in `stardust/martech-contract.json` (all parts disabled); no CMP and no tag manager found on the source | commerce.adobedc.net; stardust/martech-handoff.md |

## Decision batch
One message to the owner (hands-off: each is a named assumption, the interim path ships):
1. **Commerce backend** (rows 2, 14): allow the new host on the Adobe Commerce catalog service / aemshop GraphQL and decide whether cart and checkout go live on the new site.
2. **AEM GraphQL + Forms** (rows 3, 6): allow the new origin on the publish-p149891 persisted queries and the AEM Forms submit service.
3. **Sign-in** (row 7): which authentication service the account menu signs in to.
4. **Tags** (row 15): which parts of the carried-over martech contract to enable (everything ships disabled).

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none: no row is decided out (a hands-off run cannot decide out; every row has an interim path) | — |

## B2 re-verification (2026-12-23)

Fresh `dynamics-detect.mjs --from-state --reach` (35 findings) and `dynamics-plan.mjs --target-origin main--d83ff13f--aemcoder.aem.page --migrated --martech --chrome` (38 draft rows) map onto the 15 curated rows above: third-party hosts → rows 2–4/6/14, video-js slots → row 10, `/config.json` → row 1, forms → rows 6–7, header drawer/search/account → rows 8/9/7, maps → row 11, runtime iframe → row 13, main-empty → row 12. One new signal, Adobe Analytics / Experience Cloud ID, belongs to row 15 (`t-martech`): carried over through `scripts/martech.js`, every contract part disabled, owner switch (`stardust/martech-handoff.md`). No new row.
