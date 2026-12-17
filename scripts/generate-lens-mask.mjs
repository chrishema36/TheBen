import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const imgDir = path.join(process.cwd(), 'public', 'images');
const scratchDir =
  'C:\\Users\\pc\\.gemini\\antigravity\\brain\\f78be224-4760-4c08-9e63-99e3c28a36a7\\scratch';
fs.mkdirSync(scratchDir, { recursive: true });

// Signed distance to rotated rounded rectangle in normalized UV space
function roundedBoxSDF(px, py, cx, cy, hw, hh, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);
  const dx = px - cx;
  const dy = py - cy;
  const lx = Math.abs(dx * cosA + dy * sinA) - (hw - r);
  const ly = Math.abs(-dx * sinA + dy * cosA) - (hh - r);
  const ox = Math.max(lx, 0);
  const oy = Math.max(ly, 0);
  return Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(lx, ly), 0) - r;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

async function main() {
  const srcPath = path.join(imgDir, 'theben-cutout.webp');
  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const maskBuf = Buffer.alloc(w * h);
  const previewBuf = Buffer.from(data);

  // Measure lens geometry carefully on 960x960 portrait:
  // Viewer-left lens interior (wider rectangular lens): center ~(0.573, 0.298), halfWidth ~0.056, halfHeight ~0.036, slight -2deg tilt
  // Viewer-right lens interior (perspectively foreshortened): center ~(0.706, 0.298), halfWidth ~0.035, halfHeight ~0.035, slight +1deg tilt
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;

      const dLeft = roundedBoxSDF(nx, ny, 0.574, 0.303, 0.0545, 0.0335, 0.016, -1.6);
      const dRight = roundedBoxSDF(nx, ny, 0.701, 0.300, 0.0335, 0.0335, 0.0145, 0.8);

      const mLeft = 1 - smoothstep(-0.005, 0.003, dLeft);
      const mRight = 1 - smoothstep(-0.005, 0.003, dRight);
      const val = Math.max(mLeft, mRight);

      maskBuf[y * w + x] = Math.round(val * 255);

      // Tint preview amber-gold where mask > 0 so we can visually inspect exact fit
      if (val > 0.01) {
        const idx = (y * w + x) * 4;
        previewBuf[idx] = Math.min(255, Math.round(previewBuf[idx] * (1 - val * 0.65) + 255 * val * 0.65));
        previewBuf[idx + 1] = Math.min(255, Math.round(previewBuf[idx + 1] * (1 - val * 0.65) + 205 * val * 0.65));
        previewBuf[idx + 2] = Math.min(255, Math.round(previewBuf[idx + 2] * (1 - val * 0.65) + 70 * val * 0.65));
      }
    }
  }

  await sharp(maskBuf, { raw: { width: w, height: h, channels: 1 } })
    .webp({ quality: 92 })
    .toFile(path.join(imgDir, 'theben-lenses-mask.webp'));

  await sharp(previewBuf, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: Math.floor(w * 0.3), top: Math.floor(h * 0.16), width: Math.floor(w * 0.55), height: Math.floor(h * 0.3) })
    .png()
    .toFile(path.join(scratchDir, 'lens-preview.png'));

  console.log('Generated lens mask and scratch preview.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
