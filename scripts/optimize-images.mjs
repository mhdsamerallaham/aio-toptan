/**
 * Görsel hazırlama betiği
 * ------------------------------------------------------------------
 * assets-source/ içindeki orijinal görselleri WebP'ye çevirip (maks 1000px)
 * public/products/<slug>.webp olarak kaydeder; logo, favicon, hero ve
 * Open Graph görsellerini üretir.
 *
 * Çalıştırma:  npm run images
 *
 * Yeni ürün görseli eklemek için PRODUCT_IMAGES listesine
 * { slug, src } satırı ekleyin (src: assets-source/ altındaki yol veya
 * dosya adında geçen benzersiz bir parça).
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "assets-source");
const OUT_PRODUCTS = path.join(ROOT, "public", "products");
const OUT_BRAND = path.join(ROOT, "public", "brand");
const APP = path.join(ROOT, "app");

const BORDO = { r: 0x5e, g: 0x12, b: 0x29 };
const CREAM = { r: 0xef, g: 0xe6, b: 0xda };

/** slug → kaynak dosya. "~" ile başlayanlar dosya adında aranır. */
const PRODUCT_IMAGES = [
  // Cookie — dosya adıyla birebir
  { slug: "red-velvet-cookie", src: "menü resimleri/Cookies/Red Velvet Cookie.jpeg" },
  { slug: "limonlu-cookie", src: "menü resimleri/Cookies/Limonlu Cookie.jpeg" },
  { slug: "tiramisu-cookie", src: "menü resimleri/Cookies/Tiramisu Cookie.jpeg" },
  { slug: "matcha-cookie", src: "menü resimleri/Cookies/Matcha Cookie.jpeg" },
  { slug: "sutlu-cikolatali-cookie", src: "menü resimleri/Cookies/Sütlü Çikolatalı Cookie.jpeg" },
  { slug: "lotus-cookie", src: "menü resimleri/Cookies/Lotus Cookie.jpeg" },
  { slug: "blueberry-cookie", src: "menü resimleri/Cookies/Blueberry Cookie.jpeg" },
  { slug: "cilekli-cookie", src: "menü resimleri/Cookies/Çilekli Cookie.jpeg" },
  { slug: "oreo-cookie", src: "menü resimleri/Cookies/Oreo Cookie.jpeg" },
  // Cookie — görsel içeriğine göre (TAHMİNİ, kontrol edin)
  { slug: "kakaolu-cookie", src: "menü resimleri/Cookies/Çikolatalı Cookie.png" },
  { slug: "kara-orman-cookie", src: "menü resimleri/Cookies/Vişne Marmelat Cookie.jpeg" },
  { slug: "bueno-cookie", src: "~3e8c5edb" },
  { slug: "bademli-cookie", src: "~9d8e4b29" },
  { slug: "yer-fistikli-cookie", src: "~20261012120815" },
  { slug: "tarcinli-havuclu-cookie", src: "~02d439bb" },
  { slug: "mini-cookie", src: "~1d51900b" },
  { slug: "lotus-cikolatali-cookie", src: "~8949eed9" },
  // Sandviç
  { slug: "ciabatta-napoletana", src: "menü resimleri/Sandviçler/Ciabatta Napoletana.png" },
  { slug: "hindi-fume-kruvasan", src: "menü resimleri/Sandviçler/Hindi Füme Kruvasan Sandviçi.png" },
  { slug: "mozarella-sandvic", src: "menü resimleri/Sandviçler/Mozzarella Sandviç.jpg" },
  { slug: "izmir-kumru", src: "menü resimleri/Sandviçler/İzmir Kumru.jpg" },
  { slug: "dana-bacon-kruvasan", src: "menü resimleri/Sandviçler/Dana Bacon Kurvasan Sandviç.png" },
  { slug: "peynirli-simit", src: "menü resimleri/Sandviçler/Simit Peynir & Domates.png" },
  { slug: "brioche-sandvic", src: "menü resimleri/Sandviçler/Brioche Sandviç.jpeg" },
  { slug: "dana-fume-bagel-sandvici", src: "menü resimleri/Sandviçler/Dana Füme Bagel Sandviçi.png" },
  // Tatlı
  { slug: "brownie", src: "menü resimleri/Tatlılar/Brownie.png" },
  { slug: "beyaz-cikolatali-brownie", src: "generated/beyaz-cikolatali-brownie.jpg" },
  { slug: "fistikli-fit-top", src: "menü resimleri/Tatlılar/Fıstıklı Fit Top.jpeg" },
  { slug: "mozaik-pasta", src: "menü resimleri/Tatlılar/Mozaik Pasta.jpeg" },
  { slug: "pismis-kruvasan", src: "generated/pismis-kruvasan.jpg" },
  { slug: "pismis-cikolatali-kruvasan", src: "generated/pismis-cikolatali-kruvasan.jpg" },
  { slug: "cikolatali-cilekli-kruvasan", src: "generated/cikolatali-cilekli-kruvasan.jpg" },
  { slug: "cikolatali-muzlu-kruvasan", src: "generated/cikolatali-muzlu-kruvasan.jpg" },
  { slug: "islak-kek-dilimi", src: "generated/islak-kek-dilimi.jpg" },
  { slug: "cikolatali-cheesecake", src: "generated/cikolatali-cheesecake.jpg" },
  { slug: "limonlu-cheesecake", src: "generated/limonlu-cheesecake.jpg" },
  { slug: "lotuslu-cheesecake", src: "generated/lotuslu-cheesecake.jpg" },
  { slug: "tiramisu-cup", src: "generated/tiramisu-cup.jpg" },
  // Kahve & İçecek
  { slug: "aio-kahve", src: "menü resimleri/Brew Rituals/Filtre Kahve.png" },
  { slug: "ev-yapimi-limonata", src: "generated/ev-yapimi-limonata.jpg" },
];

