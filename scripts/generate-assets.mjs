import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const texDir = path.join(root, 'public', 'textures');
const imgDir = path.join(root, 'public', 'images');
const brainDir =
  'C:\\Users\\pc\\.gemini\\antigravity\\brain\\f78be224-4760-4c08-9e63-99e3c28a36a7';

fs.mkdirSync(texDir, { recursive: true });
fs.mkdirSync(imgDir, { recursive: true });

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 1. Tileable Pebble Leather Texture (480x480)
async function generatePebbleTexture() {
  const size = 480;
  const grid = 24;
  const rand = mulberry32(42077);
  const pts = [];
  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      pts.push({
        x: (gx + 0.15 + rand() * 0.7) * (size / grid),
        y: (gy + 0.15 + rand() * 0.7) * (size / grid),
        shade: 0.86 + rand() * 0.14,
      });
    }
  }

  const buf = Buffer.alloc(size * size * 4);
  const cellW = size / grid;

  for (let y = 0; y < size; y++) {
    const gy = Math.floor(y / cellW);
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / cellW);
      let d1 = 1e9;
      let d2 = 1e9;
      let pShade = 1;

      for (let oy = -1; oy <= 1; oy++) {
        const ny = (gy + oy + grid) % grid;
        const wrapY = gy + oy < 0 ? -size : gy + oy >= grid ? size : 0;
        for (let ox = -1; ox <= 1; ox++) {
          const nx = (gx + ox + grid) % grid;
          const wrapX = gx + ox < 0 ? -size : gx + ox >= grid ? size : 0;
          const p = pts[ny * grid + nx];
          const dx = p.x + wrapX - x;
          const dy = p.y + wrapY - y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            pShade = p.shade;
          } else if (d < d2) {
            d2 = d;
          }
        }
      }

      const edge = Math.min(1, Math.max(0, (d2 - d1) / (cellW * 0.42)));
      const dome = Math.pow(edge, 0.55);
      const val = Math.round(Math.min(255, Math.max(0, (182 + dome * 68) * pShade)));
      const alpha = Math.round(Math.min(255, Math.max(0, 32 + (1 - dome) * 44)));

      const idx = (y * size + x) * 4;
      buf[idx] = val;
      buf[idx + 1] = Math.max(0, val - 4);
      buf[idx + 2] = Math.max(0, val - 10);
      buf[idx + 3] = alpha;
    }
  }

  await sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toFile(path.join(texDir, 'tex-pebble.png'));
}

// 2. Dark Leather Texture (512x512)
async function generateLeatherTexture() {
  const size = 512;
  const grid = 32;
  const rand = mulberry32(99113);
  const pts = [];
  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      pts.push({
        x: (gx + 0.12 + rand() * 0.76) * (size / grid),
        y: (gy + 0.12 + rand() * 0.76) * (size / grid),
        tone: 0.8 + rand() * 0.25,
      });
    }
  }

  const buf = Buffer.alloc(size * size * 4);
  const cellW = size / grid;

  for (let y = 0; y < size; y++) {
    const gy = Math.floor(y / cellW);
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / cellW);
      let d1 = 1e9;
      let d2 = 1e9;
      let tone = 1;
      for (let oy = -1; oy <= 1; oy++) {
        const ny = (gy + oy + grid) % grid;
        const wrapY = gy + oy < 0 ? -size : gy + oy >= grid ? size : 0;
        for (let ox = -1; ox <= 1; ox++) {
          const nx = (gx + ox + grid) % grid;
          const wrapX = gx + ox < 0 ? -size : gx + ox >= grid ? size : 0;
          const p = pts[ny * grid + nx];
          const dx = p.x + wrapX - x;
          const dy = p.y + wrapY - y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            tone = p.tone;
          } else if (d < d2) {
            d2 = d;
          }
        }
      }
      const ridge = Math.min(1, (d2 - d1) / (cellW * 0.35));
      const v = Math.round(Math.min(255, (100 + Math.pow(ridge, 0.5) * 60) * tone));
      const idx = (y * size + x) * 4;
      buf[idx] = v;
      buf[idx + 1] = v - 2;
      buf[idx + 2] = v - 6;
      buf[idx + 3] = 52;
    }
  }

  await sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toFile(path.join(texDir, 'tex-leather.png'));
}

