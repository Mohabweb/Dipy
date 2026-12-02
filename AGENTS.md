# Dipy Burger Agent Rules

## 15. Revision 2

- Use only phone `0221235750` (`tel:+20221235750`) for direct orders. Do not add chat-order features or secondary numbers.
- Keep cart checkout client-only: quantity controls, notes, total, localStorage persistence, call-to-order, Talabat, and copy-summary actions.
- Keep online ordering disabled behind `ONLINE_ORDERING_ENABLED = false`; use async menu/order service seams for future backend work.
- Use restaurant-provided dish photography where available, generate responsive local WebP/AVIF variants, preserve originals, and document the photo map.
- Use GSAP for the fly-to-cart animation with reduced-motion fallback and exact landing-time cart updates.
- Use a real Dipy-only Google Maps embed with a directions link.
- Verify EN/AR at 390px and 1440px, inspect the console, update notes, and commit after the revision.