const LOGO_SRC = "menü resimleri/logo.png";
const HERO_SRC = "_marka/hero-wholesale.jpg"; // toptan vitrin (cookie, sandviç, brownie, 1 kg kahve, kutular)
const ABOUT_SRC = "menü resimleri/Brew Rituals/Filtre Kahve.png"; // bordo duvar + fincan + bardak

function resolveSrc(src) {
  if (!src.startsWith("~")) return path.join(SRC, src);
  const needle = src.slice(1);
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
    );
  const hit = walk(SRC).find((f) => path.basename(f).includes(needle));
  if (!hit) throw new Error(`Kaynak bulunamadı: ${src}`);
  return hit;
}

fs.mkdirSync(OUT_PRODUCTS, { recursive: true });
fs.mkdirSync(OUT_BRAND, { recursive: true });

// ---------- Ürün görselleri ----------
for (const { slug, src } of PRODUCT_IMAGES) {
  const file = resolveSrc(src);
  await sharp(file)
    .rotate()
    .resize({ width: 1000, height: 1000, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(path.join(OUT_PRODUCTS, `${slug}.webp`));
  console.log("✓", slug);
}

// ---------- Logo: şeffaf bordo + krem varyant ----------
async function tintedLogo(color) {
  const trimmed = await sharp(path.join(SRC, LOGO_SRC)).flatten({ background: "#fff" }).trim({ threshold: 30 }).toBuffer();
  const { data, info } = await sharp(trimmed).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const a = Math.max(0, Math.min(255, ((245 - l) / (245 - 45)) * 255));
    out[j] = color.r;
    out[j + 1] = color.g;
    out[j + 2] = color.b;
    out[j + 3] = a;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
}
const logoDark = await (await tintedLogo(BORDO)).resize({ height: 240 }).toBuffer();
const logoLight = await (await tintedLogo(CREAM)).resize({ height: 240 }).toBuffer();
fs.writeFileSync(path.join(ROOT, "public", "logo.png"), logoDark);
fs.writeFileSync(path.join(ROOT, "public", "logo-light.png"), logoLight);
const logoMeta = await sharp(logoDark).metadata();
console.log("✓ logo", logoMeta.width, "x", logoMeta.height);

// "AIO" kısmı (üst %68) — favicon için
const aioOnly = await sharp(await (await tintedLogo(CREAM)).toBuffer())
  .metadata()
  .then(async (m) =>
    sharp(await (await tintedLogo(CREAM)).toBuffer())
      .extract({ left: 0, top: 0, width: m.width, height: Math.round(m.height * 0.68) })
      .trim()
      .toBuffer()
  );

async function icon(size, file, radius) {
  const inner = await sharp(aioOnly).resize({ width: Math.round(size * 0.72) }).toBuffer();
  const bg = Buffer.from(
    `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#5E1229"/></svg>`
  );
  await sharp(bg).composite([{ input: inner, gravity: "center" }]).png().toFile(file);
}
await icon(512, path.join(APP, "icon.png"), 96);
await icon(180, path.join(APP, "apple-icon.png"), 0);
console.log("✓ favicon");

// ---------- Hero ve Hakkımızda ----------
await sharp(path.join(SRC, HERO_SRC))
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(path.join(OUT_BRAND, "hero-toptan.webp"));
await sharp(path.join(SRC, ABOUT_SRC))
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 78 })
  .toFile(path.join(OUT_BRAND, "about.webp"));
console.log("✓ hero / about");

// ---------- Open Graph (1200x630 JPEG, WhatsApp < 300KB limiti için) ----------
const ogPhoto = await sharp(path.join(SRC, HERO_SRC))
  .resize(620, 630, { fit: "cover", position: "center" })
  .toBuffer();
const ogLogo = await sharp(logoLight).resize({ width: 360 }).toBuffer();
const ogText = Buffer.from(
  `<svg width="580" height="160"><text x="64" y="60" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#EFE6DA">Toptan Sipariş</text><text x="64" y="110" font-family="Arial, sans-serif" font-size="25" fill="#EFE6DA" opacity="0.88">Kafe · Otel · Ofis · Mağaza</text></svg>`
);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: BORDO } })
  .composite([
    { input: ogLogo, left: 64, top: 150 },
    { input: ogText, left: 0, top: 400 },
    { input: ogPhoto, left: 580, top: 0 },
  ])
  .jpeg({ quality: 80, progressive: true, mozjpeg: true })
  .toFile(path.join(ROOT, "public", "og-image.jpg"));
console.log("✓ og-image.jpg");

console.log("✓ tamamlandı");
