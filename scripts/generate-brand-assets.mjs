import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const REF_LOGO = path.join(ROOT, 'reference', 'imgi_44_464190407_1230943871444418_4244256772001638279_n.jpg');
const REF_BURGER = path.join(ROOT, 'reference', 'photos', 'grabfy-DfpdpbjRX0d-1.jpg');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SCREENSHOTS_DIR = path.join(ROOT, 'screenshots');

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function buildIcoBuffer(pngBuffers) {
  const count = pngBuffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  for (const { size, data } of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((p) => p.data)]);
}

function createLogoSvg(brandRed) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="512" height="512">
  <rect x="0" y="0" width="200" height="200" fill="${brandRed}" />
  <g>
    <path d="M27 65 H32 V102 H27 C20 102 18 98 18 92 V75 C18 69 20 65 27 65 Z" fill="#FFFFFF" />
    <polygon points="21,88 32,68 32,99" fill="#0F0202" />
    <path d="M35 65 H43 C56 65 64 73 64 83.5 C64 94 56 102 43 102 H35 V99 C44 99 49 93 49 83.5 C49 74 44 68 35 68 Z" fill="#FFFFFF" />
  </g>
  <path d="M68 65 H88 V67 C84 68 83 71 83 76 V91 C83 96 84 99 88 100 V102 H68 V100 C72 99 73 96 73 91 V76 C73 71 72 68 68 67 Z" fill="#FFFFFF" />
  <g>
    <path d="M93 65 H111 V128 C111 132 113 135 117 136 V138 H91 V136 C95 135 97 132 97 128 V76 C97 71 95 68 93 67 Z" fill="#FFFFFF" />
    <polygon points="99,91 111,69 111,103" fill="#0F0202" />
    <path d="M114 65 H122 C133 65 140 72 140 83.5 C140 95 133 102 122 102 H114 V98 C121 98 125 92 125 83.5 C125 75 121 69 114 69 Z" fill="#FFFFFF" />
  </g>
  <path d="M142 65 H155 C154 68 156 76 160 85 L167 72 C169 68 168 66 166 65 H184 V67 C180 68 177 71 174 77 L161 102 H144 V100 C148 99 150 96 152 92 L144 72 C143 69 142 67 142 65 Z" fill="#FFFFFF" />
  <g transform="translate(119, 134) scale(0.62, 1.05)">
    <text x="0" y="0" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="23" letter-spacing="0.5">BURGER</text>
  </g>
</svg>`;
}

async function main() {
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.mkdir(SCREENSHOTS_DIR, { recursive: true });

  // 1. Sample exact brand red from original logo top-left corner (10x10 patch)
  const { data, info } = await sharp(REF_LOGO)
    .extract({ left: 4, top: 4, width: 12, height: 12 })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  const pxCount = info.width * info.height;
  for (let i = 0; i < data.length; i += info.channels) {
    rSum += data[i];
    gSum += data[i + 1];
    bSum += data[i + 2];
  }
  const brandRed = rgbToHex(
    Math.round(rSum / pxCount),
    Math.round(gSum / pxCount),
    Math.round(bSum / pxCount)
  );
  console.log('Sampled Brand Red:', brandRed);

  // 2. Write SVG favicon & generate side-by-side comparison with original raster
  const svgStr = createLogoSvg(brandRed);
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), svgStr, 'utf8');

  const origScaled = await sharp(REF_LOGO).resize(256, 256, { kernel: 'lanczos3' }).png().toBuffer();
  const svgRendered = await sharp(Buffer.from(svgStr)).resize(256, 256).png().toBuffer();

  await sharp({
    create: {
      width: 540,
      height: 296,
      channels: 4,
      background: { r: 255, g: 241, b: 220, alpha: 1 }
    }
  })
    .composite([
      { input: origScaled, left: 12, top: 20 },
      { input: svgRendered, left: 272, top: 20 }
    ])
    .png()
    .toFile(path.join(SCREENSHOTS_DIR, 'logo-compare.png'));

  // 3. Export favicon suite (from crisp SVG; we will inspect logo-compare.png and swap if needed)
  const icoSizes = [16, 32, 48];
  const icoPngs = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      data: await sharp(Buffer.from(svgStr)).resize(size, size).png().toBuffer()
    }))
  );
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), buildIcoBuffer(icoPngs));

  await sharp(Buffer.from(svgStr)).resize(180, 180).png().toFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));
  await sharp(Buffer.from(svgStr)).resize(192, 192).png().toFile(path.join(PUBLIC_DIR, 'android-chrome-192x192.png'));
  await sharp(Buffer.from(svgStr)).resize(512, 512).png().toFile(path.join(PUBLIC_DIR, 'android-chrome-512x512.png'));

  // 4. Write site.webmanifest
  const manifest = {
    name: 'Dipy Burger — More Than Just Grill',
    short_name: 'Dipy Burger',
    start_url: '/',
    display: 'standalone',
    background_color: '#B30B14',
    theme_color: brandRed,
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      }
    ]
  };
  await fs.writeFile(path.join(PUBLIC_DIR, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');

  // 5. Generate 1200x630 OG image (red bg, logo, burger photo, tagline)
  const burgerCrop = await sharp(REF_BURGER)
    .resize(460, 510, { fit: 'cover', position: 'center' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="460" height="510"><rect x="0" y="0" width="460" height="510" rx="28" fill="none" stroke="#2A0507" stroke-width="10"/></svg>`
        )
      }
    ])
    .png()
    .toBuffer();

  const logoBadge = await sharp(Buffer.from(svgStr)).resize(150, 150).png().toBuffer();

  const ogTextOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#B30B14" />
      <rect x="24" y="24" width="1152" height="582" rx="34" fill="#B30B14" stroke="#FFF1DC" stroke-width="6" />
      <text x="80" y="310" fill="#FFF1DC" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="68">CHARCOAL GRILLED.</text>
      <text x="80" y="390" fill="#F47B20" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="56">MORE THAN JUST GRILL.</text>
      <text x="80" y="460" fill="#FFF1DC" font-family="Arial, sans-serif" font-weight="700" font-size="28">100% Homemade Burger &amp; Crispy Chicken</text>
      <text x="80" y="510" fill="#FFF1DC" font-family="Arial, sans-serif" font-weight="600" font-size="24">Sidi Bishr Bahary, Alexandria · 0221235750 / 01018005862</text>
    </svg>
  `);

  await sharp(ogTextOverlay)
    .composite([
      { input: logoBadge, left: 80, top: 72 },
      { input: burgerCrop, left: 680, top: 60 }
    ])
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-image.png'));

  console.log('Generated brand assets in /public successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
