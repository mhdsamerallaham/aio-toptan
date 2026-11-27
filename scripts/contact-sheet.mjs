// Geliştirme yardımcı aracı: bir klasördeki görsellerden numaralı kontak sayfası üretir.
// Kullanım: node scripts/contact-sheet.mjs <klasör> <çıktı.jpg>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [dir, out] = process.argv.slice(2);
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort();
const T = 260;
const cols = 4;
const rows = Math.ceil(files.length / cols);
const tiles = await Promise.all(
  files.map(async (f, i) => {
    const img = await sharp(path.join(dir, f))
      .resize(T, T, { fit: "cover" })
      .toBuffer();
    const label = Buffer.from(
      `<svg width="${T}" height="28"><rect width="100%" height="100%" fill="black" opacity="0.7"/><text x="6" y="20" font-size="18" fill="white" font-family="Arial">${i + 1}</text></svg>`
    );
    const tile = await sharp(img).composite([{ input: label, top: 0, left: 0 }]).toBuffer();
    return { input: tile, top: Math.floor(i / cols) * T, left: (i % cols) * T };
  })
);
await sharp({
  create: { width: cols * T, height: rows * T, channels: 3, background: "#fff" },
})
  .composite(tiles)
  .jpeg({ quality: 70 })
  .toFile(out);
files.forEach((f, i) => console.log(`${i + 1}: ${f}`));
