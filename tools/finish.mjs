// node tools/finish.mjs in.png src/assets/images/name.jpg
import sharp from 'sharp';
const [, , from, to] = process.argv;
await sharp(from).jpeg({ quality: 93, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(to);
