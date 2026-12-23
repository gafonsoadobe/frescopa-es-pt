---
name: "Frescopa"
colors:
  background: "#ffffff"
  surface: "#f4e9dc"
  text-primary: "#58181d"
  primary: "#00647d"
  secondary: "#95351d"
  brand: "#a33532"
  accent-1: "#eba439"
  accent-2: "#dc6e52"
  text: "#58181d"
  on-primary: "#ffffff"
  link: "#58181d"
typography:
  display:
    fontFamily: "Baskerville, serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Baskerville, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: "52px"
    letterSpacing: "0.04em"
  title:
    fontFamily: "Baskerville, serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: "42px"
    letterSpacing: "0.04em"
  subtitle:
    fontFamily: "Baskerville, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1
  heading-5:
    fontFamily: "Baskerville, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "roboto, roboto-fallback, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "24px"
rounded:
  primary: "12px"
  secondary: "20px"
  pill: "100px"
spacing:
  section: "40px"
  gap: "24px"
  "2xs": "4px"
  xs: "8px"
  s: "16px"
  m: "24px"
  l: "32px"
  xl: "40px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "24px"
    padding: "8px 19.2px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.background}"
    rounded: "24px"
    padding: "8px 19.2px"
  button-form:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "50px"
    padding: "15px 40px"
  card:
    backgroundColor: "{colors.background}"
  input:
    rounded: "{rounded.secondary}"
---

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-22T23:30:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json#aggregate
    - stardust/current/pages/index.json
    - https://frescopa.coffee/styles/styles.css
    - https://frescopa.coffee/styles/fonts.css
  synthesizedInputs: []
  stardustVersion:  1.1.5
-->

# Design System: Frescopa

## Overview
**Creative North Star: "The Roaster's Poster Wall"**

