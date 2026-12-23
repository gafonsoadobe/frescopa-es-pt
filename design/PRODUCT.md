<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-22T23:30:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/index.json
    - stardust/current/pages/*.json
    - stardust/state.json
    - stardust/migration.json
  synthesizedInputs: []
  stardustVersion:  1.1.5
-->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — from the home page copy, the nav and the footer IA._

Home coffee and tea drinkers shopping for beans, pods, loose-leaf tea, machines and accessories, many of them repeat buyers (MyBarista subscription, rewards). Secondary audiences named in the IA: people looking for a café or retailer near them (Locations, store locator) and businesses (Fréscopa Enterprise, `/business`). The site serves four locales: English, Spanish, French and Japanese.

## Product Purpose

Fréscopa (frescopa.coffee) is the brand and commerce site of a coffee and tea company: it sells coffee, tea, machines and accessories, promotes the MyBarista monthly subscription ("savor hand-selected coffees… delivered right to your door every month"), finds the right roast through a four-question coffee quiz, points visitors to nearby locations, and invites sign-up for rewards.

## Positioning

_provenance: inferred — from the hero and offer copy._

Personal, sensory coffee: "Your perfect coffee in four questions", "Coffee Made Personal", "Smiles one cup at a time." The pitch is curation and warmth (a quiz and a subscription picked for you) rather than price or technical specs.

## Capabilities and Constraints

- Already on AEM Edge Delivery Services with Adobe Commerce drop-ins (sign-in, cart, product list pages); this migration is same-design (replica).
- 98 captured pages over 12 page types (category, program, form, machines, landing, locations, catalog, quiz, sustainability, chrome, static, empty) and 13 block candidates (teaser, offer, store-locator, cards, reward, form, quiz, video, product-list-page, product-list-page-custom, article, columns, sticky-cta).
- Dynamic surfaces: Google Maps store locator, sign-in/cart, the coffee quiz, forms, VideoJS videos on sustainability pages.
- The display face (Baskerville) is a system font with no webfont, so it renders differently by platform.

## Brand Commitments

- **Register:** brand (a marketing landing surface: illustrated hero, subscription offer, store locator, rewards banner; no gated content).
- **Name and assets:** Fréscopa (with the accent in copy), the Frescopa logotype SVG (`/icons/frescopa_logo.svg`, coffee-brown and mustard), the tagline "Smiles one cup at a time."
- **Personality (observed):** warm, sensory and friendly; second-person invitations, short exclamatory promos ("Bundles!!!", "Rewards unclaimed is a Gift missed!"), sentence-case headings.
- **Anti-references (observed):** no photography-led luxury minimalism, no dark UI, no gradients or glossy effects; the site uses flat colour panels and illustration.

## Evidence on Hand

- Brand surface: `stardust/current/_brand-extraction.json`; computed-style census: `stardust/current/_computed-styles.json`.
- Page inventory: `stardust/current/pages/<slug>.json` and rendered DOM `<slug>.html` (98 pages); screenshots in `stardust/current/assets/screenshots/`.
- Logo: `stardust/current/assets/logo.svg`; fonts: `stardust/current/assets/fonts/roboto-{regular,medium,bold}.woff2`, `roboto-condensed-bold.woff2`.
- No favicon exists on the source. No testimonials, press or pricing data were captured beyond the page copy; do not invent them.

## Product Principles

_provenance: inferred — from the captured copy and IA._

1. Keep coffee personal: guide visitors to a recommendation (quiz, subscription) rather than a catalogue dump.
2. One clear action per panel: every teaser carries one headline and one pill CTA.
3. Same experience in every locale: header, footer and blocks are shared across en, es, fr and jp.
4. Preserve the incumbent design exactly; any change goes through the inconsistency register.
