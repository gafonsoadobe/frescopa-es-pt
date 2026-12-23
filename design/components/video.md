---
id: video
version: 0.1.0
lifecycle: interim
---

# Video

## 1. Requirements

## 2. Rules and reasons

the source's video blocks (`dm-video` on /sustainability, `video` on its
locale siblings): one authored link to a video, optionally a poster picture.

Authoring (cells classified by content, never by index; empty rows allowed):
  - a link to the video: a Dynamic Media `/play` player URL or a direct mp4/webm/ogg
  - optional: a poster picture
Delivery (embed passthrough, dynamic-features rows cr-video-player / v-runtime-iframe):
  - `/play` URL -> the DM player in an iframe with the FULL authored URL, so the
    player's own query (autoplay, muted, mode, customcss, lang) behaves as on the source
    (`autoplay=true&muted=true` autoplays muted; without it the player waits for a click)
  - direct media -> native <video controls> with the poster
@ew-exempt <a> video URL — a media reference rendered as the player, never as text
