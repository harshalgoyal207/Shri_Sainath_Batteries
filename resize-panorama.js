import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = './src/assets/paranoma';

async function resizePanoramas() {
  const files = ['20260522_115906.jpg', '20260522_120526.jpg'];
  
  for (const file of files) {
    const filePath = path.join(srcDir, file);
    const tempPath = path.join(srcDir, 'temp_' + file);
    
    if (fs.existsSync(filePath)) {
      console.log(`Resizing ${file}...`);
      try {
        await sharp(filePath, { failOn: 'none' })
          .resize({
            width: 4096,
            height: 2048,
            fit: 'fill' // Force exactly 2:1 aspect ratio to prevent stretching
          })
          .jpeg({ quality: 85 }) // Keep high quality
          .toFile(tempPath);
          
        // Replace original with resized
        fs.unlinkSync(filePath);
        fs.renameSync(tempPath, filePath);
        console.log(`Successfully resized ${file} to 4096x2048 (2:1 aspect ratio)`);
      } catch (err) {
        console.error(`Error resizing ${file}:`, err);
      }
    } else {
      console.log(`File not found: ${filePath}`);
    }
  }
}

resizePanoramas();
