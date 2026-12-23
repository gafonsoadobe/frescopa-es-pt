## extract — prep (2026-12-22)

- Crawl of the 100 site-plan pages (`--pages-file stardust/.labs/site-plan.pages --dynamics --wait slow`): 98/100 captured; `en/products/default` and `es/products/default` fail as EmptyPageError (soft-404 on source) and stay out of `pages[]`. Re-run this session because the screenshots are git-ignored (`stardust/.gitignore` `**/screenshots/`) and did not survive the checkpoint — a fresh session that needs them re-crawls or re-shoots.
- Provenance: 98/98 live. Vision check: 98 ok (source-side defects to replicate as captured: FR footer logo broken, FR/JP contact help-banner image broken, Google Maps error dialog in store-locator, broken step-2 image on variations/subscription-var1).
- Page types (12): landing 6 · category 13 · machines 7 · catalog 4 · program 13 · locations 5 · empty 23 · form 10 · chrome 8 · quiz 4 · sustainability 4 · static 1.
- Module candidates (13, from source EDS block names): teaser 51, store-locator 20, product-list-page-custom 20, form 17, cards 16, offer 6, reward 6, article 5, product-list-page 4, columns 4, quiz 4, video 3, sticky-cta 2 → `stardust/migration.json`.
- Census 98 pages × 1440/360; brand surface: primary #00647d, text #58181d, surface #f4e9dc; headings Baskerville (system face, no file), body Roboto (self-hosted woff2 captured); radius 12/20/24/pill; register brand. design-validate exit 0.
- Sizing: contentMaxWidth 1424 (machines 1360) → `stardust/replica/sizing.json`, register candidates noted. Header contract: `stardust/chrome/header-contract.json` (1440: search + account; 390: drawer + search + account).
- Capture gaps: uncaptured first-level targets es 2 (`/es/about-us.html`, `/es/blog.html`) — out of plan scope, recorded as scope debt. No discovery gaps, no redirects.

## replica — preserve-direction (2026-12-22)

- Promoted `stardust/current/design/` → `design/` byte for byte (diff -r identical); root `DESIGN.md`/`PRODUCT.md` symlinks; `design/` added to `.hlxignore`; design-validate exit 0.
- `stardust/direction.md` written (preserve mode). Inconsistency register empty — pure replica (hands-off adopts no audit items).
- No `--target-breakpoints`: source breakpoints kept.
- Dynamics: detect on 12 archetype URLs + reach from the crawl → 38 draft rows; curated into 15 rows in `stardust/dynamic-features.md` (every row has a disposition, none decided-out) and `stardust/dynamic-features-plan.md`. Decision batch: commerce backend/CORS, AEM GraphQL + Forms origin, sign-in, tags — shipped as named hands-off assumptions on interim paths.
- Martech: spec-martech on home + 11 archetypes found no Launch, no OneTrust, no other tag manager; only the Adobe Commerce events collector (commerce.adobedc.net) and `adobeDataLayer`. `dynamics-plan --martech` wrote `stardust/martech-contract.json` (consent model owner-decision, no CMP, 0 routes) and `stardust/martech-handoff.md`; `martech-scaffold.mjs` runs before deploy.

## replica — recreate: index (landing) archetype (2026-12-22)

- Shared layers established: `stardust/prototypes/canon.css` + `canon.js` (tokens, type, header, footer, panels); page layer `index.css`/`index.js`.
- Gate iter3 `--full`: 1440 and 360 both 0.01 % pixel, Δh 0, clipped 0, no overflow, visual flags 0; cap-probe PASS at 2560. One content-diff red (sign-in panel lock icon class not paired by the checker; invisible) → residual-accepted via `rounds.mjs decide`; fix at delivery = icon class containing "icon".
- Register R-01 (applied): reward band clips its 360 overflow (live scrolls to 409 px).
- Google Maps rendered live on both sides (source key/options); tile ordering makes source-spec compare non-deterministic at 1440.
- Motion: 3 observed, 3 implemented, 0 dead. `state.mjs advance index --to approved --by hands-off`.

