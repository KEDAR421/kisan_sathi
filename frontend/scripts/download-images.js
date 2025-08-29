import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = {
  'logo.png': 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=32&h=32&fit=crop&auto=format',
  'plant-disease.jpg': 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&h=200&fit=crop&auto=format',
  'soil-analysis.jpg': 'https://images.unsplash.com/photo-1586771107445-d3ca888129ce?w=800&h=200&fit=crop&auto=format',
  'water-quality.jpg': 'https://images.unsplash.com/photo-1564419320461-6870880221ad?w=800&h=200&fit=crop&auto=format',
  'weather.jpg': 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=800&h=200&fit=crop&auto=format',
  'crops.jpg': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=200&fit=crop&auto=format'
};

const publicDir = path.join(__dirname, '../public/images');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

Object.entries(images).forEach(([filename, url]) => {
  const filePath = path.join(publicDir, filename);
  const file = fs.createWriteStream(filePath);
  
  https.get(url, (response) => {
    response.pipe(file);
    
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${filename}`);
    });
  }).on('error', (err) => {
    fs.unlink(filePath, () => {});
    console.error(`Error downloading ${filename}:`, err.message);
  });
}); 