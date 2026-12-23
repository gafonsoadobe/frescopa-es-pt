---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-22T23:20:52Z
  againstInput: https://frescopa.coffee/
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://frescopa.coffee/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-22T23:20:52Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(R-01, R-02: 360 overflow clips; R-03: machines 360 teaser title clip; all applied).

Fidelity: ia verbatim · design verbatim · content verbatim.

## Link-audit decision (E2, 2026-12-23)

Internal hrefs whose target is not in this run's fixed 100-page plan (scope extension — the plan is fixed, so repointed regardless of count; map: `stardust/rollout/link-map.tsv`):
- Repointed to the source site (target answers 200 there): 17 commerce product pages `/products/<sku>/<sku>` (acc341, acc511, acc558, acc563, itt743, hbdr212, hbex213, hbmr211, pod311, pod341, pod351, csm5125, csm5131, csm5148, tea103, tea105, tea106) and `/content/dam/frescopa/en/articles/the-magic-of-espresso`.
- Mapped to the in-scope page carrying the same content (the source target itself 404s): `/content/frescopa/es/{coffee,machines,subscription}` → `/es/…`, `/content/frescopa/accessories` → `/accessories`, `/content/dam/frescopa/{fr,ja}/offers/fall-in-love-my-barista-subscription` → the delivered `/content/dam/frescopa/en/offers/…`, nav `/tea` → `/en/tea`.
- Source-dead targets with no in-scope equivalent, repointed to the source URL as captured (source parity, they 404 on the source too): `/signup`, `/blog`, `/es/blog`, `/es/about-us`, `/event-registration`.
Result: `localize-links --check` PASS; 41/41 remaining root-relative targets answer 200 on main--d83ff13f--aemcoder.aem.live; 29 edited documents re-published.