## replica — recreate: coffee (category) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS (one container per module); 1 invisible content red (header lock icon class) residual-accepted.
- Register R-02 (applied): article box 250 px side padding overflows at 360 (live 524 px) → clipped on `.section--catalog`.
- Canon back-port queue: Roboto 300 only loads with the map (coffee.css overrides); one `.section__inner` per module; icon class on the lock icon.

## replica — recreate: machines archetype (2026-12-23)

- Gate: 1440 0.00 %, 360 0.32 % (R-03 band), Δh 0, clipped 0, no overflow; cap-probe PASS; same invisible lock-icon red, residual-accepted.
- Register R-03 (applied): source clips the 360 teaser title "Frescopa Coffee Machines" by 25 px → title centred per the source's ≥900 px rule.
- Canon back-port queue (add): page-wide `box-sizing: border-box` from the form block, `select { font: inherit }`, scope Roboto 300 to the home page, footer link `title` attributes.
- Remaining archetypes: catalog (en-products), program (subscription), locations, form (contact-us), quiz, sustainability, static (about-us), chrome (nav), empty (search). Brief template used for the parallel agents: one gate job at a time each, canon files read-only.

## replica — recreate: subscription (program) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560; same invisible lock-icon red (and the off-screen 360 "Sign in" chrome extra) residual-accepted.
- Register R-04 (applied): the live 490 px hero clips its description and hides its CTA at 360 → the text column scrolls inside the unchanged box below 900 px (pixel-identical at rest).
- Canon back-port queue (add): hero/teaser module now duplicated in four page layers → one shared module; numbered-section margin + counter reset; block paragraph spacing .5em/1.5625em.

## replica — recreate: en-products (catalog) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560 after splitting heading and block into two module wrappers; same invisible lock-icon red residual-accepted.
- The live LiveSearch widget renders its empty-result state; authored statically from the capture — real results are widget integration at delivery (dynamics row).
- Canon back-port queue (add): header sign-in redirect as a per-page slot.

## replica — recreate: contact-us (form) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560 (5 rows); same invisible lock-icon red residual-accepted.
- Register R-05 (applied): live half-height "Contact Us" hero clips three description lines at 360 → text scrolls inside the unchanged box (R-04 approach).
- Feedback Category select loads with no option selected (contact-us.js reproduces it); submission is a dynamics row for delivery.
- Canon back-port queue (add): one shared form module (.enquiry + .contact-form); teaser module now in five page layers with R-03/R-04/R-05.

## replica — recreate: locations archetype (2026-12-23)

- Gate: 1440 0.02 %, 360 0.04 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560 after one `.section__inner` per wrapper; same invisible lock-icon red residual-accepted.
- Reuses the home page's store-locator module (geometry identical); Google Maps renders live on both sides, tile order makes source-spec compare exit 2 as on index.
- Canon back-port queue (add): `.locator` module and the Maps loader into canon (now duplicated in index and locations).

## replica — recreate: sustainability archetype (2026-12-23)

- Gate: 1440 2.85 % (every differing pixel inside the autoplaying Dynamic Media video; crop-compare 0.00 % elsewhere), 360 0.17 %, Δh 0, clipped 0, no overflow; cap-probe PASS@2560; same invisible lock-icon red residual-accepted.
- Built from the subscription hero + numbered cards plus a new video module (source dm-video.css: 16:9, 8 px radius); identical embed URL.
- Canon back-port queue (add): video module; `p + p` spacing inside hero/card bodies.

## replica — recreate: quiz archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560; same invisible lock-icon red residual-accepted.
- The live quiz loads its questions at runtime from AEM GraphQL (`QuizByPath`); the prototype embeds the four questions verbatim — the delivered block must fetch them (dynamics row). Answer clicks update the step in place, as live.
- Motion: hover 5/5; click 2 parity, 2 unpaired (own class name for the icon-wrapper state; a chrome link transition outside main). The answer buttons' 2 s load fade-in is kept from the source CSS though the observer attaches too late to see it.

## replica — recreate: about-us (static) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow, first round; cap-probe PASS@2560; same invisible lock-icon red residual-accepted.
- One plain text section, canon only plus the source paragraph/list spacing; live reference froze stable only with `reference.mjs freeze --hold-timers` (a local fallback font failed on one capture).
- Canon back-port queue (add): source `p, ul` margins and `p + p` rule site-wide instead of canon's `p { margin: 10px }`.

