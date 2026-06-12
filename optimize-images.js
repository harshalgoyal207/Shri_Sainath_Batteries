import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = './src/assets/photos';
const destDir = './src/assets/photos_optimized';

if (!fs.existsSync(srcDir)) {
  console.error(`Source directory not found: ${srcDir}`);
  process.exit(1);
}

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
  console.log(`Created destination directory: ${destDir}`);
}

const files = fs.readdirSync(srcDir);
console.log(`Found ${files.length} files in ${srcDir}. Starting compression to ${destDir}...\n`);

let totalSaved = 0;
let totalOriginal = 0;
let totalNew = 0;

for (const file of files) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(destDir, file);
  const ext = path.extname(file).toLowerCase();
  
  if (['.webp', '.png', '.jpg', '.jpeg'].includes(ext)) {
    const stats = fs.statSync(srcPath);
    const originalSize = stats.size;
    totalOriginal += originalSize;
    
    try {
      let pipeline = sharp(srcPath);
      
      // Get dimensions to verify if resizing is needed
      const metadata = await pipeline.metadata();
      
      // Limit maximum width to 1200px (retina screen crispness, fraction of original file sizes)
      if (metadata.width && metadata.width > 1200) {
        pipeline = pipeline.resize({ width: 1200, withoutEnlargement: true });
      }
      
      // Apply clean compression presets based on file types
      if (ext === '.webp') {
        pipeline = pipeline.webp({ quality: 70 }); // 70% quality drops size by 90% with 0% visible loss
      } else if (ext === '.png') {
        pipeline = pipeline.png({ quality: 75, compressionLevel: 9 });
      } else if (['.jpg', '.jpeg'].includes(ext)) {
        pipeline = pipeline.jpeg({ quality: 75, mozjpeg: true });
      }
      
      await pipeline.toFile(destPath);
      
      const newStats = fs.statSync(destPath);
      const newSize = newStats.size;
      totalNew += newSize;
      
      const saved = originalSize - newSize;
      totalSaved += saved;
      
      const percent = ((saved / originalSize) * 100).toFixed(1);
      console.log(`✅ Optimized "${file}": ${(originalSize / 1024).toFixed(1)}KB ➔ ${(newSize / 1024).toFixed(1)}KB (-${percent}%)`);
    } catch (err) {
      console.error(`❌ Error processing "${file}":`, err.message);
    }
  } else {
    // If it's a non-image file, copy it as-is
    try {
      fs.copyFileSync(srcPath, destPath);
      console.log(`➡️ Copied raw "${file}"`);
    } catch (err) {
      console.error(`❌ Error copying "${file}":`, err.message);
    }
  }
}

console.log(`\n🎉 Image Optimization Finished!`);
console.log(`Original folder weight: ${(totalOriginal / (1024 * 1024)).toFixed(2)} MB`);
console.log(`Optimized folder weight: ${(totalNew / (1024 * 1024)).toFixed(2)} MB`);
console.log(`Total storage weight saved: ${(totalSaved / (1024 * 1024)).toFixed(2)} MB`);
