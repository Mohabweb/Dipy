import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const HERO_SRC = path.join(ROOT, 'reference', 'photos', 'grabfy-DfpdpbjRX0d-1.jpg');
const TENDERS_SRC = path.join(ROOT, 'reference', 'photos', 'grabfy-DgPq6ZLRUPL-1.jpg');
const OUT_DIR = path.join(ROOT, 'public', 'images');

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  // Hero burger image (480w and 800w in WebP + AVIF)
  await sharp(HERO_SRC)
    .resize(800, 900, { fit: 'cover', position: 'center' })
    .webp({ quality: 82 })
    .toFile(path.join(OUT_DIR, 'hero-burger.webp'));

  await sharp(HERO_SRC)
    .resize(800, 900, { fit: 'cover', position: 'center' })
    .avif({ quality: 65 })
    .toFile(path.join(OUT_DIR, 'hero-burger.avif'));

  await sharp(HERO_SRC)
    .resize(480, 540, { fit: 'cover', position: 'center' })
    .webp({ quality: 80 })
    .toFile(path.join(OUT_DIR, 'hero-burger-480.webp'));

  // Thumbnail for hero floating pill
  await sharp(HERO_SRC)
    .resize(160, 160, { fit: 'cover', position: 'center' })
    .webp({ quality: 80 })
    .toFile(path.join(OUT_DIR, 'dip-in-dipy-thumb.webp'));

  // Tenders preview image (for later gallery / menu)
  await sharp(TENDERS_SRC)
    .resize(800, 600, { fit: 'cover', position: 'center' })
    .webp({ quality: 82 })
    .toFile(path.join(OUT_DIR, 'tenders-basket.webp'));

  console.log('Optimized hero images into /public/images');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