## replica — recreate: search (empty) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560; same invisible lock-icon red residual-accepted.
- Live `/search` renders an empty main (one empty section, no widget); the prototype is canon header/footer plus one bare `<section class="section">`. Visual-diff blank-render flag justified (live main is empty too).

## replica — recreate: nav (chrome) archetype (2026-12-23)

- Gate: 1440 and 360 0.00 % pixel, Δh 0, clipped 0, no overflow; cap-probe PASS@2560; same invisible lock-icon red residual-accepted.
- Recreated as the plain page the nav document renders at its URL (announcements, logo button, six-link list, empty trailing section). Mobile logo width comes from the global `header.css` `.icon-frescopa_logo` rule (75 %, 100 % ≥ 900 px).
- Canon back-port queue (add): source rules leaking globally — `.footer p, li` (13 px, 10 px bottom margin) and `.icon-frescopa_logo`; `.nav-doc__logo-btn` = canon `.btn`.
- All 12 page types now have a gated, approved archetype. Still open in recreate/gate: the prototype table (`gate-all.mjs --stage prototype`, one run per width 1440 and 360), then the recreate end line and Phase 5 handoff.

## migrate — plan (2026-12-23)

- Scope 98 captured pages (2 soft-404s never captured): 12 archetypes rendered Path A (`rendered 12, unchanged 0, refused 0`), 86 siblings planned Path A′ in 16 render units (`stardust/migrate/progress.json`), each rendered only after its template's archetype is live and gated on the preview origin.
- modules[] set on 9 archetypes from the source's own EDS block names (teaser, offer, store-locator, cards, reward, product-list-page[-custom], form, sticky-cta, quiz, video); about-us, search, nav carry default content only.

## rollout — A-inventory (2026-12-23)

- 98 rows: 12 archetypes pending, 86 siblings content-pending; DA coordinates aemcoder/d83ff13f@main, live host main--d83ff13f--aemcoder.aem.live.

## rollout — B-block dedup plan (2026-12-23)

- 11 distinct blocks, 61 instances → 11 conversions, each converted on its archetype and reused by siblings; EDS names = the source's own block names (teaser, offer, store-locator, cards, reward, product-list-page-custom, product-list-page, form, sticky-cta, quiz, video).

## rollout — B2-dynamic surface (2026-12-23)

- Re-detected on the archetypes: 35 findings / 38 draft rows, all covered by the 15 curated rows; Adobe Analytics/ECID folded into `t-martech`.
- Martech: contract rebuilt (no CMP, no tag manager, `adobeDataLayer`), `martech-scaffold.mjs` wrote `scripts/martech.js` and hooked consent-check/consented/scripts.js — no CMP, 0 routes enabled; switching on stays with the owner.

## rollout — C-deliver unit foundation (2026-12-23)

- Foundation subagent: styles + tokens (design-tokens check 0), fonts, header/footer blocks (locale-prefixed nav/footer), 8 chrome docs (noindex) + shell /about-us, all published live; lint clean after wrapping the generated consent-check comments.
- Main-agent gate on the preview origin (about-us): pixel 0.00 % at 1440 and 360, Δh 0, crop-compare header/footer 100 %; residuals = the gated prototypes' own (invisible password icon 🔴; extra "Sign in" at 360 chrome-parity). Frozen (`foundation-freeze.json`).
- Foundation notes for clusters: content-box sizing (form templates reset in block CSS), roboto-light for the home template only, about-us has no h1 on the source (kept).

## rollout — C-deliver unit archetype-locations (2026-12-23)

- store-locator block (content-classified rows, map lazy on scroll, locale-aware search); /locations live, gate 1440 0.6 % / 360 0.55 %, Δh 0; no h1 kept (source has none, delivery-lint P0 overridden for fidelity).

## rollout — C-deliver unit archetype-quiz (2026-12-23)

- quiz block fetches the source's persisted query live (embed passthrough, CORS allows aem.page/aem.live); /quiz live, gate 0.00 % at 1440 and 360, Δh 0; click-through 4 questions → result OK. No h1 (source has none).

