import sharp from 'sharp';
import path from 'node:path';

const imgDir = path.join(process.cwd(), 'public', 'images');

async function generateCleanCutout() {
  const srcPath = path.join(imgDir, 'theben-portrait.jpg');
  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;

  // Sample pure studio backdrop points from top strip and left/right studio margins
  const samples = [];
  for (let x = 0; x < w; x += 4) {
    for (let y = 0; y < Math.floor(h * 0.055); y += 2) {
      const i = (y * w + x) * 4;
      samples.push([x / w, y / h, data[i], data[i + 1], data[i + 2]]);
    }
  }
  for (let y = Math.floor(h * 0.06); y < Math.floor(h * 0.65); y += 3) {
    for (let x = 0; x < Math.floor(w * 0.16); x += 3) {
      if (y / h > 0.56 && x / w > 0.08) continue;
      const i = (y * w + x) * 4;
      samples.push([x / w, y / h, data[i], data[i + 1], data[i + 2]]);
    }
    for (let x = Math.floor(w * 0.72); x < w; x += 3) {
      if (y / h > 0.52) continue;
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

  const G = 40;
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

  const lumaAt = (x, y) => {
    const xx = Math.min(w - 1, Math.max(0, x));
    const yy = Math.min(h - 1, Math.max(0, y));
    const i = (yy * w + xx) * 4;
    return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  };

  const bgDist = new Float32Array(w * h);
  const isStrongFg = new Uint8Array(w * h);

  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const idx = (y * w + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const [br, bg, bb] = getBg(x, y);

      const dr = r - br;
      const dg = g - bg;
      const db = b - bb;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      bgDist[y * w + x] = dist;

      let minL = 255;
      let maxL = 0;
      for (let oy = -2; oy <= 2; oy += 2) {
        for (let ox = -2; ox <= 2; ox += 2) {
          const l = lumaAt(x + ox, y + oy);
          if (l < minL) minL = l;
          if (l > maxL) maxL = l;
        }
      }
      const localContrast = maxL - minL;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      // Cool dark hair / braids strictly inside upper hair arc
      const isCoolHairTone =
        ny < 0.44 &&
        nx > 0.23 &&
        nx < 0.65 &&
        (b - bb >= 3.2 || (r - b < br - bb - 3.0 && localContrast > 4.5));

      // Tight inner skull anchor (well inside forehead/temple)
      const isHeadCore =
        ((nx - 0.44) / 0.145) ** 2 + ((ny - 0.29) / 0.175) ** 2 < 1.0;

      // Lower chest anchor (inside denim torso, never touching upper shoulder edge)
      const isChestAnchor = ny > 0.78 && nx > 0.18 && nx < 0.82;

      // True color foreground cues: cool denim, lit warm skin, mahogany guitar, high texture
      const isDenim = b > r * 0.84 && dist > 11;
      const isSkinOrFray = r > 72 || (r - b > 36 && r > 48);
      const isMahoganyGuitar = r > g * 1.38 && r > 52;

      if (
        isHeadCore ||
        isChestAnchor ||
        isCoolHairTone ||
        isDenim ||
        isSkinOrFray ||
        isMahoganyGuitar ||
        localContrast > 14 ||
        dist > 22
      ) {
        isStrongFg[y * w + x] = 1;
      }
    }
  }

  // Flood fill background from top, left, and right
  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  function canBeBg(x, y) {
    const p = y * w + x;
    if (isStrongFg[p]) return false;
    return bgDist[p] < 22;
  }

  for (let x = 0; x < w; x++) {
    if (!isBg[x] && canBeBg(x, 0)) {
      isBg[x] = 1;
      queue[tail++] = x;
    }
  }
  for (let y = 0; y < Math.floor(h * 0.82); y++) {
    const pL = y * w;
    if (!isBg[pL] && canBeBg(0, y)) {
      isBg[pL] = 1;
      queue[tail++] = pL;
    }
    const pR = y * w + (w - 1);
    if (!isBg[pR] && canBeBg(w - 1, y)) {
      isBg[pR] = 1;
      queue[tail++] = pR;
    }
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

  // Keep only the single largest connected foreground component (eliminates stray floating pixels)
  const compId = new Int32Array(w * h);
  let bestComp = 0;
  let bestCount = 0;
  let currentComp = 0;
  const cQueue = new Int32Array(w * h);

  for (let i = 0; i < w * h; i++) {
    if (!isBg[i] && compId[i] === 0) {
      currentComp++;
      let ch = 0;
      let ct = 0;
      compId[i] = currentComp;
      cQueue[ct++] = i;
      while (ch < ct) {
        const cp = cQueue[ch++];
        const cx = cp % w;
        for (let d = 0; d < 4; d++) {
          const np = cp + dirs[d];
          if (np < 0 || np >= w * h) continue;
          const npx = np % w;
          if (Math.abs(npx - cx) > 1) continue;
          if (!isBg[np] && compId[np] === 0) {
            compId[np] = currentComp;
            cQueue[ct++] = np;
          }
        }
      }
      if (ct > bestCount) {
        bestCount = ct;
        bestComp = currentComp;
      }
    }
  }

  const fg = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    fg[i] = compId[i] === bestComp ? 1 : 0;
  }

  // Soft matte boundary
  const alpha = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (!fg[p]) {
        alpha[p] = 0;
        continue;
      }
      let bgNeighbors = 0;
      for (let oy = -2; oy <= 2; oy++) {
        for (let ox = -2; ox <= 2; ox++) {
          const xx = Math.min(w - 1, Math.max(0, x + ox));
          const yy = Math.min(h - 1, Math.max(0, y + oy));
          if (!fg[yy * w + xx]) bgNeighbors++;
        }
      }
      if (bgNeighbors > 0 && bgDist[p] < 20 && !isStrongFg[p]) {
        alpha[p] = Math.max(0, 1 - bgNeighbors / 18);
      } else {
        alpha[p] = 1;
      }
    }
  }

  const smooth = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0;
      let wt = 0;
      for (let oy = -1; oy <= 1; oy++) {
        const yy = Math.min(h - 1, Math.max(0, y + oy));
        for (let ox = -1; ox <= 1; ox++) {
          const xx = Math.min(w - 1, Math.max(0, x + ox));
          const k = ox === 0 && oy === 0 ? 4 : ox === 0 || oy === 0 ? 2 : 1;
          s += alpha[yy * w + xx] * k;
          wt += k;
        }
      }
      smooth[y * w + x] = s / wt;
    }
  }

  const outBuf = Buffer.from(data);
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      let a = smooth[y * w + x];
      // Feather outer lower-left/right borders smoothly so shoulders & guitar edge blend naturally
      if (ny > 0.56) {
        const eL = Math.min(1, Math.max(0, (nx - 0.01) / 0.085));
        const eR = Math.min(1, Math.max(0, (0.99 - nx) / 0.075));
        const sideFeather = Math.pow(Math.min(eL, eR), 0.75);
        a *= sideFeather;
      }
      const idx = (y * w + x) * 4;
      outBuf[idx + 3] = Math.round(Math.min(1, Math.max(0, a)) * 255);
    }
  }

  await sharp(outBuf, { raw: { width: w, height: h, channels: 4 } })
    .resize(960, 960, { kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 88, alphaQuality: 95, effort: 5 })
    .toFile(path.join(imgDir, 'theben-cutout.webp'));

  console.log('Clean portrait cutout regenerated (v5 webp).');
}

generateCleanCutout().catch((err) => {
  console.error(err);
  process.exit(1);
});
