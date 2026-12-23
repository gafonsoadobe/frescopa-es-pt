# Inconsistency register — frescopa.coffee replica

Pure replica: everything not listed here is frozen; any design delta found by
the gate is a defect, not an improvement. Entries below are the minimal
changes the gate's hard asserts require.

## R-01 — Reward band copy overflows the viewport below 900px

- **Evidence:** live `https://frescopa.coffee/` at 360: `document.documentElement.scrollWidth` 409 > viewport 360 (stardust/replica/spec/index-360.json `page.scrollWidth`); the reward copy column measures x 44, w 356 (padding-left 220px + width 50% from `blocks/reward/reward.css`) and its text box runs to x 400. Build before the fix: stardust/replica/gates/index-360/overflow-iter1.txt (+49px).
- **Finding:** a layout defect — the reward block's mobile rules (`.reward-left { padding-left: 220px; width: 50% }`) push the copy past the viewport, so the whole page scrolls sideways at phone widths. The gate's horizontal-overflow assert is hard and not waivable.
- **Minimal change:** `overflow-x: clip` on the reward section (`.section--reward`) — the band clips its own overflow at its full-width edge (= the viewport edge), so what renders inside the viewport is unchanged pixel for pixel and the page no longer scrolls horizontally. No size, wrap or position change.
- **Status:** applied
- **Where:** landing (index) — reward band; every page type that carries the reward block inherits it.

## R-02 — Article teaser overflows the viewport below ~800px

- **Evidence:** live `https://frescopa.coffee/coffee` at 360: `document.documentElement.scrollWidth` 524 > viewport 360 (stardust/replica/spec/coffee-360.json `page.scrollWidth`; measure.mjs: `.article-content` x 24, content width 0 + padding 50px 250px → box to x 524; its text column x 274 w 114 runs to x 388). Source rule: `blocks/article/article.css` `.article-content { padding: 50px 250px; display: flex }` with no mobile override.
- **Finding:** a layout defect — the fixed 250px side padding of the article (content-fragment teaser) block is wider than a phone viewport, so the page scrolls sideways at 360. The gate's horizontal-overflow assert is hard and not waivable.
- **Minimal change:** `overflow-x: clip` on the section that carries the block (`.section--catalog`, full viewport width) — the overflow is clipped at the viewport edge, so what renders inside the viewport is unchanged pixel for pixel and the page no longer scrolls horizontally. No size, wrap or position change.
- **Status:** applied
- **Where:** category (coffee) — article teaser; every page type that carries the `article` block inherits it.

## R-03 — Half-height teaser clips its own title below 900px

- **Evidence:** live `https://frescopa.coffee/machines` at 360: the `teaser half-height frescopa-background-blue left` block is 200px tall (`.teaser.block.half-height { height: 200px }`, `overflow: hidden`) while its foreground keeps the full-height padding `70px 40px` below 900px (`blocks/teaser/teaser.css`); the three-line h3 "Frescopa Coffee Machines" (54/50, x 64, y 170, h 150 — stardust/replica/spec/machines-360.json section 1) runs to y 320 against the box bottom at y 300, so the last line is cut mid-glyph. Build before the fix: stardust/replica/gates/machines-360/clip-iter1.txt (`TEXT CLIPPED ×1 … cut 25px`).
- **Finding:** a layout defect — the half-height variant never overrides the mobile padding, so the title's last line is clipped on phones. The gate's clip-probe (`Clipped: n > 0`) is a hard fail and not waivable.
- **Minimal change:** below 900px the half-height teaser centres its text column vertically (the source's own ≥ 900px rule: `flex-direction: column; justify-content: center; height: 100%`, padding-block 10px). Box size, title size, wrap and x position unchanged; only the title moves up 45px inside the 200px band at 360. No change at ≥ 900px.
- **Status:** applied
- **Where:** product listing (machines) — half-height teaser; every page type that carries `teaser half-height` inherits it.

## R-04 — Full-height teaser clips its description and hides its CTA below 900px

- **Evidence:** live `https://frescopa.coffee/subscription` at 360: the `teaser left light bg-spectrum-red-700` block is 490px tall with `overflow: hidden` (`.teaser.block { height: 490px }`, `blocks/teaser/teaser.css`) and its foreground keeps the `70px 40px` mobile padding; eyebrow y 170, four-line h3 y 186 h 200, the 11-line description p y 395 h 264 (stardust/replica/spec/subscription-360.json section 1) runs to y 659 against the box bottom at y 590, and the "Subscribe to MyBarista" CTA sits wholly below it (absent from the 360 spec). Build before the fix: stardust/replica/gates/subscription-360/clip-iter1.txt (`TEXT CLIPPED ×1 … cut 19px`, `CONTROL HIDDEN ×1 … subscribe to mybarista`).
- **Finding:** a layout defect — the fixed-height teaser never grows or re-centres for long copy on phones, so the last description lines are cut and the page's only CTA is unreachable. The gate's clip-probe (`Clipped: n > 0`) is a hard fail and not waivable.
- **Minimal change:** below 900px the teaser's text column (`.teaser__content`, `box-sizing: border-box; height: 100%`) becomes its own vertical scroll container (`overflow-y: auto`, scrollbar hidden) inside the unchanged 490px box — at rest every pixel is identical (360 pixel 0.00%, Δh 0), the cut text and the CTA are reachable by scrolling inside the hero (clip-probe: Clipped 0, scroll-hidden 3 advisory). No change at ≥ 900px.
- **Status:** applied
- **Where:** program (subscription) — full-height teaser with description; every page type that carries a full-height `teaser` with long-description copy inherits it.

## R-05 — Half-height teaser clips its description below 900px

- **Evidence:** live `https://frescopa.coffee/contact-us` at 360: the `teaser left frescopa-background-blue half-height` block is 200px tall with `overflow: hidden` (`.teaser.block.half-height { height: 200px }`, `blocks/teaser/teaser.css`) and its foreground keeps the `70px 40px` mobile padding; the two-line h1 "Contact Us" (54/50, x 64, y 170, h 100) and the four-line description p (y 279, h 96 — stardust/replica/spec/contact-us-360.json section 1) run to y 375 against the box bottom at y 300, so the last three description lines are cut. R-03's centring cannot hold this column (h1 100 + description 96 + margins > the 180px inner height), so it would clip both ends instead.
- **Finding:** a layout defect — the half-height variant never overrides the mobile padding, so the hero's description is clipped on phones. The gate's clip-probe (`Clipped: n > 0`) is a hard fail and not waivable.
- **Minimal change:** below 900px the half-height teaser's text column (`.teaser--half .teaser__content`, `height: 100%`) becomes its own vertical scroll container (`overflow-y: auto`, scrollbar hidden) inside the unchanged 200px box — R-04's mechanism. At rest every pixel is identical (360 pixel 0.00%, Δh 0); the cut lines are reachable by scrolling inside the hero (stardust/replica/gates/contact-us-360/clip-iter1.txt: Clipped 0, scroll-hidden 1 advisory). No change at ≥ 900px.
- **Status:** applied
- **Where:** form (contact-us) — half-height teaser with long-description; every page type that carries `teaser half-height` with description copy inherits it (where the title alone overflows, R-03 still applies).