// 3. Micro Grain (256x256)
async function generateGrainTexture() {
  const size = 256;
  const rand = mulberry32(7331);
  const buf = Buffer.alloc(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const n = rand();
    const v = Math.round(115 + n * 40);
    const idx = i * 4;
    buf[idx] = v;
    buf[idx + 1] = v - 2;
    buf[idx + 2] = v - 5;
    buf[idx + 3] = Math.round(28 + n * 24);
  }
  await sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toFile(path.join(texDir, 'tex-grain.png'));
}

// 4. Soft Radial Light (800x800)
async function generateLightTexture() {
  const size = 800;
  const buf = Buffer.alloc(size * size * 4);
  const cx = size * 0.5;
  const cy = size * 0.38;
  const maxR = size * 0.62;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.sqrt(dx * dx + dy * dy);
      const t = Math.max(0, 1 - r / maxR);
      const glow = Math.pow(t, 1.8);
      const idx = (y * size + x) * 4;
      buf[idx] = 255;
      buf[idx + 1] = 248;
      buf[idx + 2] = 232;
      buf[idx + 3] = Math.round(glow * 120);
    }
  }
  await sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toFile(path.join(texDir, 'tex-light.png'));
}

// 5. High-precision Portrait Cutout (protects braids, sunglasses, face, and smooth shoulder blend)
async function generatePortraitCutout() {
  const srcPath = path.join(imgDir, 'theben-portrait.jpg');
  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;

  // Border samples strictly from upper corners / outer flanks away from head
  const samples = [];
  for (let x = 0; x < w; x += 4) {
    for (let y = 0; y < Math.floor(h * 0.05); y += 2) {
      const i = (y * w + x) * 4;
      samples.push([x / w, y / h, data[i], data[i + 1], data[i + 2]]);
    }
  }
  for (let y = Math.floor(h * 0.05); y < Math.floor(h * 0.52); y += 4) {
    for (let x = 0; x < Math.floor(w * 0.14); x += 3) {
      const i = (y * w + x) * 4;
      samples.push([x / w, y / h, data[i], data[i + 1], data[i + 2]]);
    }
    for (let x = Math.floor(w * 0.82); x < w; x += 3) {
      const i = (y * w + x) * 4;
      samples.push([x / w, y / h, data[i], data[i + 1], data[i + 2]]);
    }
  }

  function estimateBg(nx, ny) {
    let wr = 0, wg = 0, wb = 0, wsum = 0;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const dx = nx - s[0];
      const dy = ny - s[1];
      const wt = 1 / (0.02 + dx * dx + dy * dy);
      wr += s[2] * wt;
      wg += s[3] * wt;
      wb += s[4] * wt;
      wsum += wt;
    }
    return [wr / wsum, wg / wsum, wb / wsum];
  }

  const G = 32;
  const bgGrid = new Float32Array((G + 1) * (G + 1) * 3);
  for (let gy = 0; gy <= G; gy++) {
    for (let gx = 0; gx <= G; gx++) {
      const [r, g, b] = estimateBg(gx / G, gy / G);
      const gi = (gy * (G + 1) + gx) * 3;
      bgGrid[gi] = r;
      bgGrid[gi + 1] = g;
      bgGrid[gi + 2] = b;
    }
  }

  function getBg(x, y) {
    const fx = (x / w) * G;
    const fy = (y / h) * G;
    const gx = Math.min(G - 1, Math.floor(fx));
    const gy = Math.min(G - 1, Math.floor(fy));
    const tx = fx - gx;
    const ty = fy - gy;
    const i00 = (gy * (G + 1) + gx) * 3;
    const i10 = (gy * (G + 1) + gx + 1) * 3;
    const i01 = ((gy + 1) * (G + 1) + gx) * 3;
    const i11 = ((gy + 1) * (G + 1) + gx + 1) * 3;
    return [
      (bgGrid[i00] * (1 - tx) + bgGrid[i10] * tx) * (1 - ty) +
        (bgGrid[i01] * (1 - tx) + bgGrid[i11] * tx) * ty,
      (bgGrid[i00 + 1] * (1 - tx) + bgGrid[i10 + 1] * tx) * (1 - ty) +
        (bgGrid[i01 + 1] * (1 - tx) + bgGrid[i11 + 1] * tx) * ty,
      (bgGrid[i00 + 2] * (1 - tx) + bgGrid[i10 + 2] * tx) * (1 - ty) +
        (bgGrid[i01 + 2] * (1 - tx) + bgGrid[i11 + 2] * tx) * ty,
    ];
  }

  // Local edge detector + color difference vs estimated studio halo
  const bgScore = new Float32Array(w * h);
  const darkerThanBg = new Uint8Array(w * h);
  const edgeStrength = new Float32Array(w * h);

  const lumaAt = (x, y) => {
    const xx = Math.min(w - 1, Math.max(0, x));
    const yy = Math.min(h - 1, Math.max(0, y));
    const i = (yy * w + xx) * 4;
    return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const [br, bg, bb] = getBg(x, y);
      const dist = Math.sqrt((r - br) ** 2 + (g - bg) ** 2 + (b - bb) ** 2);
      bgScore[y * w + x] = dist;

      // Dark braided hair is noticeably darker (lower R) than the warm brown studio glow
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const bgLuma = 0.299 * br + 0.587 * bg + 0.114 * bb;
      if (luma < bgLuma - 6.5) {
        darkerThanBg[y * w + x] = 1;
      }

      const gx = Math.abs(lumaAt(x + 1, y) - lumaAt(x - 1, y));
      const gy = Math.abs(lumaAt(x, y + 1) - lumaAt(x, y - 1));
      edgeStrength[y * w + x] = gx + gy;
    }
  }

  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  function canBeBg(px, py) {
    const nx = px / w;
    const ny = py / h;
    // Strict interior protection ellipse for hair top/core, sunglasses, face, beard & vest
    const headDist = ((nx - 0.48) / 0.20) ** 2 + ((ny - 0.30) / 0.24) ** 2;
    if (headDist < 1.0) return false;
    // Protect torso / shoulders / guitar region
    if (ny > 0.56 && nx > 0.08 && nx < 0.94) return false;
    if (ny > 0.72) return false;

    const p = py * w + px;
    if (darkerThanBg[p]) return false;
    if (edgeStrength[p] > 14) return false;
    return bgScore[p] < 13.5;
  }

  function trySeed(x, y) {
    const p = y * w + x;
    if (isBg[p]) return;
    if (canBeBg(x, y)) {
      isBg[p] = 1;
      queue[tail++] = p;
    }
  }

  for (let x = 0; x < w; x++) trySeed(x, 0);
  for (let y = 0; y < Math.floor(h * 0.7); y++) {
    trySeed(0, y);
    trySeed(w - 1, y);
  }

  const dirs = [-1, 1, -w, w];
  while (head < tail) {
    const p = queue[head++];
    const px = p % w;
    for (let d = 0; d < 4; d++) {
      const np = p + dirs[d];
      if (np < 0 || np >= w * h) continue;
      const npx = np % w;
      if (Math.abs(npx - px) > 1) continue;
      if (isBg[np]) continue;
      const npy = (np - npx) / w;
      if (canBeBg(npx, npy)) {
        isBg[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  // Soft 2px feather on boundary
  const mask = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) mask[i] = isBg[i] ? 0 : 1;

  const blurred = new Float32Array(w * h);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass === 0 ? mask : blurred;
    const dst = pass === 0 ? blurred : mask;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        let cnt = 0;
        for (let oy = -1; oy <= 1; oy++) {
          const yy = Math.min(h - 1, Math.max(0, y + oy));
          for (let ox = -1; ox <= 1; ox++) {
            const xx = Math.min(w - 1, Math.max(0, x + ox));
            sum += src[yy * w + xx];
            cnt++;
          }
        }
        dst[y * w + x] = sum / cnt;
      }
    }
  }

  const outBuf = Buffer.from(data);
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      let a = mask[y * w + x];
      // Smooth side taper near lower edge so shoulders blend naturally into light cream canvas
      if (ny > 0.62) {
        const edgeL = Math.min(1, nx / 0.04);
        const edgeR = Math.min(1, (1 - nx) / 0.03);
        a *= Math.min(edgeL, edgeR);
      }
      const idx = (y * w + x) * 4;
      outBuf[idx + 3] = Math.round(Math.min(1, Math.max(0, a)) * 255);
    }
  }

  await sharp(outBuf, { raw: { width: w, height: h, channels: 4 } })
    .resize(w * 2, h * 2, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toFile(path.join(imgDir, 'theben-cutout.png'));
}

