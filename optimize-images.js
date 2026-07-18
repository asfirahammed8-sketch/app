import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const imagesDir = './src/assets/images';

async function optimize() {
  if (!fs.existsSync(imagesDir)) {
    console.error(`Directory ${imagesDir} does not exist`);
    return;
  }

  const files = fs.readdirSync(imagesDir);
  for (const file of files) {
    // Only optimize original jpg/png files, avoid re-processing or infinite loops
    if ((file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png')) && !file.includes('_optimized')) {
      const inputPath = path.join(imagesDir, file);
      const nameWithoutExt = path.parse(file).name;

      // We will output to both webp and a compressed jpg version as a fallback
      const webpPath = path.join(imagesDir, `${nameWithoutExt}.webp`);
      const jpgPath = path.join(imagesDir, `${nameWithoutExt}_optimized.jpg`);

      console.log(`\nOptimizing: ${file}`);

      const image = sharp(inputPath);
      const metadata = await image.metadata();
      console.log(`Original dimensions: ${metadata.width}x${metadata.height}`);

      // Determine max width based on role (hero vs banner vs other)
      let maxWidth = 1200;
      if (file.includes('hero') || file.includes('bg')) {
        maxWidth = 1600; // Keep hero images at slightly higher resolution for crisp screens
      }

      // Resize pipeline
      let pipeline = sharp(inputPath);
      if (metadata.width && metadata.width > maxWidth) {
        pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
        console.log(`Resizing width from ${metadata.width}px to ${maxWidth}px`);
      }

      // 1. Output WebP
      await pipeline
        .clone()
        .webp({ quality: 75, effort: 6 })
        .toFile(webpPath);

      // 2. Output Optimized JPEG (as safe fallback)
      await pipeline
        .clone()
        .jpeg({ quality: 80, progressive: true, mozjpeg: true })
        .toFile(jpgPath);

      const oldSize = fs.statSync(inputPath).size;
      const webpSize = fs.statSync(webpPath).size;
      const jpgSize = fs.statSync(jpgPath).size;

      console.log(`WebP generated: ${(webpSize / 1024).toFixed(1)}KB (${((webpSize / oldSize) * 100).toFixed(1)}% of original size)`);
      console.log(`JPEG optimized generated: ${(jpgSize / 1024).toFixed(1)}KB (${((jpgSize / oldSize) * 100).toFixed(1)}% of original size)`);
    }
  }
}

optimize().catch(err => {
  console.error('Optimization error:', err);
});
