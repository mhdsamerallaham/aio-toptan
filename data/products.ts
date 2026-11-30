/**
 * ÜRÜN LİSTESİ
 * ------------------------------------------------------------------
 * - Fiyatlar ayrı olarak `data/prices.ts` dosyasından okunur.
 * - image: /public/products/<slug>.webp varsa yolunu yazın; yoksa
 *   marka renkli placeholder gösterilir.
 * - note: iç not (stok/KDV vb.), sitede gösterilmez.
 *
 * Yeni ürün eklemek için buraya ürün satırını, `data/prices.ts`
 * dosyasına da aynı `slug` ile toptan birim fiyatını ekleyin.
 */

export type Category = "cookie" | "tatli" | "sandvic" | "kahve";
export type Unit = "adet" | "kg" | "lt" | "kalıp";

export interface ProductInput {
  sku: string;
  slug: string;
  name: string;
  category: Category;
  /** Özel birim (varsayılan: kahvede "kg", diğerlerinde "adet") */
  unit?: Unit;
  /** Özel paket adedi/miktarı (varsayılan: kahvede COFFEE_STEP_KG, diğerlerinde PACK_SIZE) */
  step?: number;
  /** Özel paket etiketi (ör. "8 dilimli kalıp", "5 lt paket") */
  packLabel?: string;
  description?: string;
  image?: string;
  note?: string;
}

const img = (slug: string) => `/products/${slug}.webp`;

