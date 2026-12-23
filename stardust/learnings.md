# Learnings — frescopa.coffee replica run (2026-12-23)

### Path-A archetype rows resolve to a trailing-slash URL that 404s
- failure class: path-safety
- evidence: 11 coverage rows (the 12 archetypes minus home, plus /nav) carry `source.migratedHtml` `stardust/migrated/<slug>/index.html`; `publicUrl()` (rollout/lib.mjs) derives `/<slug>/` as a folder index, while deploy shipped the leaf `content/<slug>.html` served at `/<slug>`. verify.mjs reports `HTTP 404`, optimize.mjs silently skipped them (87/98 inspected), done-check lists them `pages_not_live:11` — all 11 answer 200 at their real path and passed gate-all at 1440 and 360.
- proposed change: `skills/rollout/scripts/lib.mjs` `publicUrl` — prefer the coverage row's `path` (or `delivery.deployedUrl`) over the migrated-file shape; `skills/migrate/SKILL.md` § Path A — record the leaf delivered path in `_meta.json` so inventory writes it.
- status: pending

### Source-parity heading outline is flagged P1 by verify and optimize
- failure class: source-parity-gap
- evidence: 75 source pages render no `<h1>`, 12 render only an empty script-built `<h1>`; replica keeps the outline verbatim. optimize.mjs tags title/description/JSON-LD parity but not `seo/single-h1`, so 87 P1s were accepted by hand (`findings.mjs resolve … --status accepted`); verify.mjs never flips those rows to `verified` (95 stay `deployed`), which done-check reports as `pages_unfinished`.
- proposed change: `skills/rollout/scripts/optimize.mjs` `parityReason` — add `single-h1` (count of non-empty `<h1>` in the capture sidecar equals the delivered count); `skills/rollout/scripts/verify.mjs` — read the same parity before failing the h1 check.
- status: pending

### Header open states first compared after the rollout ended
- failure class: chrome-parity
- evidence: chrome-compare on the published origin at H-report (stardust/chrome/header-parity.json): mobile drawer item pitch 24 px vs the source's 34 px (38.5 %), sign-in panel layout differs (23.4 %); the foundation gate (chrome-parity.mjs, closed header) passed at C0, so the open states were never compared before 98 pages shipped.
- proposed change: `skills/replica/reference/handoff-contract.md` § 3 row C, unit C0 — add `chrome-explore` + `chrome-compare --profile replica` on the preview URL to the foundation-first gate, before `foundation-freeze.mjs freeze`.
- status: pending
