---
id: cards
version: 0.1.0
lifecycle: interim
---

# Cards

## 1. Requirements

## 2. Rules and reasons

the source's own `cards` block: one card per row, an image cell and a body cell.

Authoring rows (the source model): | picture (or a link to an image URL) | body |
Cells are classified by content, never by index: a cell holding only a picture (or a
bare link to an image asset, as the subscription page authors its delivery-tier images)
is the card image, every other cell is the card body. Empty cells are dropped.

Section styles (section-metadata `style`) set the layout, as on the source:
  numbered (sustainability, subscription) | home (feature cards) | card-tiles (index tiles)
  | background (tiles after another section). Default: auto-fill grid.
