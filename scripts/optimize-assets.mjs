import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('public');

async function optimizeFile(filePath, options = {}) {
  const { maxWidth = 1200, maxHeight = 1200, quality = 80, toWebp = true, resizeOnly = false } = options;
  if (!fs.existsSync(filePath)) return;

  const ext = path.extname(filePath).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) return;

  const originalSize = fs.statSync(filePath).size;
  const webpPath = filePath.replace(/\.(png|jpg|jpeg)$/i, '.webp');

  try {
    let pipeline = sharp(filePath);
    const meta = await pipeline.metadata();

    if (meta.width > maxWidth || meta.height > maxHeight) {
      pipeline = pipeline.resize({
        width: meta.width > maxWidth ? maxWidth : undefined,
        height: meta.height > maxHeight ? maxHeight : undefined,
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    if (toWebp) {
      await pipeline.webp({ quality, effort: 6 }).toFile(webpPath);
      const newSize = fs.statSync(webpPath).size;
      console.log(`[WebP] ${path.relative(PUBLIC_DIR, filePath)} (${(originalSize/1024).toFixed(1)} KB) -> ${path.relative(PUBLIC_DIR, webpPath)} (${(newSize/1024).toFixed(1)} KB) [${Math.round((1 - newSize/originalSize)*100)}% saved]`);
    }
  } catch (err) {
    console.error(`Error optimizing ${filePath}:`, err.message);
  }
}

async function run() {
  console.log('--- Optimizing City Images ---');
  const cityImages = ['jaipur.png', 'ahemdabad.png', 'pune.png', 'benglore.png', 'growthora-office-new.png'];
  for (const name of cityImages) {
    await optimizeFile(path.join(PUBLIC_DIR, name), { maxWidth: 800, quality: 80 });
  }

  console.log('\n--- Optimizing Hero Images ---');
  const heroDir = path.join(PUBLIC_DIR, 'myhero');
  if (fs.existsSync(heroDir)) {
    const files = fs.readdirSync(heroDir);
    for (const file of files) {
      if (/\.(png|jpg|jpeg)$/i.test(file)) {
        await optimizeFile(path.join(heroDir, file), { maxWidth: 900, quality: 80 });
      }
    }
  }

  console.log('\n--- Optimizing Logos ---');
  const logosDir = path.join(PUBLIC_DIR, 'logos');
  if (fs.existsSync(logosDir)) {
    const files = fs.readdirSync(logosDir);
    for (const file of files) {
      if (/\.(png|jpg|jpeg)$/i.test(file)) {
        await optimizeFile(path.join(logosDir, file), { maxWidth: 300, maxHeight: 150, quality: 85 });
      }
    }
  }

  console.log('\n--- Optimizing Ecosystem Assets ---');
  const ecoDir = path.join(PUBLIC_DIR, 'images', 'ecosystem', 'growthora_ecosystem_assets');
  if (fs.existsSync(ecoDir)) {
    const files = fs.readdirSync(ecoDir);
    for (const file of files) {
      if (/\.(png|jpg|jpeg)$/i.test(file)) {
        await optimizeFile(path.join(ecoDir, file), { maxWidth: 200, maxHeight: 200, quality: 80 });
      }
    }
  }

  console.log('\n--- Optimizing Recognition & Banner Images ---');
  const recognitionDir = path.join(PUBLIC_DIR, 'recognition');
  if (fs.existsSync(recognitionDir)) {
    const files = fs.readdirSync(recognitionDir);
    for (const file of files) {
      if (/\.(png|jpg|jpeg)$/i.test(file)) {
        await optimizeFile(path.join(recognitionDir, file), { maxWidth: 1000, quality: 80 });
      }
    }
  }

  console.log('\n--- Optimizing Other Key Images in public/ ---');
  const rootFiles = ['logo.png', 'logo-mark.png', 'growthora_industries_hero_funding.png'];
  for (const name of rootFiles) {
    await optimizeFile(path.join(PUBLIC_DIR, name), { maxWidth: 600, quality: 85 });
  }

  console.log('\nOptimization complete!');
}

run();
