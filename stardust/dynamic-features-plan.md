<!-- stardust provenance: skill=stardust:dynamics · phase=plan (curated) · 2026-12-22 -->
# Dynamic features plan — frescopa.coffee

Static first, then wire: every row degrades to a working static page; nothing here blocks the static migration.

| phase | rows | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|---|
| data | 1 | `/config.json` synced from the source origin to the target (sheet or code bus) | none (config) | `dynamics-check` 200 on target | — | S |
| interactive | 7, 8 | header drawer, account popup, sign-in UI per header contract | nav document | `chrome-compare --profile replica` | sign-in backend (7) | M |
| search | 9 | `helix-query.yaml` + search widget + /search results page over migrated pages | none (widget) | search-query parity (count + titles) | — | M |
| embeds | 2, 3, 6, 10, 11, 13 | commerce product lists, offer/quiz fragments, adaptive forms, video, maps kept as passthrough | block rows carry the source ids/paths | presence on preview; requests reach the same hosts | CORS/allow-list (2, 3, 6) | M |
| media | 4 | DM/delivery asset URLs kept | images authored as URLs | image presence probe | — | S |
| snapshot | 5, 12, 14 | settled DOM shipped as content | — | content-diff | commerce (14) | S |
| tags | 15 | `scripts/martech.js` scaffolded, all parts disabled | `stardust/martech-contract.json` | `dynamics-check` martech feature: `/` requests no tag host | enable parts | S |
