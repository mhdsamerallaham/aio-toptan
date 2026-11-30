/**
 * Sitedeki tüm metinler tek yerde. Metni değiştirmek için yalnızca bu
 * dosyayı düzenleyin. {değişken} içeren metinler kod içinde doldurulur.
 */
import { config } from "@/config";
import type { Category } from "@/data/products";

const tl = (n: number) => `${new Intl.NumberFormat("tr-TR").format(n)} TL`;

export const vatText = config.PRICES_INCLUDE_VAT
  ? "Fiyatlara KDV dahildir."
  : "Fiyatlara KDV dahil değildir.";

export const vatShort = config.PRICES_INCLUDE_VAT ? "KDV dahil" : "KDV hariç";

export const categoryLabels: Record<Category, string> = {
  cookie: "Cookie",
  tatli: "Tatlı",
  sandvic: "Sandviç",
  kahve: "Kahve & İçecek",
};

export const t = {
  meta: {
    title: "AIO Coffee Toptan | Kafe, Otel ve Ofisler İçin Toptan Sipariş",
    titleTemplate: "%s | AIO Coffee Toptan",
    description:
      "AIO Coffee toptan sipariş: cookie, tatlı, sandviç ve kahve. 5'li paketlerle seçin, siparişinizi WhatsApp'tan tek mesajla gönderin. Kafe, otel, ofis ve mağazalar için.",
    productsTitle: "Ürünler ve Toptan Fiyatlar",
    productsDescription:
      "AIO Coffee toptan ürün listesi: cookie, tatlı, sandviç ve kahve. 5'li paket fiyatları ve kahvede kg fiyatı.",
    cartTitle: "Sepet",
    cartDescription: "Toptan sipariş sepetiniz. Bilgilerinizi girin, siparişi WhatsApp'tan gönderin.",
  },

  nav: {
    home: "Ana Sayfa",
    products: "Ürünler",
    how: "Nasıl Çalışır",
    faq: "SSS",
    cart: "Sepet",
    cartAria: (n: number) => `Sepet, ${n} ürün`,
    menu: "Menü",
  },

    hero: {
    eyebrow: "Kafe · Otel · Ofis · Mağaza",
    title: "Kafeniz için toptan lezzet",
    text: "Cookie, tatlı, sandviç ve kahvede AIO kalitesi. Ürünleri 5'li paketlerle seçin, siparişinizi WhatsApp'tan tek mesajla gönderin.",
    ctaPrimary: "Ürünleri İncele",
    ctaSecondary: "Nasıl çalışır?",
    imageAlt: "AIO Coffee toptan satış ürünleri: cookie tepsileri, sandviçler, brownie ve kahve paketleri",
    badges: ["Üyelik yok", "Ödeme yok", `Min. sipariş ${tl(config.MIN_ORDER_TL)}`],
  },

  categories: {
    title: "Kategoriler",
    subtitle: "İşletmenizin vitrinine uygun ürünleri seçin.",
    items: {
      cookie: "El yapımı, dolgun cookie çeşitleri",
      tatli: "Kruvasan, cheesecake, brownie, cup ve pasta çeşitleri",
      sandvic: "Kruvasan, ciabatta, bagel ve daha fazlası",
      kahve: "AIO kahvesi (kg) ve ev yapımı limonata",
    } satisfies Record<Category, string>,
    cta: "Ürünleri gör",
  },

  how: {
    title: "Nasıl çalışır?",
    subtitle: "Üç adımda toptan sipariş.",
    steps: [
      { title: "Seç", text: "Ürünler sayfasından ihtiyacınız olan cookie, tatlı, sandviç ve kahveyi seçin." },
      { title: "Sepete ekle", text: "Ürünler 5'li paketlerle eklenir; kahve kg bazında. Adetleri + / − ile ayarlayın." },
      { title: "WhatsApp'tan gönder", text: "Bilgilerinizi girin, hazır sipariş mesajı tek dokunuşla WhatsApp hattımıza gitsin." },
    ],
  },

  advantages: {
    title: "Toptan avantajları",
    items: [
      { title: "Toptan fiyat", text: "İşletmelere özel fiyatlar; perakendeye göre belirgin avantaj." },
      { title: "Pratik paketler", text: "5'li paketler stok ve teşhir planlamasını kolaylaştırır." },
      { title: "Hızlı sipariş", text: "Üyelik ve online ödeme yok. Sipariş WhatsApp'tan onaylanır." },
      { title: "Tek tedarikçi", text: "Kahve, tatlı ve atıştırmalık tek yerden: All in One." },
    ],
  },

  about: {
    title: "Hakkımızda",
    text: "AIO olarak kahvenin sadece bir içecek olmadığına inanırız; o, bizi kendimize ve şu ana bağlayan bir ritüeldir. Kafemizde sunduğumuz cookie, tatlı, sandviç ve kahveyi artık işletmenize toptan getiriyoruz.",
    imageAlt: "AIO logolu kırmızı karton bardak ve beyaz fincanda kahve, bordo duvar önünde",
  },

  faq: {
    title: "Sık sorulan sorular",
    items: [
      {
        q: "Minimum sipariş tutarı nedir?",
        a: `Minimum sipariş tutarı ${tl(config.MIN_ORDER_TL)}'dir. Sepet bu tutarın altındaysa sipariş butonu aktif olmaz.`,
      },
      {
        q: "Ödeme nasıl yapılıyor?",
        a: "Sitede ödeme alınmaz. Siparişiniz WhatsApp'tan bize ulaştıktan sonra ödeme ve teslimat detaylarını sizinle netleştiririz.",
      },
      {
        q: "Ürünler neden 5'li paket?",
        a: "Cookie, tatlı ve sandviçler üretim ve sevkiyat kolaylığı için 5'li paketlerle satılır. Kahve 1 kg paketlerle satılır.",
      },
      {
        q: "Fiyatlara KDV dahil mi?",
        a: `${vatText} Kesin tutar sipariş onayında iletilir.`,
      },
      {
        q: "Teslimat ne zaman ve nereye yapılıyor?",
        a: "Teslimat bölgesi, günü ve saati sipariş onayı sırasında WhatsApp üzerinden belirlenir.",
      },
      {
        q: "Siparişimi gönderdikten sonra değiştirebilir miyim?",
        a: "Evet. Onay verilmeden önce WhatsApp yazışması üzerinden ürün ve adetleri güncelleyebilirsiniz.",
      },
    ],
  },

  products: {
    title: "Ürünler",
    subtitle: "Toptan fiyatlar. Cookie, tatlı ve sandviçler 5'li paket; kahve kg bazında.",
    all: "Tümü",
    searchLabel: "Ürün ara",
    searchPlaceholder: "Ürün ara (ör. lotus, kruvasan)",
    empty: "Aramanıza uygun ürün bulunamadı.",
    unitPrice: (unit: string) => {
      if (unit === "kg") return "kg fiyatı";
      if (unit === "lt") return "Litre fiyatı";
      if (unit === "kalıp") return "Kalıp fiyatı";
      return "Adet fiyatı";
    },
    packPrice: "Paket fiyatı",
    add: "Sepete ekle",
    increase: (name: string) => `${name} paket sayısını artır`,
    decrease: (name: string) => `${name} paket sayısını azalt`,
    inCart: (n: number) => `${n} paket sepette`,
    placeholderAlt: (name: string) => `${name} — görsel yakında`,
    imageAlt: (name: string) => `${name} ürün fotoğrafı`,
  },

  cart: {
    title: "Sepet",
    empty: "Sepetiniz boş.",
    emptyCta: "Ürünlere göz atın",
    loading: "Sepet yükleniyor…",
    packs: "Paket",
    packPrice: "Paket fiyatı",
    lineTotal: "Satır toplamı",
    remove: "Sil",
    removeAria: (name: string) => `${name} ürününü sepetten sil`,
    total: "Toplam",
    itemCount: (n: number) => `${n} kalem`,
    minOrderMissing: (n: number) => `Minimum sipariş tutarı için ${tl(n)} daha ekleyin.`,
    minOrderOk: "Minimum sipariş tutarı karşılandı.",
    viewCart: "Sepeti Gör",
    continue: "Alışverişe devam et",
  },

  form: {
    title: "İşletme bilgileri",
    business: "İşletme adı",
    name: "Yetkili adı",
    phone: "Telefon",
    address: "Adres / ilçe",
    note: "Teslimat notu",
    optional: "isteğe bağlı",
    required: "Bu alan zorunludur.",
    phoneInvalid: "Geçerli bir telefon numarası girin.",
    fixErrors: "Lütfen zorunlu alanları doldurun.",
  },

  whatsapp: {
    send: "Siparişi WhatsApp'tan Gönder",
    copy: "Mesajı kopyala",
    copied: "Mesaj kopyalandı",
    copyFailed: "Kopyalanamadı, lütfen mesajı elle seçin.",
    clear: "Siparişi gönderdim, sepeti temizle",
    clearConfirm: "Sepetteki tüm ürünler silinsin mi?",
    sentInfo: "WhatsApp yeni sekmede açıldı. Mesajı gönderdikten sonra sepeti temizleyebilirsiniz.",
    tooLong:
      "Sipariş mesajı WhatsApp bağlantısı için çok uzun olduğu için kısaltıldı. Tam mesaj panoya kopyalandı; WhatsApp'ta yapıştırıp gönderebilirsiniz.",
    tooLongPreview:
      "Sepetiniz çok kalemli; WhatsApp mesajı kısaltılarak açılacak ve tam liste panoya kopyalanacak.",
    preview: "Mesaj önizlemesi",
    numberMissing:
      "WhatsApp numarası henüz ayarlanmadı (NEXT_PUBLIC_WHATSAPP_NUMBER). README'ye bakın.",
  },

  footer: {
    tagline: "Kafe, otel, ofis ve mağazalar için toptan cookie, tatlı, sandviç ve kahve.",
    contact: "İletişim",
    whatsapp: "WhatsApp sipariş hattı",
    termsTitle: "Toptan satış koşulları",
    terms: [
      `Cookie, tatlı ve sandviçler ${config.PACK_SIZE}'li paket; kahve ${config.COFFEE_STEP_KG} kg paket olarak satılır.`,
      `Minimum sipariş tutarı ${tl(config.MIN_ORDER_TL)}'dir.`,
      vatText,
      "Siparişler WhatsApp üzerinden onaylandıktan sonra kesinleşir.",
      "Fiyatlar önceden haber verilmeksizin güncellenebilir.",
    ],
    rights: (year: number) => `© ${year} AIO Coffee — All in One`,
  },
};