export const products: ProductInput[] = [
  // ---------------- COOKIE ----------------
  { sku: "10017", slug: "red-velvet-cookie", name: "Red Velvet Cookie", category: "cookie", image: img("red-velvet-cookie") },
  { sku: "10018", slug: "limonlu-cookie", name: "Limonlu Cookie", category: "cookie", image: img("limonlu-cookie") },
  { sku: "10020", slug: "tiramisu-cookie", name: "Tiramisu Cookie", category: "cookie", image: img("tiramisu-cookie") },
  { sku: "10021", slug: "matcha-cookie", name: "Matcha Cookie", category: "cookie", image: img("matcha-cookie") },
  { sku: "20022", slug: "sutlu-cikolatali-cookie", name: "Sütlü Çikolatalı Cookie", category: "cookie", image: img("sutlu-cikolatali-cookie") },
  { sku: "20033", slug: "lotus-cookie", name: "Lotus Cookie", category: "cookie", image: img("lotus-cookie") },
  { sku: "20044", slug: "blueberry-cookie", name: "Blueberry Cookie", category: "cookie", image: img("blueberry-cookie") },
  { sku: "20055", slug: "cilekli-cookie", name: "Çilekli Cookie", category: "cookie", image: img("cilekli-cookie") },
  { sku: "20066", slug: "kakaolu-cookie", name: "Kakaolu Cookie", category: "cookie", image: img("kakaolu-cookie") },
  { sku: "20077", slug: "oreo-cookie", name: "Oreo Cookie", category: "cookie", image: img("oreo-cookie") },
  { sku: "15698", slug: "yer-fistikli-cookie", name: "Yer Fıstıklı Cookie", category: "cookie", image: img("yer-fistikli-cookie") },
  { sku: "54699", slug: "bademli-cookie", name: "Bademli Cookie", category: "cookie", image: img("bademli-cookie") },
  { sku: "56498", slug: "tarcinli-havuclu-cookie", name: "Tarçınlı Havuçlu Cookie", category: "cookie", image: img("tarcinli-havuclu-cookie") },
  { sku: "216986", slug: "bueno-cookie", name: "Bueno Cookie", category: "cookie", image: img("bueno-cookie") },
  { sku: "1594985", slug: "lotus-cikolatali-cookie", name: "Lotus Çikolatalı Cookie", category: "cookie", image: img("lotus-cikolatali-cookie") },
  { sku: "2169591", slug: "mini-cookie", name: "Mini Cookie", category: "cookie", image: img("mini-cookie") },
  { sku: "6498", slug: "kara-orman-cookie", name: "Kara Orman Cookie", category: "cookie", image: img("kara-orman-cookie") },
  { sku: "6529", slug: "portakalli-bitter-cookie", name: "Portakallı Bitter Cookie", category: "cookie" },

  // ---------------- SANDVİÇ ----------------
  { sku: "10050", slug: "ciabatta-napoletana", name: "Ciabatta Napoletana", category: "sandvic", image: img("ciabatta-napoletana") },
  { sku: "10051", slug: "hindi-fume-kruvasan", name: "Hindi Füme Kruvasan", category: "sandvic", image: img("hindi-fume-kruvasan") },
  { sku: "10052", slug: "mozarella-sandvic", name: "Mozarella Sandviç", category: "sandvic", image: img("mozarella-sandvic") },
  { sku: "10053", slug: "izmir-kumru", name: "İzmir Kumru", category: "sandvic", image: img("izmir-kumru") },
  { sku: "10054", slug: "dana-bacon-kruvasan", name: "Dana Bacon Kruvasan", category: "sandvic", image: img("dana-bacon-kruvasan") },
  { sku: "10055", slug: "peynirli-simit", name: "Peynirli Simit", category: "sandvic", image: img("peynirli-simit") },
  { sku: "10056", slug: "brioche-sandvic", name: "Brioche Sandviç", category: "sandvic", image: img("brioche-sandvic") },
  { sku: "20057", slug: "dana-fume-bagel-sandvici", name: "Dana Füme Bagel Sandviçi", category: "sandvic", image: img("dana-fume-bagel-sandvici") },

  // ---------------- TATLI ----------------
  { sku: "brownie", slug: "brownie", name: "Brownie", category: "tatli", image: img("brownie") },
  { sku: "beyaz-cikolatali-brownie", slug: "beyaz-cikolatali-brownie", name: "Beyaz Çikolatalı Brownie", category: "tatli", image: img("beyaz-cikolatali-brownie") },
  { sku: "fistikli-fit-top", slug: "fistikli-fit-top", name: "Fıstıklı Fit Top", category: "tatli", image: img("fistikli-fit-top") },
  { sku: "mozaik-pasta", slug: "mozaik-pasta", name: "Mozaik Pasta", category: "tatli", image: img("mozaik-pasta") },
  { sku: "pismis-kruvasan", slug: "pismis-kruvasan", name: "Pişmiş Kruvasan", category: "tatli", image: img("pismis-kruvasan") },
  { sku: "pismis-cikolatali-kruvasan", slug: "pismis-cikolatali-kruvasan", name: "Pişmiş Çikolatalı Kruvasan", category: "tatli", image: img("pismis-cikolatali-kruvasan") },
  { sku: "cikolatali-cilekli-kruvasan", slug: "cikolatali-cilekli-kruvasan", name: "Çikolatalı Çilekli Kruvasan", category: "tatli", image: img("cikolatali-cilekli-kruvasan") },
  { sku: "cikolatali-muzlu-kruvasan", slug: "cikolatali-muzlu-kruvasan", name: "Çikolatalı Muzlu Kruvasan", category: "tatli", image: img("cikolatali-muzlu-kruvasan") },
  { sku: "islak-kek-dilimi", slug: "islak-kek-dilimi", name: "Islak Kek Dilimi", category: "tatli", step: 8, image: img("islak-kek-dilimi") },
  { sku: "cikolatali-cheesecake", slug: "cikolatali-cheesecake", name: "Çikolatalı Cheesecake (8 Dilim)", category: "tatli", unit: "kalıp", step: 1, packLabel: "8 dilimli kalıp", image: img("cikolatali-cheesecake") },
  { sku: "limonlu-cheesecake", slug: "limonlu-cheesecake", name: "Limonlu Cheesecake (8 Dilim)", category: "tatli", unit: "kalıp", step: 1, packLabel: "8 dilimli kalıp", image: img("limonlu-cheesecake") },
  { sku: "lotuslu-cheesecake", slug: "lotuslu-cheesecake", name: "Lotuslu Cheesecake (8 Dilim)", category: "tatli", unit: "kalıp", step: 1, packLabel: "8 dilimli kalıp", image: img("lotuslu-cheesecake") },
  { sku: "tiramisu-cup", slug: "tiramisu-cup", name: "Tiramisu Cup", category: "tatli", image: img("tiramisu-cup") },

  // ---------------- KAHVE & İÇECEK ----------------
  {
    sku: "aio-kahve-1kg",
    slug: "aio-kahve",
    name: "AIO Kahve",
    category: "kahve",
    description: "",
    image: img("aio-kahve"),
  },
  {
    sku: "ev-yapimi-limonata-1lt",
    slug: "ev-yapimi-limonata",
    name: "Ev Yapımı Limonata (1 lt)",
    category: "kahve",
    unit: "lt",
    step: 5,
    packLabel: "5 lt paket",
    image: img("ev-yapimi-limonata"),
  },
];
