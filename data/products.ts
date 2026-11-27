/**
 * ÜRÜN VE FİYAT LİSTESİ — tek kaynak
 * ------------------------------------------------------------------
 * - retailPrice: perakende fiyat (TL). Sitede GÖSTERİLMEZ, sadece toptan
 *   fiyatın hesaplanmasında kullanılır.
 * - wholesaleOverride: (opsiyonel) toptan fiyatı elle sabitlemek için.
 *   Verilirse config.ts'deki WHOLESALE_RATIO hesabı bu ürün için yok sayılır.
 *   Cookie/tatlı/sandviçte ADET başı, kahvede KG başı fiyattır.
 * - image: /public/products/<slug>.webp varsa yolunu yazın; yoksa
 *   marka renkli placeholder gösterilir.
 * - note: iç not (stok/KDV vb.), sitede gösterilmez.
 *
 * Yeni ürün eklemek için diziye yeni bir satır eklemeniz yeterli.
 */

export type Category = "cookie" | "tatli" | "sandvic" | "kahve";

export interface ProductInput {
  sku: string;
  slug: string;
  name: string;
  category: Category;
  retailPrice: number;
  wholesaleOverride?: number;
  description?: string;
  image?: string;
  note?: string;
}

const img = (slug: string) => `/products/${slug}.webp`;

export const products: ProductInput[] = [
  // ---------------- COOKIE ----------------
  { sku: "10017", slug: "red-velvet-cookie", name: "Red Velvet Cookie", category: "cookie", retailPrice: 295, image: img("red-velvet-cookie") },
  { sku: "10018", slug: "limonlu-cookie", name: "Limonlu Cookie", category: "cookie", retailPrice: 295, image: img("limonlu-cookie") },
  { sku: "10020", slug: "tiramisu-cookie", name: "Tiramisu Cookie", category: "cookie", retailPrice: 295, image: img("tiramisu-cookie") },
  { sku: "10021", slug: "matcha-cookie", name: "Matcha Cookie", category: "cookie", retailPrice: 300, image: img("matcha-cookie") },
  { sku: "20022", slug: "sutlu-cikolatali-cookie", name: "Sütlü Çikolatalı Cookie", category: "cookie", retailPrice: 200, image: img("sutlu-cikolatali-cookie") },
  { sku: "20033", slug: "lotus-cookie", name: "Lotus Cookie", category: "cookie", retailPrice: 295, image: img("lotus-cookie") },
  { sku: "20044", slug: "blueberry-cookie", name: "Blueberry Cookie", category: "cookie", retailPrice: 295, image: img("blueberry-cookie") },
  { sku: "20055", slug: "cilekli-cookie", name: "Çilekli Cookie", category: "cookie", retailPrice: 295, image: img("cilekli-cookie") },
  { sku: "20066", slug: "kakaolu-cookie", name: "Kakaolu Cookie", category: "cookie", retailPrice: 210, image: img("kakaolu-cookie") },
  { sku: "20077", slug: "oreo-cookie", name: "Oreo Cookie", category: "cookie", retailPrice: 295, image: img("oreo-cookie") },
  { sku: "15698", slug: "yer-fistikli-cookie", name: "Yer Fıstıklı Cookie", category: "cookie", retailPrice: 270, image: img("yer-fistikli-cookie") },
  { sku: "54699", slug: "bademli-cookie", name: "Bademli Cookie", category: "cookie", retailPrice: 270, image: img("bademli-cookie") },
  { sku: "56498", slug: "tarcinli-havuclu-cookie", name: "Tarçınlı Havuçlu Cookie", category: "cookie", retailPrice: 295, image: img("tarcinli-havuclu-cookie") },
  { sku: "216986", slug: "bueno-cookie", name: "Bueno Cookie", category: "cookie", retailPrice: 295, image: img("bueno-cookie") },
  { sku: "1594985", slug: "lotus-cikolatali-cookie", name: "Lotus Çikolatalı Cookie", category: "cookie", retailPrice: 295, image: img("lotus-cikolatali-cookie") },
  { sku: "2169591", slug: "mini-cookie", name: "Mini Cookie", category: "cookie", retailPrice: 195, image: img("mini-cookie") },
  { sku: "6498", slug: "kara-orman-cookie", name: "Kara Orman Cookie", category: "cookie", retailPrice: 275, image: img("kara-orman-cookie") },
  { sku: "6529", slug: "portakalli-bitter-cookie", name: "Portakallı Bitter Cookie", category: "cookie", retailPrice: 275 },

  // ---------------- SANDVİÇ ----------------
  { sku: "10050", slug: "ciabatta-napoletana", name: "Ciabatta Napoletana", category: "sandvic", retailPrice: 250, image: img("ciabatta-napoletana") },
  { sku: "10051", slug: "hindi-fume-kruvasan", name: "Hindi Füme Kruvasan", category: "sandvic", retailPrice: 250, image: img("hindi-fume-kruvasan") },
  { sku: "10052", slug: "mozarella-sandvic", name: "Mozarella Sandviç", category: "sandvic", retailPrice: 250, image: img("mozarella-sandvic") },
  { sku: "10053", slug: "izmir-kumru", name: "İzmir Kumru", category: "sandvic", retailPrice: 250, image: img("izmir-kumru") },
  { sku: "10054", slug: "dana-bacon-kruvasan", name: "Dana Bacon Kruvasan", category: "sandvic", retailPrice: 300, image: img("dana-bacon-kruvasan") },
  { sku: "10055", slug: "peynirli-simit", name: "Peynirli Simit", category: "sandvic", retailPrice: 150, image: img("peynirli-simit") },
  { sku: "10056", slug: "brioche-sandvic", name: "Brioche Sandviç", category: "sandvic", retailPrice: 250, image: img("brioche-sandvic") },
  { sku: "20057", slug: "dana-fume-bagel-sandvici", name: "Dana Füme Bagel Sandviçi", category: "sandvic", retailPrice: 300, image: img("dana-fume-bagel-sandvici") },

  // ---------------- TATLI (SKU yok → slug kullanıldı) ----------------
  { sku: "brownie", slug: "brownie", name: "Brownie", category: "tatli", retailPrice: 220, image: img("brownie") },
  { sku: "fistikli-fit-top", slug: "fistikli-fit-top", name: "Fıstıklı Fit Top", category: "tatli", retailPrice: 100, image: img("fistikli-fit-top") },
  { sku: "mozaik-pasta", slug: "mozaik-pasta", name: "Mozaik Pasta", category: "tatli", retailPrice: 250, image: img("mozaik-pasta") },

  // ---------------- KAHVE (kg bazında satılır) ----------------
  {
    sku: "aio-kahve-1kg",
    slug: "aio-kahve",
    name: "AIO Kahve",
    category: "kahve",
    retailPrice: 1500,
    // Alış 600 TL / perakende 1.500 TL — toptan 1 kg = 1.050 TL (marj korunur)
    wholesaleOverride: 1050,
    description: "",
    image: img("aio-kahve"),
  },
];