// 6. Stage the 5 generated editorial images + create 3 crisp editorial detail variants
async function stageEditorialImages() {
  const mapping = [
    ['stage_arena_gold_1797493953679.jpg', 'stage-arena-gold.png'],
    ['guitar_studio_warm_1797493975744.jpg', 'guitar-studio-warm.png'],
    ['crowd_hands_glow_1797493991361.jpg', 'crowd-hands-glow.png'],
    ['stage_silhouette_smoke_1797494174492.jpg', 'stage-silhouette-smoke.png'],
    ['vinyl_gold_edition_1797494220748.jpg', 'vinyl-gold-edition.png'],
  ];

  for (const [srcName, dstName] of mapping) {
    const src = path.join(brainDir, srcName);
    if (fs.existsSync(src)) {
      await sharp(src).png().toFile(path.join(imgDir, dstName));
    }
  }

  // Derive 3 focused 3:4 detail compositions from our high-res assets so every slot has unique framing
  const guitarMeta = await sharp(path.join(imgDir, 'guitar-studio-warm.png')).metadata();
  if (guitarMeta.width && guitarMeta.height) {
    // mic-stand-spotlight.png: dramatic tight vertical focus on vintage brass condenser mic
    const cw = Math.floor(guitarMeta.width * 0.56);
    const ch = Math.floor(guitarMeta.height * 0.72);
    await sharp(path.join(imgDir, 'guitar-studio-warm.png'))
      .extract({
        left: Math.floor(guitarMeta.width * 0.42),
        top: Math.floor(guitarMeta.height * 0.08),
        width: cw,
        height: ch,
      })
      .resize(768, 1024)
      .modulate({ brightness: 0.92, saturation: 1.05 })
      .png()
      .toFile(path.join(imgDir, 'mic-stand-spotlight.png'));
  }

  const arenaMeta = await sharp(path.join(imgDir, 'stage-arena-gold.png')).metadata();
  if (arenaMeta.width && arenaMeta.height) {
    // kigali-night-lights.png: dramatic upper arena roof lights & glowing tiers
    const cw = Math.floor(arenaMeta.width * 0.72);
    const ch = Math.floor(arenaMeta.height * 0.58);
    await sharp(path.join(imgDir, 'stage-arena-gold.png'))
      .extract({
        left: Math.floor(arenaMeta.width * 0.14),
        top: Math.floor(arenaMeta.height * 0.04),
        width: cw,
        height: ch,
      })
      .resize(768, 1024)
      .modulate({ brightness: 0.96, saturation: 1.1 })
      .png()
      .toFile(path.join(imgDir, 'kigali-night-lights.png'));
  }

  const silMeta = await sharp(path.join(imgDir, 'stage-silhouette-smoke.png')).metadata();
  if (silMeta.width && silMeta.height) {
    // backstage-corridor.png: zoomed backlit rim-light spotlight beam crop
    const cw = Math.floor(silMeta.width * 0.65);
    const ch = Math.floor(silMeta.height * 0.72);
    await sharp(path.join(imgDir, 'stage-silhouette-smoke.png'))
      .extract({
        left: Math.floor(silMeta.width * 0.22),
        top: Math.floor(silMeta.height * 0.12),
        width: cw,
        height: ch,
      })
      .resize(768, 1024)
      .tint({ r: 235, g: 205, b: 145 })
      .png()
      .toFile(path.join(imgDir, 'backstage-corridor.png'));
  }
}

async function main() {
  await generatePebbleTexture();
  await generateLeatherTexture();
  await generateGrainTexture();
  await generateLightTexture();
  await generatePortraitCutout();
  await stageEditorialImages();
  console.log('Assets, cutout, and editorial images ready.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
