import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const imgDir = path.join(root, 'public', 'images');
const texDir = path.join(root, 'public', 'textures');

async function optimize() {
  // 1. Optimize photographic images -> crisp WebP (max 960px wide, q=82)
  const photoNames = [
    'stage-arena-gold',
    'guitar-studio-warm',
    'crowd-hands-glow',
    'stage-silhouette-smoke',
    'vinyl-gold-edition',
    'kigali-night-lights',
    'mic-stand-spotlight',
    'backstage-corridor',
  ];

  for (const name of photoNames) {
    const pngPath = path.join(imgDir, `${name}.png`);
    const webpPath = path.join(imgDir, `${name}.webp`);
    if (fs.existsSync(pngPath)) {
      await sharp(pngPath)
        .resize({ width: 900, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(webpPath);
      fs.unlinkSync(pngPath);
      const stat = fs.statSync(webpPath);
      console.log(`${name}.webp -> ${(stat.size / 1024).toFixed(1)} KB`);
    }
  }

  // 2. Optimize original uploaded portrait -> WebP
  const jpgPortrait = path.join(imgDir, 'theben-portrait.jpg');
  const webpPortrait = path.join(imgDir, 'theben-portrait.webp');
  if (fs.existsSync(jpgPortrait)) {
    await sharp(jpgPortrait)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(webpPortrait);
    const stat = fs.statSync(webpPortrait);
    console.log(`theben-portrait.webp -> ${(stat.size / 1024).toFixed(1)} KB`);
  }

  // 3. Optimize transparent cutout -> WebP with crisp alpha channel
  const pngCutout = path.join(imgDir, 'theben-cutout.png');
  const webpCutout = path.join(imgDir, 'theben-cutout.webp');
  if (fs.existsSync(pngCutout)) {
    await sharp(pngCutout)
      .resize({ width: 960, withoutEnlargement: true })
      .webp({ quality: 88, alphaQuality: 95, effort: 5 })
      .toFile(webpCutout);
    fs.unlinkSync(pngCutout);
    const stat = fs.statSync(webpCutout);
    console.log(`theben-cutout.webp -> ${(stat.size / 1024).toFixed(1)} KB`);
  }

  // 4. Optimize textures -> WebP with alpha preserved
  const texNames = ['tex-pebble', 'tex-leather', 'tex-grain', 'tex-light'];
  for (const name of texNames) {
    const pngPath = path.join(texDir, `${name}.png`);
    const webpPath = path.join(texDir, `${name}.webp`);
    if (fs.existsSync(pngPath)) {
      await sharp(pngPath)
        .webp({ quality: 80, alphaQuality: 90, effort: 5 })
        .toFile(webpPath);
      fs.unlinkSync(pngPath);
      const stat = fs.statSync(webpPath);
      console.log(`${name}.webp -> ${(stat.size / 1024).toFixed(1)} KB`);
    }
  }
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});
