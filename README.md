# AIO Coffee — Toptan Sipariş Web Sitesi

Kafe, otel, ofis ve mağazalar için **AIO (All in One) Coffee** toptan sipariş sitesi.
Ödeme yok, üyelik yok, veritabanı yok: müşteriler ürünleri 5'li paketler (kahvede kg) hâlinde sepete ekler ve hazır mesajı tek dokunuşla markanın WhatsApp hattına gönderir.

## Teknoloji

- **Next.js (App Router)** + **TypeScript** + **Tailwind CSS v4**
- Statik ürün kataloğu (`data/products.ts`)
- Sepet ve müşteri bilgisi: React Context + `localStorage` (sayfa yenilenince kaybolmaz)
- Optimize edilmiş WebP görseller (`public/products/`), AIO logosu (`public/logo.png`), favicon ve Open Graph

---

## Kurulum (Yerel Çalıştırma)

```bash
npm install
cp .env.example .env.local
```

`.env.local` içine gerçek WhatsApp numarasını yazın (uluslararası format, başında `+` olmadan):

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=905321234567
NEXT_PUBLIC_SITE_URL=https://alanadiniz.com
```

Geliştirme sunucusu:

```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

---

## Fiyatları Nasıl Değiştiririm?

Tüm fiyatlandırma mantığı **iki dosyadan** yönetilir; sitede yalnızca toptan fiyat görünür (perakende fiyat gizlidir).

### 1. Genel Toptan Oranı ve İşletme Ayarları — `config.ts`

```ts
WHOLESALE_RATIO: 0.36,     // varsayılan oran: 5'in katına yuvarla(perakende × oran)
CATEGORY_WHOLESALE_RATIO: {
  cookie: 0.36,            // 70–110 TL/adet
  tatli: 0.42,             // 40–105 TL/adet
  sandvic: 0.55,           // 85–165 TL/adet
},
PACK_SIZE: 5,              // cookie / tatlı / sandviç paket adedi
COFFEE_STEP_KG: 1,         // kahve paket adımı (kg)
MIN_ORDER_TL: 2000,        // minimum sipariş tutarı (TL)
PRICES_INCLUDE_VAT: false, // false → "Fiyatlara KDV dahil değildir."
```

- Oranları değiştirdiğinizde `wholesaleOverride` tanımlı olmayan tüm ürünlerin toptan fiyatı otomatik güncellenir.
- `PRICES_INCLUDE_VAT` değerini `true` yaparsanız sitedeki tüm KDV bildirimleri **"Fiyatlara KDV dahildir."** olur.

### 2. Ürün Bazlı Fiyat veya Yeni Ürün — `data/products.ts`

```ts
{
  sku: "10017",
  slug: "red-velvet-cookie",
  name: "Red Velvet Cookie",
  category: "cookie",
  retailPrice: 295,          // perakende (sitede gösterilmez)
  wholesaleOverride: 180,    // opsiyonel: oranı ezer, adet başı (kahvede kg başı) toptan fiyat
  description: "",           // opsiyonel kısa açıklama
  image: img("red-velvet-cookie"),
  note: "",                  // opsiyonel iç not (sitede gösterilmez)
}
```

- Kahve örneği (`aio-kahve`): `wholesaleOverride: 1050` tanımlı olduğu için 1 kg toptan fiyatı sabit `1.050 TL`'dir.
- Yeni ürün eklemek için ilgili kategoriye yeni bir obje eklemeniz yeterlidir.

### 3. Yeni Ürün Görseli Ekleme

1. Orijinal görseli `assets-source/` klasörüne koyun.
2. `scripts/optimize-images.mjs` içindeki `PRODUCT_IMAGES` listesine `{ slug: "urun-slug", src: "..." }` satırını ekleyin.
3. Çalıştırın:
   ```bash
   npm run images
   ```
   Görsel otomatik olarak 1000px WebP'ye dönüştürülüp `public/products/<slug>.webp` olarak kaydedilir.
4. `data/products.ts` içindeki ürüne `image: img("urun-slug")` ekleyin. Görsel eklenmezse marka renkli logolu placeholder gösterilir.

### 4. Metinleri Değiştirme

Sitedeki tüm Türkçe başlıklar, açıklamalar, SSS ve satış koşulları tek dosyadadır: `data/texts.ts`.

---

## Vercel'de Ücretsiz Yayınlama

1. Projeyi GitHub / GitLab / Bitbucket deposuna gönderin (`assets-source/` `.gitignore` içindedir, depoya gereksiz büyük dosya girmez; optimize edilmiş `public/products/*.webp` dosyaları dahildir).
2. [vercel.com](https://vercel.com) → **Add New → Project** → deponuzu seçin.
3. **Environment Variables** bölümüne ekleyin:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `905XXXXXXXXX` (başında `+` olmadan)
   - `NEXT_PUBLIC_SITE_URL` = `https://siteniz.vercel.app` (veya özel alan adınız)
4. **Deploy** butonuna basın. Next.js otomatik algılanır ve statik olarak yayınlanır.

---

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Yerel geliştirme sunucusu |
| `npm run build` | Üretim derlemesi ve tip kontrolü |
| `npm run start` | Derlenmiş uygulamayı çalıştırır |
| `npm run lint` | ESLint kontrolü |
| `npm run images` | `assets-source/` görsellerini WebP olarak `public/` altına işler |