## rollout — C-deliver unit archetype-machines (2026-12-23)

- Blocks teaser (general, content-classified, all variants of index/coffee/contact-us/subscription/sustainability), product-list-page-custom (captured snapshot; live price refresh only if /config.json is ever served), form (adaptive-form passthrough; page-scoped border-box as the source), sticky-cta. /machines live, gate 1440 0.05 % / 360 0.47 %, Δh 0.
- Content deviation: teaser title authored h1 (source h1 empty inside the product list). Enquiry form document delivered at /content/forms/af/frescopa/enquire (in-scope page, form template).

## rollout — C-deliver unit cluster-locations (2026-12-23)

- en/fr/es/jp locations: 4/4 live, gate 0 % at both widths; siblings are heading-only on the source (empty store-locator rows) → block renders nothing when no text is authored (variant, logged). migrate render 4/0/0/0.

## rollout — C-deliver unit archetype-en-products (2026-12-23)

- product-list-page block authored like the source (config rows), captured empty-result snapshot, live refresh only with /config.json; /en/products live, gate 0 % at both widths, Δh 0; no h1 (source has none).

## rollout — C-deliver unit cluster-quiz (2026-12-23)

- fr/es/jp quiz 3/3 live, gate 0.00 % at both widths; es teaser title variant `teaser-title-short` (wrap only); siblings use the English quiz fragment as the source does. migrate render 3/0/0/0.

## rollout — C-deliver unit cluster-machines (2026-12-23)

- 6/6 live; worst en/drafts/jalagari/machines 2.74 % / 7.83 %, others ≤ 2.2 %; teaser h1 deviation per page; form block extended (checkbox groups, wizard, `narrow` variant). 1 foundation request (columns section style + draft hero look, scoped in form.css meanwhile). migrate render 6/0/0/0.

## rollout — C-deliver unit cluster-catalog (2026-12-23)

- fr/es/jp products 3/3 live, gate 0 % at both widths, variance probe 0 deltas. migrate render 3/0/0/0.

## rollout — C-deliver unit archetype-sustainability (2026-12-23)

- cards (numbered/home/card-tiles/background) + video (source /play iframe, autoplay muted identical) blocks; /sustainability live, gate 0.01 % at both widths, Δh 0 after moving metadata into the last section.

## rollout — C-deliver unit archetype-contact-us (2026-12-23)

- Reused teaser + form unchanged; /contact-us live, gate 1440 0 % / 360 0.06 %, Δh 0; source's empty press@ href kept verbatim.

## rollout — C-deliver unit archetype-coffee (2026-12-23)

- New blocks article (captured text, live ArticleByPath refresh) and dm-scene7-template; reused teaser, product-list-page-custom, store-locator. /coffee live, gate 1440 0 % / 360 0.02 %, Δh 0; R-02 kept via article.css section :has() rule.

## rollout — C-deliver unit cluster-sustainability (2026-12-23)

