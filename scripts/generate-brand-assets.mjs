// Generates optimized official brand assets for GHARIEB TECHNOLOGIES from the supplied logo files.
//
//   npm run brand
//
// Preserves exact logo proportions, shapes, and colors — nothing is redrawn or fabricated.

import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const LIGHT_LOGO = 'GHARIEB TECHNOLOGIES Logo Light.jpg';
const DARK_LOGO = 'GHARIEB TECHNOLOGIES Logo Dark.jpg';
const DARK_BADGE = 'GHARIEB TECHNOLOGIES Badge Dark.jpg';

const SRC_OUT = 'src/assets/brand';
const PUBLIC_OUT = 'public';
const NAVY_DEEP = '#081B3D';
const CYAN = '#38BDF8';

await mkdir(SRC_OUT, { recursive: true });
await mkdir(PUBLIC_OUT, { recursive: true });

// 1. Extract the exact 3D "G" emblem from the clean white-background official logo (1024x682).
//    Top half contains only the "G" mark; flood-fill removes only the outer white background.
const { data, info } = await sharp(LIGHT_LOGO).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = (x, y) => (y * W + x) * 4;
const minChannel = (x, y) => {
  const i = px(x, y);
  return Math.min(data[i], data[i + 1], data[i + 2]);
};

const BG_THRESHOLD = 238;
const MIN_BG_AREA = 200;
const EDGE_BAND = 4;

function findBackground() {
  const seen = new Uint8Array(W * H);
  const background = new Uint8Array(W * H);
  for (let start = 0; start < W * H; start++) {
    if (seen[start] || minChannel(start % W, Math.floor(start / W)) < BG_THRESHOLD) continue;
    const region = [];
    const stack = [start];
    seen[start] = 1;
    while (stack.length) {
      const p = stack.pop();
      region.push(p);
      const x = p % W;
      const y = Math.floor(p / W);
      for (const [nx, ny] of [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ]) {
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (!seen[n] && minChannel(nx, ny) >= BG_THRESHOLD) {
          seen[n] = 1;
          stack.push(n);
        }
      }
    }
    if (region.length >= MIN_BG_AREA) for (const p of region) background[p] = 1;
  }
  return background;
}

function dilate(mask, radius) {
  let current = mask;
  for (let r = 0; r < radius; r++) {
    const next = current.slice();
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (!current[y * W + x]) continue;
        if (x > 0) next[y * W + x - 1] = 1;
        if (x < W - 1) next[y * W + x + 1] = 1;
        if (y > 0) next[(y - 1) * W + x] = 1;
        if (y < H - 1) next[(y + 1) * W + x] = 1;
      }
    }
    current = next;
  }
  return current;
}

const edgeBand = dilate(findBackground(), EDGE_BAND);

function unmixWhite(x, y) {
  const i = px(x, y);
  if (!edgeBand[y * W + x]) return [data[i], data[i + 1], data[i + 2], 255];
  const alpha = 1 - minChannel(x, y) / 255;
  if (alpha <= 0.02) return [0, 0, 0, 0];
  const channel = (c) => Math.max(0, Math.min(255, Math.round((c - (1 - alpha) * 255) / alpha)));
  return [channel(data[i]), channel(data[i + 1]), channel(data[i + 2]), Math.round(alpha * 255)];
}

// Region containing the 3D "G" mark above the wordmark in the 1024x682 light logo
const EMBLEM_REGION = { left: 260, top: 40, width: 504, height: 355 };
const emblemOut = Buffer.alloc(EMBLEM_REGION.width * EMBLEM_REGION.height * 4);
for (let y = 0; y < EMBLEM_REGION.height; y++) {
  for (let x = 0; x < EMBLEM_REGION.width; x++) {
    emblemOut.set(
      unmixWhite(EMBLEM_REGION.left + x, EMBLEM_REGION.top + y),
      (y * EMBLEM_REGION.width + x) * 4,
    );
  }
}

const emblemPng = await sharp(emblemOut, {
  raw: { width: EMBLEM_REGION.width, height: EMBLEM_REGION.height, channels: 4 },
})
  .trim({ threshold: 10 })
  .png()
  .toBuffer();

// Save transparent 3D G emblem for footer / compact marks
await sharp(emblemPng)
  .resize({ width: 320 })
  .webp({ quality: 90, alphaQuality: 95 })
  .toFile(`${SRC_OUT}/gharieb-emblem.webp`);

// 2. Optimize the official Dark Hero Lockup (exact center lockup from Dark Logo, no corner waves)
await sharp(DARK_LOGO)
  .extract({ left: 212, top: 82, width: 600, height: 495 })
  .resize({ width: 720 })
  .webp({ quality: 92 })
  .toFile(`${SRC_OUT}/gharieb-lockup-dark.webp`);

// 3. Optimize the official circular Dark Badge for crisp hero/app icon presentation
await sharp(DARK_BADGE)
  .resize({ width: 512, height: 512 })
  .webp({ quality: 92 })
  .toFile(`${SRC_OUT}/gharieb-badge-dark.webp`);

// 4. Favicons using the official 3D G emblem on Deep Navy (#081B3D) rounded tile
async function buildFavicon(size, radius) {
  const tile = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="${radius}" fill="${NAVY_DEEP}"/>
    </svg>`,
  );
  const pad = Math.round(size * 0.8);
  const mark = await sharp(emblemPng).resize({ width: pad, height: pad, fit: 'inside' }).toBuffer();
  return sharp(tile).composite([{ input: mark, gravity: 'center' }]).png({ compressionLevel: 9 });
}

await (await buildFavicon(32, 7)).toFile(`${PUBLIC_OUT}/favicon-32.png`);
await (await buildFavicon(48, 10)).toFile(`${PUBLIC_OUT}/favicon-48.png`);

// Apple Touch Icon using official square Dark Badge
await sharp(DARK_BADGE).resize(180, 180).png({ compressionLevel: 9 }).toFile(`${PUBLIC_OUT}/apple-touch-icon.png`);

// 5. Open Graph Social Preview (1200x630) using the official Dark Corporate Logo banner
const darkHeroOg = await sharp(DARK_LOGO)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .toBuffer();

const ogOverlay = Buffer.from(
  `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#06142E" stop-opacity="0"/>
        <stop offset="84%" stop-color="#06142E" stop-opacity="0"/>
        <stop offset="100%" stop-color="#06142E" stop-opacity="0.88"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#fade)"/>
    <text x="600" y="592" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
      font-weight="600" font-size="20" fill="${CYAN}" letter-spacing="4">ENGINEERING INTELLIGENT DIGITAL SYSTEMS.</text>
  </svg>`,
);

await sharp(darkHeroOg)
  .composite([{ input: ogOverlay }])
  .png({ compressionLevel: 9 })
  .toFile(`${PUBLIC_OUT}/og-image.png`);

console.log('Official GHARIEB TECHNOLOGIES brand assets generated successfully.');
