# Dynamics parity check — https://main--d83ff13f--aemcoder.aem.live — 2026-12-23T06:37:53.161Z

Replayed 17 checks over 16 features · pass 17 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| Adobe Commerce catalog product lists | A | interim | dom-count | PASS | 2 × .product-list-page, .product-list-page-custom (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 s7d1.scene7.com:200×1 |
| Adobe Commerce catalog product lists | A | interim | dom-count | PASS | 1 × .product-list-page, .product-list-page-custom (min 1) |  |
| AEM GraphQL offer/reward fragments | A | interim | dom-count | PASS | 1 × .offer (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| AEM GraphQL offer/reward fragments | A | interim | dom-count | PASS | 1 × .reward (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| Dynamic Media / delivery assets | T→V | done | dom-count | PASS | 26 × main img (min 3) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| Dynamic Media / delivery assets | T→V | done | dom-count | PASS | 1 × .dm-scene7-template (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×2 s7d1.scene7.com:200×1 |
| Adobe adaptive forms (enquire, signup, contact, machines wizard) | F | interim | dom-count | PASS | 6 × .form input, .form textarea, .form select (min 2) |  |
| Adobe adaptive forms (enquire, signup, contact, machines wizard) | F | interim | dom-count | PASS | 1 × .form (min 1) |  |
| header sign-in form | F/X | scaffolded-awaiting-owner | dom-count | PASS | 3 × header .nav-tool (min 2) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| header drawer + account menu | M | done | dom-count | PASS | 1 × header nav (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| header drawer + account menu | M | done | dom-count | PASS | 1 × header nav (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| header search + /search results page | S | done | dom-count | PASS | 1 × header input[name="q"] (min 1) | publish-p149891-e1546481.adobeaemcloud.com:200×1 maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| header search + /search results page | S | done | dom-count | PASS | 1 × header input[name="q"] (min 1) |  |
| video player on sustainability pages | CR/V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 29 (ok) | delivery-p149891-e1546482.adobeaemcloud.com:200×29 s7d1.scene7.com:200×2 :200×4 |
| Google Maps store locator | V | done | dom-count | PASS | 1 × .store-locator (min 1) | maps.googleapis.com:200×23 maps.gstatic.com:200×3 fonts.googleapis.com:200×2 |
| analytics / tags (commerce events collector, adobeDataLayer, Adobe Analytics/ECID) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (4 gated · 2 cross-site host(s) blocked) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (0 gated · 2 cross-site host(s) blocked) |  |

## Features without checks

- first-party /config.json (commerce config) (D) — interim · owner: Decide whether the new host should serve the commerce config (it switches product lists to live catalog calls from the new origin, which needs the catalog service to allow it)
- adobeDataLayer settings (A) — scaffolded-awaiting-owner · owner: Enable in stardust/martech-contract.json
- main empty at load (locations lists) (CR) — done
- runtime-injected sustainability video iframe (V) — done
- cart / prices (X) — interim · owner: Whether cart and checkout go live on the new site
