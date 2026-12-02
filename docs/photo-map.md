# Dipy photo map

Sources checked in a real browser on 2026-12-02:

- Talabat: `https://www.talabat.com/egypt/restaurant/746196/dipy-sidi-besher-bahary?aid=9982` — blocked by Cloudflare (HTTP 403), so no images were downloaded from it.
- Instagram: `https://www.instagram.com/dipyburger/` — public profile loaded and exposed 640px post images in the DOM. One food post is saved locally as `reference/photos/originals/instagram-dipy-food.jpg` and used in the gallery.
- Facebook: `https://www.facebook.com/Dipyburger` — not used because the browser request did not complete reliably without login.

The requested CID-only embed was also tested in-browser but returned a blank map frame in this environment, so the Find Dipy card uses the permitted name-based embed fallback. The directions button still opens the supplied Dipy place URL.

## Dish mapping

| Slug | Source | Status |
|---|---|---|
| `original` | User-provided `اورجنال.jfif` | matched |
| `buffalo-box` | User-provided `بافلو بوكس.jfif` | matched |
| `beef-gun` | User-provided `بيف جن.jfif` | matched |
| `cheese-patty` | User-provided `تشيزي باتي.jfif` | matched |
| `smoked-mushroom` | User-provided `مشروم مدخن.jfif` | matched |
| `night-mare` | User-provided `نايت مير.jfif` | matched |
| `super-fire` | User-provided `سوبر فاير.jpg` | matched |
| `chicken-chilli` | User-provided `تشيكن تشيلي.jpg` | matched |
| `chicken-sticks` | User-provided `تشيكن ستيكس.jpg` | matched |
| `buffalo-chicken` | User-provided `دجاج بافلو.jfif` | matched |
| `chicken-classic` | User-provided `دجاج كلاسيك.jfif` | matched |
| `royal-club` | User-provided `رويال كلوب.jfif` | matched |
| `fire-sticks` | User-provided `فاير ستيكس.jfif` | matched |
| `fresh-white` | User-provided `فريش وايت.jpg` | matched |
| `war-box` | User-provided `وار بوكس.jpg` | matched |
| all other slugs | No usable local/source image yet | missing; slug-based poster fallback remains |

All matched user photos are preserved under `reference/photos/originals/` and processed to `public/images/menu/{slug}.webp`, width variants, and AVIF.
