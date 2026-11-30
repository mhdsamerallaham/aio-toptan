import { config } from "@/config";
import { prices } from "@/data/prices";
import { products as rawProducts, type Category, type ProductInput, type Unit } from "@/data/products";

export type { Unit };

export interface Product extends ProductInput {
  /** Toptan birim fiyat (adet/kalıp/kg/lt başı) — data/prices.ts'den gelir */
  wholesalePrice: number;
  unit: Unit;
  /** Bir paketteki miktar (varsayılan 5 adet / 1 kg; ürüne göre 8'li, 5 lt, 1 kalıp olabilir) */
  step: number;
  /** Bir paketin tam fiyatı = wholesalePrice × step (yuvarlama yok) */
  packPrice: number;
  /** "5'li paket" / "8'li paket" / "8 dilimli kalıp" / "5 lt paket" */
  packLabel: string;
}

export function getWholesalePrice(p: ProductInput): number {
  const price = prices[p.slug];
  if (price === undefined) {
    throw new Error(`Fiyat bulunamadı: "${p.slug}" için data/prices.ts dosyasına fiyat ekleyin.`);
  }
  return price;
}

/** Türkçe sayı eki: 5'li, 6'lı, 3'lü, 10'lu ... */
export function countSuffix(n: number): string {
  const ones = ["", "li", "li", "lü", "lü", "li", "lı", "li", "li", "lu"];
  const tens = ["", "lu", "li", "lu", "lı", "li", "lı", "li", "li", "lı"];
  if (n % 1000 === 0 && n > 0) return "li";
  if (n % 100 === 0 && n > 0) return "lü";
  if (n % 10 !== 0) return ones[n % 10];
  return tens[Math.floor(n / 10) % 10];
}

const nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

export function formatNumber(n: number): string {
  return nf.format(n);
}

export function formatTL(n: number): string {
  return `${nf.format(n)} TL`;
}

function enrich(p: ProductInput): Product {
  const isCoffee = p.category === "kahve";
  const unit: Unit = p.unit ?? (isCoffee ? "kg" : "adet");
  const step = p.step ?? (unit === "kg" ? config.COFFEE_STEP_KG : config.PACK_SIZE);
  const wholesalePrice = getWholesalePrice(p);
  const packLabel =
    p.packLabel ??
    (unit === "kg" || unit === "lt"
      ? `${formatNumber(step)} ${unit} paket`
      : `${step}'${countSuffix(step)} paket`);
  return {
    ...p,
    wholesalePrice,
    unit,
    step,
    packPrice: Math.round(wholesalePrice * step * 100) / 100,
    packLabel,
  };
}

export const products: Product[] = rawProducts.map(enrich);

export const productMap: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.slug, p])
);

export const categoryOrder: Category[] = ["cookie", "tatli", "sandvic", "kahve"];

/** Paket sayısına göre toplam miktar metni: "10 adet" / "2 kg" */
export function quantityText(p: Product, packs: number): string {
  return `${formatNumber(packs * p.step)} ${p.unit}`;
}

/** Arama için Türkçe karakterleri sadeleştirir */
export function normalizeSearch(s: string): string {
  return s
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .trim();
}
