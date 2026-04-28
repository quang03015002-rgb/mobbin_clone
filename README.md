# mobbin_clone

A static, single-page visual replica inspired by mobbin.com — built for learning purposes.

## Stack
- Plain HTML / CSS / vanilla JS — no frameworks, no build step
- Inter via Google Fonts
- Phone mockups rendered entirely in CSS (no images)
- Tiny Node.js static server (`server.js`)

## Features
- Sticky header with centered search (Cmd/Ctrl+K focus)
- Platform tabs (iOS / Android / Web)
- Sticky category filter chips
- Gallery grid with 12 unique CSS-only "app screen" mockups (wallet, music, fitness, travel, social feed, e-commerce, todo, streaming, food, language, ride-hailing, photo)
- Bookmark toggle, scroll-reveal animations, hover lift
- Browse-by tiles, upsell banner, footer

## Run locally

```bash
node server.js
# → http://localhost:8089
```

The server binds `0.0.0.0`, so other devices on the same LAN can also reach it.

## Disclaimer
Educational replica. Not affiliated with Mobbin Pte. Ltd. No proprietary screenshots, logos, branding, or content from mobbin.com are used — all visual mockups are generated procedurally with CSS gradients and shapes.
