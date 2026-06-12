import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function rotateImage() {
  const filePath = './src/assets/paranoma/20260522_120526.jpg';
  const tempPath = './src/assets/paranoma/temp_rotate.jpg';
  
  if (fs.existsSync(filePath)) {
    try {
      await sharp(filePath)
        .rotate(180) // Rotate upside down
        .toFile(tempPath);
        
      fs.unlinkSync(filePath);
      fs.renameSync(tempPath, filePath);
      console.log('Successfully rotated 180 degrees.');
    } catch (err) {
      console.error(err);
    }
  }
}
rotateImage();
