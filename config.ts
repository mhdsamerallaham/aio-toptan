/**
 * AIO Coffee Toptan — site ayarları
 * ------------------------------------------------------------------
 * Minimum sipariş, paket adedi, KDV bilgisi gibi işletme ayarları
 * bu dosyadan değiştirilir.
 * Ürün listesi: data/products.ts
 * Toptan fiyat listesi: data/prices.ts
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
