/**
 * AIO Coffee Toptan — site ayarları
 * ------------------------------------------------------------------
 * Fiyat oranı, minimum sipariş, KDV bilgisi gibi işletme kararları
 * yalnızca bu dosyadan değiştirilir. Ürün listesi ve perakende fiyatlar
 * için: data/products.ts
 */

export const config = {
  /** Marka adı (başlık, mesaj, footer) */
  BRAND_NAME: "AIO Coffee",

  /**
   * Sitenin yayındaki adresi (SEO / Open Graph için).
   * Vercel'de NEXT_PUBLIC_SITE_URL env değişkeni ile verilebilir.
   */
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://aio-toptan.vercel.app",

  /**
   * WhatsApp sipariş hattı. Uluslararası format, başında + olmadan.
   * .env.local veya Vercel'de NEXT_PUBLIC_WHATSAPP_NUMBER ile ezilebilir.
   */
  WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905394611684",

  /**
   * Varsayılan toptan oran: yuvarla5(perakende × oran)
   * Kategori bazlı oranlar aşağıda ayrıca ayarlanabilir; ürün bazlı
   * data/products.ts içindeki `wholesaleOverride` her zaman en önceliklidir.
   */
  WHOLESALE_RATIO: 0.36,

  /**
   * İstanbul HoReCa / kafe tedarik piyasasına göre dengeli kategori oranları:
   * - cookie (%36): klasik 70–75 TL, kuruyemişli/özel 95–110 TL
   * - tatli (%42): Fit Top 40 TL, Brownie 90 TL, Mozaik Pasta 105 TL
   * - sandvic (%55): Peynirli Simit 85 TL, gurme sandviçler 140 TL, dana füme/bacon 165 TL
   */
  CATEGORY_WHOLESALE_RATIO: {
    cookie: 0.36,
    tatli: 0.42,
    sandvic: 0.55,
  } as Partial<Record<"cookie" | "tatli" | "sandvic" | "kahve", number>>,

  /** Cookie / tatlı / sandviç kaç adetlik paketle satılıyor */
  PACK_SIZE: 5,

  /** Kahve satış adımı (kg). Varsayılan 1 kg paket. */
  COFFEE_STEP_KG: 1,

  /** Minimum sipariş tutarı (TL). Altındaysa WhatsApp butonu pasif olur. */
  MIN_ORDER_TL: 2000,

  /**
   * Fiyatlara KDV dahil mi?
   * false → "Fiyatlara KDV dahil değildir."   true → "Fiyatlara KDV dahildir."
   */
  PRICES_INCLUDE_VAT: false,

  /**
   * wa.me bağlantısında kodlanmış mesajın en fazla uzunluğu (karakter).
   * Aşılırsa mesaj kısaltılır, tam mesaj panoya kopyalanır ve kullanıcı uyarılır.
   */
  MAX_ENCODED_MESSAGE_LENGTH: 3500,
} as const;

export type SiteConfig = typeof config;