Fréscopa reads like a café wall of hand-printed posters: big rounded panels of warm, flat brand colour (mustard, terracotta, teal, deep red) each carrying one illustrated scene, one Baskerville headline and one pill button. The page ground stays plain white and the type stays a single dark coffee-brown (#58181d), so the colour panels do all the shouting and the words stay calm and bookish.

The system is descriptive of the live site as captured on 2026-12-22 across 98 pages in four locales (en, es, fr, jp). It is a same-design replica target: every value below is observed, not proposed. The serif display face is a system font (Baskerville, serif) with no webfont behind it, so its exact rendering is platform-dependent; that is part of the incumbent design, not a choice made here.

**Key Characteristics:**
- Flat colour-block teaser panels with 12px corners, one per section, alternating brand grounds.
- Classic serif display (Baskerville, regular weight only) over a quiet Roboto body.
- One text colour everywhere: coffee-brown #58181d for body, headings and links.
- Rounded pill CTAs (24px radius) in teal #00647d or rust #95351d, no shadow.
- Cream (#f4e9dc) for the offer band and the footer; a deep red (#a33532) promo bar crowns every page.

## Colors
A warm, roasted palette of flat brand grounds on white, held together by a single brown ink.

### Primary
- **Barista Teal** (#00647d): the primary CTA fill (Take our Coffee Quiz, Learn More, form Submit) and the Rewards banner ground; declared as `--frescopa-color-primary`.

### Secondary
- **Roasted Rust** (#95351d): the secondary CTA fill and 3px border (Shop Now, Subscribe to MyBarista) on cream offer panels.
- **Frescopa Red** (#a33532): the announcement bar above the navigation on all 98 pages; declared as `--frescopa-color-brand`.

### Tertiary
- **Mustard** (#eba439): the home hero teaser ground (`frescopa-background-yellow`); `--frescopa-color-tertiary`.
- **Terracotta** (#dc6e52): the store-locator panel ground; `--frescopa-color-secondary`.

### Neutral
- **Coffee Ink** (#58181d): all text, headings, nav links and footer copy; `--frescopa-color-text`. Link hover darkens to #2b2b2b.
- **Cream** (#f4e9dc): offer bands and the footer; `--frescopa-color-background`.
- **Page White** (#ffffff): the body ground and text on dark/colour panels.

### Named Rules
**The One Ink Rule.** Body copy, headings and links share #58181d; colour lives in grounds and buttons, never in running text.
**The Flat Ground Rule.** Brand colours appear as solid panel fills; the only gradient on the site is the video player's scrim.

## Typography
**Display Font:** Baskerville (system font, fallback `serif`), always regular weight, which gives the site its bookish, old-roaster voice.
**Body Font:** Roboto (self-hosted woff2 400/500/700 as `roboto`, Arial-metric `roboto-fallback`), neutral and legible under the serif.
**Label Font:** Roboto 500 with open tracking for buttons (16px, 1.28px) and footer column heads (15px, 0.6px); `roboto-condensed` 700 appears on a few legacy headings.

### Hierarchy
- **Display** (400, 56px, 56px line-height, 0.04em tracking): page and hero headlines.
- **Headline** (400, 48px/52px, 0.04em): section titles such as "Shop all Fréscopa products."
- **Title** (400, 36px/42px, 0.04em): block titles ("Coffee Made Personal").
- **Subtitle** (400, 32px/32px, no tracking): offer and card headlines.
- **Heading 5** (400, 24px/30px): category card labels ("Coffee Machines").
- **Body** (400, 18px/24px): paragraphs; lists in cards drop to 13px/24px.
- **Eyebrow** (Roboto 700, 12px/16px, 0.96px, uppercase): small kickers above teaser headlines.
- **Label** (Roboto 500, 15px/24px, 0.6px): footer column headings.

The scale is ad-hoc (56/48/36/32/24, ratios 1.17, 1.33, 1.13, 1.33): keep the observed steps rather than snapping to a modular scale.

## Layout
Content sits in a centred container capped at 1360px (`--site-width`) with 32px side padding at 900px and up (24px below). Sections are stacked with 40px vertical margins; the first section clears the header with 70px (30px on mobile). Grid gutters are 16px at the smallest grid and 24px from the third grid up, on a 12-column grid (4 columns at mobile). The spacing tokens run on a 4px base (4, 8, 16, 24, 32, 40, 48, 64, 72, 96…). The single layout breakpoint in the global stylesheet is 900px; the header is a fixed 70px (`--nav-height`) under the promo bar.

## Elevation & Depth
Mostly flat: depth comes from colour panels, not shadow. Three shadows are in use.

**Shadow Vocabulary**
- `rgba(0, 0, 0, 0.05) 0px 3px 5px 0px`: the header bar, on every page.
- `rgba(0, 0, 0, 0.12) 0px 10px 20px 0px`: the white product-category cards on the home page.
- `rgba(0, 0, 0, 0.1) 0px 10px 20px 0px`: the same cards on the Spanish home.

**The Lifted Card Rule.** Only the small white category cards float; colour panels and buttons never cast a shadow.

## Shapes
Softly rounded throughout. Colour panels (teaser, offer, store locator) use 12px corners; form inputs use 20px; CTAs are pills at 24px (50px on the contact form Submit); the newsletter field and its button are full pills (100px). Card images clip with a 10px top radius (10px 10px 0 0). No hairline borders on panels; the only border colour of note is the #ffbb63 input outline on the machines form.

## Components
**Buttons.** Warm, rounded and quiet. Primary: #00647d fill, white Roboto 500 16px with 1.28px tracking, 8px 19.2px padding, 24px radius, transparent 2px border, no shadow; it does not change on hover in teasers and cards. Secondary: #95351d fill with matching 3px border, same type and shape; on hover the label turns #383838. Form Submit: #00647d, 15px 40px padding, 50px radius, 18px label; on hover the fill turns #666666 with a white border.

**Cards.** White category tiles with an icon, a 24px Baskerville label and the 0 10px 20px shadow; 2-up image cards with a 10px top-rounded photo, a 32px headline, body copy and a pill CTA.

**Inputs.** 20px rounded fields; the machines form outlines them in #ffbb63.

**Navigation (site header).** A #a33532 promo bar ("FREE SHIPPING FROM $35 & FREE COFFEE SAMPLES…" + SHOP NOW), then a white 70px bar with the Fréscopa logotype, six links (Coffee, Tea, Machines, Accessories, Locations, Sustainability) in #58181d, and search, sign-in and cart icons. Localised in es, fr and jp with the same structure.

**Footer (site footer).** A cream (#f4e9dc) mega footer: brand column (name, tagline "Smiles one cup at a time.", address, email, phone), five link columns under 15px Roboto 500 headings, and a legal row.

**Signature components.** The colour-block teaser (illustration plus Baskerville headline plus pill CTA on a mustard, teal, red or black ground), the cream offer band, the terracotta store-locator panel with a Google Map, and the teal rewards banner on an SVG ground.

## Do's and Don'ts
### Do:
- **Do** set every heading h1–h5 in Baskerville, serif at weight 400 with the observed sizes (56/48/36/32/24px).
- **Do** keep all text, headings and links in #58181d on light grounds and #ffffff on colour panels.
- **Do** build sections as 12px-rounded flat panels on #eba439, #00647d, #a33532, #dc6e52 or #f4e9dc.
- **Do** use pill CTAs (24px radius, 8px 19.2px padding, Roboto 500 16px, 1.28px tracking) in #00647d or #95351d.
- **Do** keep the #a33532 promo bar and the cream footer on every page, in every locale.

### Don't:
- **Don't** add gradients, glows or shadows to panels or buttons; the only shadows are the header (0 3px 5px, 5%) and category cards (0 10px 20px, 12%).
- **Don't** swap Baskerville for a webfont or a bolder weight without an inconsistency-register entry.
- **Don't** colour running text with the brand accents.
- **Don't** square off panels or buttons; the site has no 0px-radius components.
