// Smooths the last grain and saves for the site: node tools/finish.mjs in.png src/assets/images/name.jpg
import sharp from 'sharp';
const [, , from, to] = process.argv;
await sharp(from).median(3).jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(to);
