---
id: offer
version: 0.1.0
lifecycle: interim
---

# Offer

## 1. Requirements

## 2. Rules and reasons

beige promotional band: headline + detail copy on the left, one secondary CTA
on the right (the source's own `offer` block).

Authored structure (as the source authors it): row 1 = a link to the offer content
fragment (e.g. /content/dam/frescopa/en/offers/fall-in-love-my-barista-subscription),
row 2 = the CF variation name (default `main`). The copy is fetched at load through the
AEM publish persisted query `frescopa/OfferByPath` (stardust/dynamic-features.md row 3,
a-aem-graphql-offers: embed-passthrough, the same endpoint the source calls).
Fallback: when no CF link is authored, an authored heading / paragraphs / CTA link are
MOVED into the same slots instead.

@ew-exempt headline, detail and CTA label are content-fragment data (edited in the AEM
content fragment editor), not document text; the authored nodes are the CF link and the
variation word, neither of which the source displays.
