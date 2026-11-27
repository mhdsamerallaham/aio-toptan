import Image from "next/image";
import type { Product } from "@/lib/catalog";
import { t } from "@/data/texts";

interface Props {
  product: Product;
  sizes?: string;
  className?: string;
}

/** Ürün görseli; görsel yoksa marka renkli, logolu placeholder */
export function ProductImage({ product, sizes, className = "" }: Props) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={t.products.imageAlt(product.name)}
        fill
        sizes={sizes ?? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={t.products.placeholderAlt(product.name)}
      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bordo bg-[radial-gradient(circle_at_30%_20%,#7a1f3b_0%,transparent_60%)] ${className}`}
    >
      <Image src="/logo-light.png" alt="" width={399} height={240} className="w-2/5 opacity-90" />
      <span className="px-3 text-center text-xs font-medium text-krem/80">{product.name}</span>
    </div>
  );
}
