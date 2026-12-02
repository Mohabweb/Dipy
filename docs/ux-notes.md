# Food Ordering UX Pattern Notes

> Note on Mobbin references: No `/reference/mobbin` directory was present in the workspace, and the Mobbin MCP returned a paid-plan requirement (`Mobbin MCP requires a paid plan`). Per Milestone 4/6 planning, these patterns capture standard, high-converting food-ordering UX conventions adapted to Dipy Burger's retro-pop aesthetic and bilingual EN/AR requirements without copying any external brand visuals or copy.

## 1. Menu Card Anatomy
- **Visual hierarchy:** Prominent 4:3 food visual on top (with subtle pop-out overlap on hover), bold uppercase dish name, concise 2-line ingredient summary (`-webkit-line-clamp: 2`), price badge in bold currency (`115 LE` / `115 ج.م`), and a single tactile `+ Add` action button that doesn't clutter the card.
- **Variants on one card:** Items with size options (`Tender Box 3 pcs. / 5 pcs.`) display an inline segmented pill toggle right above the price/add row so users don't have to hunt for a second card.
- **Dietary / flavor signals:** Max 1–2 crisp pills (`Spicy`, `Cheesy`, `Box`, `Mushroom`) on the image corner or header; never stack 4+ badges.

## 2. Sticky Category Tabs & Filter Chips
- **Two-tier navigation:** Primary category tabs (`Beef Burger` / `Chicken Burger`) stick cleanly below the floating navbar on scroll so diners can jump sections effortlessly on mobile.
- **Secondary filter chips:** Horizontal scrollable chip row (`All`, `Spicy`, `Cheesy`, `Boxes`, `Mushroom`) with clear active state (`#2A0507` border + `#F47B20` fill) and an item count or instant empty-state reset button.

## 3. Item Detail Sheet / Drawer
- **Desktop vs Mobile:** Right-side (or start-aligned in RTL) slide-over drawer on desktop (`max-width: 460px`), bottom-sheet feel on mobile (`390px`), dismissible via backdrop click, close button, or `ESC`.
- **Content flow:** Large hero dish image -> Title & Price -> Full EN/AR description & tags -> Size selector (when applicable) -> Optional per-item kitchen note (`"No onions, extra cheddar..."`) -> Quantity stepper (`- 1 +`) -> Full-width sticky primary CTA (`Add to Cart — 140 LE`).

## 4. Cart Drawer & WhatsApp Checkout Flow
- **Zero-friction ordering:** Slide-over drawer showing item thumbnail, name, selected size, optional note preview, inline `- / + / Remove` stepper, and live subtotal.
- **Empty state:** Warm, playful illustration/badge + `"Your bag is empty — explore the grill"` button that closes the drawer and scrolls smoothly to `#menu`.
- **Checkout block:** Compact customer fields (`Name`, `Delivery Address` in Alexandria, optional `Order Note`), clear disclaimer (`"Final price confirmed on WhatsApp/phone."`), and two clear paths:
  1. **Order via WhatsApp** (builds formatted EN or AR message matching active UI language and opens `wa.me/201018005862`).
  2. **Order on Talabat** / **Call Hotline** (`0221235750`) fallback links.

## 5. Micro-interactions & Accessibility
- **Immediate cart feedback:** Adding an item triggers a brief badge bump on the navbar/floating cart trigger and optional non-intrusive toast confirmation.
- **Accessibility & RTL:** Focus trap inside open drawers, `aria-modal="true"`, `ESC` to close, `44x44px` minimum tap targets on steppers, and CSS logical properties (`inset-inline-end`, `margin-inline`) so sheets slide from the natural trailing edge in both LTR and RTL.