- fr/es/jp 3/3 live, gate 1440 0.09 % / 360 ≤ 1.2 %, Δh 0; `video inline` = poster only, no click behaviour (source's VideoJS player fails to load DASH and shows only the poster) — a click-to-play addition was removed as unregistered. migrate render 3/0/0/0.

## rollout — C-deliver unit archetype-subscription (2026-12-23)

- Reused teaser + cards unchanged; images rehosted to DA media/subscription (decision media-rehost); /subscription live, gate 1440 0.09 % / 360 0.01 %, Δh 0.

## rollout — C-deliver unit cluster-form (2026-12-23)

- 9/9 live (fr/es/jp contact-us, 5 signup pages, enquire form doc), gate ≤ 1.38 % / ≤ 1.29 %; form block fix (empty-label checkbox groups, columns top margin) re-gated machines family + contact-us unchanged. 1 foundation request (store-locator with < 4 rows left as authored; meanwhile plain paragraph + deviation). fr/jp teaser background 404 on source → omitted, logged.

## rollout — C-deliver session pause (2026-12-23)

- Done: foundation; archetypes machines, locations, quiz, en-products, sustainability, contact-us, coffee, subscription; clusters machines, locations, quiz, catalog, sustainability, form.
- Interrupted mid-unit at the session cap (left `running`): cluster-category (12 siblings rendered + deployed, 1440 gate done, 360 gate was running), cluster-program (siblings rendered, gate in progress), archetype-index (just started). Pending: archetype search/nav/about-us (about-us + 8 chrome docs already live from C0), clusters landing/empty/chrome, gate-all 1440/360/wide, C-final.
- Brief for clusters: stardust/rollout/briefs/template-unit.md (ORDER RULE: sidecar bookkeeping before gate-all). Open foundation-requests: columns section style (machines draft), store-locator < 4 rows left as authored (signup pages).

## rollout — C-deliver unit cluster-category (2026-12-23)

- 12/12 live (en/fr/es/jp coffee, tea, accessories), gate 1440 ≤ 9.31 % / 360 ≤ 4.48 %, dh 0, clipped 0, missing/hidden 0. Accessories pages carry the open teaser `frescopa-background-black` foundation request (the ~9.3 % at 1440).
- 360 row resumed with --skip-existing; fr-coffee re-captured once (unstable source font) → 0.01 %. Sidecars record tier archetype/branch A (metadata only; gate-evidence exit 0).

## rollout — C-deliver unit archetype-search (2026-12-23)

- /search live: the source body is empty (no query state), authored as metadata only; gate 1440 0 % / 360 0 %, dh 0. No blocks. delivery-lint "no h1" P0 matches the source (no h1) → logged deviation, never an added h1.
- Dynamic row 9 (site search results reading /query-index.json) stays pending for D2-dynamic: the gated state is the empty page.

## rollout — C-deliver unit archetype-index (2026-12-23)

- Home page live: new blocks offer (runtime content-fragment fetch from the source's AEM publish, as quiz does) and reward; gate 1440 0.06 % / 360 0.19 %, dh 0 (from 1.92 %/+54 px after two fixes). No h1 (source parity). experiment-* metas dropped (no experimentation code on the target).
- Siblings: offer links must point at a fragment in their own language, home media under media/landing/.

## rollout — C-deliver unit cluster-program (2026-12-23)

- 12/12 live (subscription/business/thanksgiving/variations/experiment pages), gate 1440 ≤ 0.94 % / 360 ≤ 1.92 %, clipped 0, missing/hidden 0. Render from the interrupted session kept (unchanged 12).
- variations/subscription-var1: source card image is broken (about:error, an extra 209/249 px row) → not reproduced; contentDeviation `source-broken-image` + height-only override in gates/all-<w>/overrides.json; its 1440 reference frozen by hand after 3 unstable captures (source roboto-fallback race).
- content-count left unrecorded: "MYBARISTA SUBSCRIPTION" eyebrow classifier false positive (source div.eyebrow), inherited from the archetype.

## rollout — C-deliver unit cluster-landing (2026-12-23)

- 5/5 live (/en/, /fr/, /es/, /jp/, /content/frescopa/es/), gate 1440 ≤ 0.87 % / 360 ≤ 0.59 % after one height fix round (source `background` section style + leaked offer paragraph margin, scoped in blocks/offer/offer.css — better home: foundation or cards). /index re-gated 0.02 % / 0.19 %.
- Deviations: single-row store-locator authored as a paragraph (source block fails on it); jp reward CTA keeps authored /jp/signup (source block forces /signup). Variant `cards-background` recorded.

## rollout — C-deliver unit archetype-about-us (2026-12-23)

- /about-us (live since the foundation unit) verified verbatim against the capture; default content only; gate 1440 0 % / 360 0 %, dh 0, no fix rounds. No h1 (source parity). Template `static` has no siblings.

## rollout — C-deliver unit archetype-nav (2026-12-23)

- /nav (live since the foundation unit, preview = live byte-identical) verified verbatim; gate 1440 0 % / 360 0 %, dh 0, first round. Chrome siblings are live from the foundation too: the cluster verifies and gates them.

## rollout — C-deliver unit cluster-empty (2026-12-23)

- 22/22 live, tier thin: every source serves an empty body (placeholders, search locales, quiz/offer DAM paths, location lists, products metadata). Delivered as empty sections (fr/es/jp search keep their Title metadata); gate 1440 0 % / 360 0 %, dh 0 on all 44 rows.
- missing-h1 deviation logged per page; render-only title from the path segment on 19 pages (served title stays empty, as on the source). /es/products/default/metadata is an empty sheet on the source (total 0) → empty page. Site search (row 9) not built here.

## rollout — C-deliver unit cluster-chrome (2026-12-23)

- 7/7 chrome docs (fr/es/jp nav + footer, /footer) verified live and verbatim (no re-PUT); gate 1440 ≤ 2.59 % / 360 ≤ 4.08 %. columns.css aligned to the source (align-items start; main-scoped 13 px li from the source footer.css leak): footers Δh 26–50 → ~0; fr-footer Δh 104 → 54 (pass).
- fr-footer residual: logo link authored as plain text, frozen decorateButtons does not pill it → foundation request.

## rollout — C-deliver C-final foundation queue (2026-12-23)

- foundation-freeze check 0; queue applied once: teaser `frescopa-background-black` (accessories 9.3 % → 0 % / 4.45 % → 0.01 %), `.section.columns` moved from form.css into styles.css (no visual change); declined: store-locator < 4 rows (authored as paragraphs, deviation logged), decorateButtons (no narrow fix; fr-footer residual logged), cinematic hero (no failing page). Re-frozen; 11 affected pages re-gated, pass at both widths.

## rollout — C-deliver unit gate-all-1440 (2026-12-23)

- Published-origin table at 1440 (aem.live): 97 PASS + 1 documented override (variations-subscription-var1 Δh 209, source broken image) = 98/98; 0 pixel / clip / content failures; 20 min.

## rollout — C-deliver unit gate-all-360 (2026-12-23)

- Published-origin table at 360 (aem.live, --skip-existing): 97 PASS + 1 documented override (variations-subscription-var1 Δh 249, source broken image) = 98/98; 0 pixel / clip / content failures; fr-footer passes on the roster offset tolerance (Δh 54, logged decorateButtons residual); 18 min.

## rollout — C-deliver unit gate-all-wide + C-deliver end (2026-12-23)

- Wide report at 2560 (aem.live): 82 PASS, 0 over threshold, 0 off in height; 16 rows not measured (reference-unstable — the source's dead fallback font faces load inconsistently between its own captures; report only, not a delivery criterion). 62 min.
- update-coverage --gate all-1440 + all-360: 98/98 rows matched, 0 status flips. foundation-freeze check: unchanged (19 files). All 27 C-deliver units done.

## rollout — D-site (2026-12-23)

- assemble: 98 expected; served sitemap 89 — the 9 missing are the 8 chrome docs + enquire form fragment, all noindex by design (assemble --verify-origin exit 1 on that by-design difference only, 0 extra). Redirects: 0 rows seeded, no sheet. `/` 200 on page + live. done-check gaps now: rollout_incomplete, scorecard_missing.

## rollout — D2-dynamic (2026-12-23)

- stardust/dynamics/parity.json authored from the 15 curated rows (17 replayable checks); dynamics-check on aem.live: 17/17 PASS (martech gate: no tag host requested; video: DM player 29 playback requests ok once scrolled into view — the lazy iframe needs the `trigger`). One intermediate replay read 12/17 with pages not rendering (transient; the next replay 17/17, no change between them).
- Search: source and target /search?q=coffee both render an empty main (source search is commerce-backed); no /query-index.json on either origin, so no helix-query index added. /config.json stays interim (owner decision; product lists show the captured empty state the source shows). Forms not test-submitted to the owner's service.

## rollout — E-full-site (2026-12-23)

- verify.mjs --all on aem.live: 3 verified, 95 flagged — 77 "exactly one <h1>" (the source renders no h1 on these pages: replica keeps the outline verbatim, a logged deviation since cluster time); 11 "HTTP 404" on the archetypes + /nav (verify derives `/about-us/` from the Path-A `<slug>/index.html` render; the real paths answer 200, no about:error — re-checked by curl); 7 "broken internal links" to source pages outside this run's scope (/products/csm51xx/…, /blog, /event-registration — E2 repoints them to the source site).
- The 95 rows were returned to `deployed` with `update-coverage.mjs <slug> --status deployed` (none failed a real render, gate or content check); not claimed `verified`. Render/playback check: dynamics video-plays PASS (29 playback requests), gate-all 1440/360 98/98.

## rollout — E2-link-audit (2026-12-23)

- localize-links: 0 source-host links to localize; 30 root-relative hrefs to targets outside the tree found. 7 mapped to in-scope equivalents (localize-links with stardust/rollout/link-map.tsv), 23 repointed to the source site (181 hrefs). Decision recorded in direction.md § Link-audit decision.
- 29 documents re-deployed + published (deploy-batch, ledger-e2: 29 ok); `--check` PASS; 41/41 internal targets 200 on aem.live.

## rollout — F-optimize (2026-12-23)

- optimize over the live origin inspected 87/98: the 11 Path-A rows (archetypes + /nav, migratedHtml `<slug>/index.html`) resolve to a trailing-slash URL that 404s. Re-run with `--root` over a mirror of all 98 live pages fetched at their coverage paths (stardust/.work/rollout/live-mirror): 98/98 inspected.
- 87 open P1 `seo/single-h1` accepted as source parity after checking each capture: 75 source pages render no <h1>, 12 (accessories/coffee/tea product lists) render only an empty script-built <h1>. Replica keeps the heading outline verbatim.
- Final: health 90/100, open P1 0 · P2 1 · P3 5 (duplicate titles/descriptions across locales, "Enquire" title length — design-pass/upstream, not gated); 215 source-parity findings informational.

## rollout — G-aem (2026-12-23)

- autofix dry-run: 2 candidates. Applied `eds-metadata-title` on /content/forms/af/frescopa/enquire (Title "Enquire" → "enquire", the source's verbatim <title>); redeployed + published (1 ok). `eds-disambiguate-title` (3 pages share the home title) left manual: the source shares it (no metadata Title row, verbatim).
- optimize re-run (live mirror): health 91/100, open P1 0 · P2 1 · P3 4; enquire title-length now source parity. verify on the page flags only the source-parity no-h1; row kept deployed.

## rollout — H-report (2026-12-23)

- stardust/rollout/report.md (summary block, dynamic parity table, Owner actions), site-index.mjs (stardust/README.md, site-index.json, AGENTS/README blocks), da-library.mjs: library/blocks + library/templates on DA (15 blocks, 25 variants, 19 templates), stardust/learnings.md (3 pending entries).
- Header contract compared on the published origin for the first time (round 1): drawer 38.5 %, sign-in panel 23.4/23.3 %, search suggestions (commerce, owner) and Search glyph AA 2.6 %. Header CSS/JS fixed from source computed styles; local-build round 1: drawer 0.0 %, panel 0.1/0.0 %, closed header byte-identical. Published re-compare after the checkpoint push.
- The 2 plan pages not delivered (en/es products/default) are source soft-404s never captured (crawl log).

## rollout — I-dashboard (2026-12-23)

- Header fix pushed at the H checkpoint; aem.page serves it, aem.live still holds the 02:11 header.css in its CDN (Age ~2000 s, max-age 7200; admin /code and /cache POSTs answered 200 without refreshing it) — expires by ~08:30Z on its own. Published-stage compare run on aem.page: drawer and account panel pass; round cap reached (3/3); 4 remaining errors classed in stardust/chrome/header-decisions.json (2 owner: commerce type-ahead; 2 accept-residual: 2.6 % glyph AA). The search-submit warning is an instrument templating artifact: a Playwright submit lands on /search?q=free.
- dashboard.mjs → stardust/rollout/dashboard/ (98 identified · prototyped · deployed).
- Local done-check still lists pages_unfinished:95 / pages_not_live:11 — the source-parity h1 rule and the Path-A trailing-slash URL derivation (report.md § Why 95 rows read deployed; learnings.md).

## replica — handoff end (2026-12-23)

- Runner done-check: complete, no gaps. 98 pages live; owner actions in stardust/rollout/report.md § Owner actions. Live CDN header.css refreshes at its TTL (~08:30Z).
