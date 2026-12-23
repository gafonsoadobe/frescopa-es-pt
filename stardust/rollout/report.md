# Rollout report — frescopa.coffee → aem-eds (2026-12-23)

```
rollout — https://frescopa.coffee/ → aem-eds (main--d83ff13f--aemcoder.aem.live)
Pages       98 total · 3 verified · 95 deployed · 0 pending · 0 content-pending · 0 stale · 0 failed
Templates   19 coverage templates (12 page types), every template 100 % delivered
Blocks      15 authored blocks in use (25 variants) + header/footer/fragment; library published to DA (library/blocks, library/templates)
Quality     health 91/100 · open P1 0 / P2 1 / P3 4 · 216 source-parity findings (informational)
Pixel table deployed 1440: 98/98 PASS (97 + 1 documented override; pixel-only 97/98) · 360: 98/98 PASS (97 + 1 override)
            prototypes: 12/12 archetypes gated at 1440 and 360 in recreate (stardust/replica/progress.json)
            wide 2560 report: 82 pass / 0 over / 16 unmeasured (source reference unstable)
Design      drift advisory only; inconsistency register R-01..R-03 applied (360 overflow clips, machines teaser title)
To deliver  none
Content     0 pages awaiting content track
Dynamics    17/17 parity checks PASS on aem.live (stardust/qa/dynamics-report.md)
```

The 2 plan pages not delivered are `/en/products/default` and `/es/products/default`: the source
serves them as empty pages (EmptyPageError, possible soft-404) in every crawl of the run
(stardust/current/_crawl-log.json), so they were never captured. Every captured page is delivered.

## Why 95 rows read `deployed`, not `verified`

`verify.mjs` requires exactly one `<h1>`. 75 source pages render no `<h1>` and 12 render only an
empty script-built one; replica keeps the outline verbatim (optimize: 87 `single-h1` findings
accepted as source parity). 11 Path-A archetype rows (`<slug>/index.html` renders) are fetched by
verify and done-check at a trailing-slash URL (`/about-us/`) that the platform 404s; the real
paths (`/about-us`) answer 200 and passed the published-origin gate at both widths. No row failed
a real render, gate or content check.

## Links (E2)

30 root-relative targets outside the tree: 7 mapped to the in-scope page with the same content,
23 repointed to the source site (17 commerce product pages + 1 article that answer 200 there; 5
that 404 on the source too, kept as source parity). 41/41 internal targets answer 200 on aem.live.
Decision: stardust/direction.md § Link-audit decision.

## Dynamic parity

| feature | status | owner action |
|---|---|---|
| Commerce product lists, offers/rewards (AEM GraphQL) | interim — same public endpoints | confirm CORS / allow-list for the new origin |
| Adaptive forms (enquire, signup, contact, machines) | interim — same form service | confirm the submit endpoint accepts the new origin |
| Header sign-in | scaffolded, awaiting owner | choose the authentication backend |
| Cart / prices | interim — captured state | decide whether cart and checkout go live on the new site |
| `/config.json` commerce config | interim | decide whether the new host serves it |
| Analytics / tags, adobeDataLayer, consent | scaffolded, all parts off | enable parts in stardust/martech-contract.json |
| Search, header drawer, video, store locator, Dynamic Media | done | — |

## Owner actions

- Confirm the commerce catalog and AEM GraphQL endpoints allow the new origin (CORS), then decide whether the new host serves `/config.json`.
- Confirm the Adobe Forms submit endpoint accepts submissions from the new origin.
- Choose the authentication backend for the header sign-in, and whether cart and checkout go live.
- Turn on the analytics / tag parts you want in stardust/martech-contract.json (all shipped disabled; see stardust/martech-handoff.md).
- Review the 23 links repointed to frescopa.coffee (product pages outside this migration) once those pages move.
