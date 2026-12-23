# Site guide — frescopa.coffee → main--d83ff13f--aemcoder.aem.live

> Generated 2026-12-23 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-22 to 2026-12-23. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 98 pages in `content/` (95 deployed, 3 verified).
- **Blocks:** 19 in `blocks/`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `teaser` block, and what do I re-check if I change it?"
- "Build a new `catalog` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from frescopa.coffee, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/about-us` contain on the old site?"

## Open before go-live

- Confirm the commerce catalog and AEM GraphQL endpoints allow the new origin (CORS), then decide whether the new host serves `/config.json`.
- Confirm the Adobe Forms submit endpoint accepts submissions from the new origin.
- Choose the authentication backend for the header sign-in, and whether cart and checkout go live.
- Turn on the analytics / tag parts you want in stardust/martech-contract.json (all shipped disabled; see stardust/martech-handoff.md).
- Review the 23 links repointed to frescopa.coffee (product pages outside this migration) once those pages move.

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| product data from Adobe Commerce catalog service + aemshop GraphQL (product-list blocks, … | interim | ASSUMPTION (hands-off): keep calling the same public commerce endpoints from the new host; owner confirms CORS/allow-list for the new origin |
| content fragments via AEM GraphQL persisted queries (offer, quiz fragments) | interim | ASSUMPTION: same publish-p149891 persisted queries; owner confirms CORS for the new host |
| Adobe adaptive forms (enquire, signup, contact, machines wizard) | interim | ASSUMPTION: forms.adobe.com form definitions kept, submission to the same AEM Forms service; owner confirms the submit endpoint accepts the new origin |
| header sign-in form (2 fields, JS-wired) | scaffolded-awaiting-owner | ASSUMPTION: the sign-in UI ships per the header contract; authentication backend stays an owner decision (no credentials captured or sent) |
| cart / prices (commerce drop-ins) | interim | ASSUMPTION: prices and cart icon render as captured; live cart/checkout needs the owner's commerce backend on the new host — undecided, revisit at rollout |
| analytics / tags (Adobe Commerce events collector, adobeDataLayer) | scaffolded-awaiting-owner | Owner: turn on in `stardust/martech-contract.json` (all parts disabled); no CMP and no tag manager found on the source |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Reward band copy overflows the viewport below 900px — applied (`stardust/replica/inconsistency-register.md`)
- **R-02** Article teaser overflows the viewport below ~800px — applied (`stardust/replica/inconsistency-register.md`)
- **R-03** Half-height teaser clips its own title below 900px — applied (`stardust/replica/inconsistency-register.md`)
- **R-04** Full-height teaser clips its description and hides its CTA below 900px — applied (`stardust/replica/inconsistency-register.md`)
- **R-05** Half-height teaser clips its description below 900px — applied (`stardust/replica/inconsistency-register.md`)
- **Decision:** Link-audit decision (E2, 2026-12-23) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| article | article teaser on a brand-red panel | 5 | — |
| cards | the source's own `cards` block | 16 | — |
| columns |  | 4 | — |
| dm-scene7-template | a Dynamic Media Scene7 image template shown as a plain full-width image | 1 | — |
| form | Adobe adaptive form | 17 | narrow* |
| hero |  | 1 | — |
| offer | beige promotional band | 6 | — |
| product-list-page | search-type product list | 4 | — |
| product-list-page-custom | catalog product grid | 20 | — |
| quiz | Coffee quiz — questions come from an AEM content fragment, fetched at load through the AEM publish persisted query `frescopa/QuizByPath` | 4 | — |
| reward | gift/rewards banner | 6 | light, left |
| sticky-cta | a floating call-to-action pinned to the bottom-left of the viewport, its icon inside the link | 2 | — |
| store-locator | Store locator — heading, "find a location" search panel and a Google Maps canvas | 14 | — |
| teaser | full-width rounded banner | 51 | left, half-height, light, frescopa-background-blue, frescopa-background-yellow, dark, right, bg-spectrum-red-700*, frescopa-background-red, frescopa-background-black* |
| video | the source's video blocks | 4 | inline |

In `blocks/` but used by no content document: widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| catalog | — | — |
| category | — | — |
| chrome | — | — |
| empty | — | — |
| form | — | — |
| landing | — | — |
| locations | — | — |
| machines | — | — |
| program | — | — |
| quiz | — | — |
| static | — | — |
| sustainability | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
