import { config } from "@/config";
import { products as rawProducts, type Category, type ProductInput } from "@/data/products";

export type Unit = "adet" | "kg";

export interface Product extends ProductInput {
  /** Toptan birim fiyat (adet başı; kahvede kg başı) */
  wholesalePrice: number;
  unit: Unit;
  /** Bir paketteki miktar (5 adet / COFFEE_STEP_KG kg) */
  step: number;
  /** Bir paketin fiyatı = wholesalePrice × step */
  packPrice: number;
  /** "5'li paket" / "1 kg paket" */
  packLabel: string;
}

/** 5'in en yakın katına yuvarlar (182,9 → 185) */
export function roundTo5(n: number): number {
  return Math.round(n / 5) * 5;
}

export function getWholesalePrice(p: ProductInput): number {
  if (p.wholesaleOverride !== undefined) return p.wholesaleOverride;
  const ratio = config.CATEGORY_WHOLESALE_RATIO[p.category] ?? config.WHOLESALE_RATIO;
  return roundTo5(p.retailPrice * ratio);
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
  const step = isCoffee ? config.COFFEE_STEP_KG : config.PACK_SIZE;
  const wholesalePrice = getWholesalePrice(p);
  return {
    ...p,
    wholesalePrice,
    unit: isCoffee ? "kg" : "adet",
    step,
    packPrice: Math.round(wholesalePrice * step * 100) / 100,
    packLabel: isCoffee ? `${formatNumber(step)} kg paket` : `${step}'${countSuffix(step)} paket`,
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
