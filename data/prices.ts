/**
 * TOPTAN FİYAT LİSTESİ (TL) — tek kaynak
 * ------------------------------------------------------------------
 * Her ürünün toptan birim fiyatını doğrudan buraya yazın:
 * - Cookie / Sandviç / Tatlı: ADET fiyatı (TL)
 * - Kahve: KG fiyatı (TL)
 *
 * Oran hesabı ve 5'e yuvarlama yoktur; yazdığınız fiyat aynen kullanılır.
 * 5'li paket fiyatı tam olarak `fiyat × 5` şeklinde hesaplanır.
 * (Örn: 106 yazarsanız 5'li paket = 530 TL, 137.5 yazarsanız = 687,5 TL)
 */

export const prices: Record<string, number> = {
  // ---------------- COOKIE (adet TL) ----------------
  "red-velvet-cookie": 120,
  "limonlu-cookie": 120,
  "tiramisu-cookie": 120,
  "matcha-cookie": 120,
  "sutlu-cikolatali-cookie": 85,
  "lotus-cookie": 120,
  "blueberry-cookie": 120,
  "cilekli-cookie": 120,
  "kakaolu-cookie": 85,
  "oreo-cookie": 120,
  "yer-fistikli-cookie": 120,
  "bademli-cookie": 120,
  "tarcinli-havuclu-cookie": 120,
  "bueno-cookie": 120,
  "lotus-cikolatali-cookie": 120,
  "mini-cookie": 100,
  "kara-orman-cookie": 120,
  "portakalli-bitter-cookie": 120,

  // ---------------- SANDVİÇ (adet TL) ----------------
  "ciabatta-napoletana": 140,
  "hindi-fume-kruvasan": 140,
  "mozarella-sandvic": 125,
  "izmir-kumru": 90,
  "dana-bacon-kruvasan": 165,
  "peynirli-simit": 85,
  "brioche-sandvic": 120,
  "dana-fume-bagel-sandvici": 165,

  // ---------------- TATLI (adet / kalıp TL) ----------------
  "brownie": 110,
  "beyaz-cikolatali-brownie": 120,
  "fistikli-fit-top": 50,
  "mozaik-pasta": 150,
  "pismis-kruvasan": 80,
  "pismis-cikolatali-kruvasan": 95,
  "cikolatali-cilekli-kruvasan": 140,
  "cikolatali-muzlu-kruvasan": 140,
  "islak-kek-dilimi": 60,
  "cikolatali-cheesecake": 1050,
  "limonlu-cheesecake": 1050,
  "lotuslu-cheesecake": 1150,
  "tiramisu-cup": 90,

  // ---------------- KAHVE & İÇECEK (kg / lt TL) ----------------
  "aio-kahve": 1050,
  "ev-yapimi-limonata": 100,
};
