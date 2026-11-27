import { ProductImage } from "@/components/ProductImage";
import { QuantityStepper } from "@/components/QuantityStepper";
import { formatTL, type Product } from "@/lib/catalog";
import { t } from "@/data/texts";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="lift flex flex-col overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="relative aspect-square bg-krem">
        <ProductImage product={product} />
        <span className="absolute left-2 top-2 rounded-full bg-krem-light/95 px-2.5 py-1 text-[11px] font-semibold text-bordo shadow-sm">
          {product.packLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <div className="flex-1">
          <h3 className="text-sm font-semibold leading-snug text-murekkep sm:text-base">{product.name}</h3>
          {product.description ? (
            <p className="mt-1 line-clamp-2 text-xs text-murekkep/70">{product.description}</p>
          ) : null}
        </div>
        <dl className="space-y-0.5">
          <div className="flex items-baseline justify-between gap-2 text-xs text-murekkep/70">
            <dt>{t.products.unitPrice(product.unit)}</dt>
            <dd>{formatTL(product.wholesalePrice)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-xs text-murekkep/70">{t.products.packPrice}</dt>
            <dd className="text-base font-bold text-bordo sm:text-lg">{formatTL(product.packPrice)}</dd>
          </div>
        </dl>
        <QuantityStepper slug={product.slug} name={product.name} />
      </div>
    </article>
  );
}
