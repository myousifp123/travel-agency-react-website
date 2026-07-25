import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// 1. Define folder paths (Adjust if your images are in 'public/images' instead)
const inputDir = './src/assets/images';
const outputDir = './src/assets/images/optimized';

// Create output folder if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 2. Read all files in the input directory
fs.readdir(inputDir, (err, files) => {
  if (err) {
    console.error("Error reading directory:", err);
    return;
  }

  // 3. Filter for image formats (jpg, jpeg, png)
  const imageFiles = files.filter(file => 
    /\.(jpg|jpeg|png)$/i.test(file)
  );

  console.log(`Found ${imageFiles.length} image(s) to convert...\n`);

  // 4. Process each image
  imageFiles.forEach(file => {
    const inputPath = path.join(inputDir, file);
    const fileNameWithoutExt = path.parse(file).name;
    const outputPath = path.join(outputDir, `${fileNameWithoutExt}.webp`);

    sharp(inputPath)
      .resize(814, 570, { 
        fit: 'cover',        // Crops cleanly to fill 814x570 without stretching
        position: 'center'   // Focuses on the center of the image
      })
      .toFormat('webp', { quality: 80 }) // 80% quality gives optimal size/visual ratio
      .toFile(outputPath)
      .then(() => console.log(`✅ Converted: ${file} ➔ ${fileNameWithoutExt}.webp`))
      .catch(err => console.error(`❌ Error converting ${file}:`, err));
  });
});