# Handoff — Dipy Burger Website

## Milestones Completed
- **Milestone 1 (`5e9a6d2`)**: Isolated git repo, Vite + React + TypeScript scaffold, CSS tokens & halftone/pill styles, self-hosted `@fontsource` fonts, Zustand bilingual EN/AR + RTL plumbing, floating pill `Navbar`, `Footer`, and generated favicon/manifest/OG suite in `public/`.
- **Milestone 2 (`8aa02ef`)**: Fast-LCP 2D `Hero` with the real Dipy burger photo (`public/images/hero-burger.webp` + `.avif`), React Bits TS-CSS components (`BlurText`, `ShinyText`, `Magnet`, `ClickSpark`, `CircularText`, `ScrollVelocity`), original SVG `StickerBadge`s, and `WaveDivider`s. Verified at `390px` & `1440px` in EN/AR with zero console errors.
- **Pre-M4 Prep**: `/docs/ux-notes.md` and `/src/data/menu.json` (all 22 menu items / 23 SKUs from `reference/dipy_burger.txt`) created.

## Milestone In Progress
- **Milestone 3 (3D Burger — Hero restored to real photo per user request)**:
  - `three`, `@types/three`, `@react-three/fiber@^8.17.10`, `@react-three/drei@^9.114.0` are installed, and `src/components/three/Burger.tsx`, `EmbersPoints.tsx`, `HeroBurgerCanvas.tsx`, `HeroBurgerSlot.tsx` were written and verified passing build/61 FPS.
  - Per your final instruction, **`src/components/Hero.tsx` was switched back to display the real Dipy burger photo** instead of the 3D burger. The unused `src/components/three/*` files remain on disk (not imported in the app bundle) if you want to reuse `Burger.tsx` for M5 or delete them later.

## Decisions Made
- **Fonts**: Chose `Titan One` + `Poppins` (EN) and `Lalezar` + `Cairo` (AR) after comparing 4 EN display specimens (`bagel-fat-one`, `chango`, `rammetto-one` removed from `package.json` — run `npm prune` later if desired).
- **Brand Red**: Sampled `#C40807` directly from `reference/imgi_44_464190407_1230943871444418_4244256772001638279_n.jpg`; redrawn SVG logo verified side-by-side against the original raster.
- **Mobbin**: No `/reference/mobbin` directory was present and Mobbin MCP returned a paid-plan gate; `/docs/ux-notes.md` documents standard food-ordering UX patterns instead.
- **React Bits**: Implemented TS-CSS components directly in `src/components/reactbits/` (`reactbits.dev` registry URL failed from curl) with `prefers-reduced-motion`, low-end fallbacks, and Arabic RTL word/textPath wrappers.

## Known Bugs / Open TODOs
- **Missing menu photos**: Only 2 real photos exist (`grabfy-DfpdpbjRX0d-1.jpg` -> `dip-in-dipy`, `grabfy-DgPq6ZLRUPL-1.jpg` -> `tender-box`). Menu item images (`/images/menu/{slug}.webp`) for Milestone 4 are not generated yet.
- **Opening hours**: Placeholder in `src/config/brand.ts` (`TODO`).
- **Buffalo Chicken description**: `dipy_burger.txt` describes it as charcoal-grilled beef; confirm with owner.
- **Milestones remaining**: M4 (Menu UI + placeholders + detail drawer), M5 (Scroll story + Dip It sauces), M6 (Cart drawer + WhatsApp order + mobile bottom bar), M7 (Gallery + Map + Why Dipy), M8 (SEO JSON-LD, Lighthouse, `vercel.json`), M9 (`NOTES.md`).

## Exact Next Step
Start **Milestone 4**: generate `/public/images/menu/{slug}.webp` (2 real photos + 20 stylized SVG/Sharp poster placeholders), add `TiltedCard` in `src/components/reactbits/`, and build `MenuSection` + `ItemDetailDrawer` wired to `src/data/menu.json` and `/docs/ux-notes.md`.
