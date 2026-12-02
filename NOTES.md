# Dipy Burger Build Notes

## Milestone 3 → 9 completion log

- M3: Real burger hero restored; 3D components retained for future experiments.
- M4: Responsive bilingual menu with beef/chicken filters, search, tilt cards, placeholder imagery, real featured photos, and item detail drawer.
- M5: Story section and interactive sauce picker with brand accents.
- M6: Cart drawer, quantity controls, localStorage persistence, phone/Talabat/copy checkout, and mobile call/order bar.
- M7: Location card/map artwork, phone/directions actions, and footer integration.
- M8: Restaurant JSON-LD, canonical/social metadata, security headers, and Vercel config.
- M9: This handoff notes file, responsive QA checklist, and build verification.

## Revision 2

- Removed the incorrect secondary contact and all chat-order references. The only phone contact is `0221235750`.
- Added seven restaurant-provided dish photos under `public/images/menu/` with responsive WebP/AVIF variants; remaining dishes keep slug-based poster fallbacks.
- Added async `getMenu()` and a disabled `submitOrder()` seam for future online ordering.
- Added GSAP fly-to-cart motion with reduced-motion fallback and localStorage cart/notes persistence.
- Replaced the fake map art with a keyless Dipy-only Google Maps CID embed.
- Talabat/Instagram/Facebook source checks are documented in `docs/photo-map.md`.
- Remaining menu slugs without a matched photo: `war-bun`, `meat-lover`, `philly-cheese-sandwich`, `cheesy-steak`, `dip-in-dipy`, and `tender-box`; these retain slug-based poster fallback paths.

## QA checklist

- `npm run build` passes with TypeScript and Vite.
- Verify EN and AR after toggling the language control; `html[dir]` updates through the existing Zustand store.
- Verify 390px and 1440px layouts: hero, menu grid/drawer, sauce picker, cart drawer, location card, and mobile basket bar.
- Browser console should remain free of uncaught errors; image fallbacks protect menu cards when a generated poster is unavailable.

## Known content follow-ups

- Confirm exact opening hours with the Dipy team before launch.
- Confirm the Buffalo Chicken description with the owner.
- Replace generated menu poster fallback with final approved food photography when available.
