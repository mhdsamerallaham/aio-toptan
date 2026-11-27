"use client";

import { useCart } from "@/components/cart/CartProvider";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { useHydrated } from "@/lib/persistent-store";
import { t } from "@/data/texts";

interface Props {
  slug: string;
  name: string;
  /** Sepet sayfasında "Sepete ekle" yerine her zaman sayaç göster */
  compact?: boolean;
}

export function QuantityStepper({ slug, name, compact = false }: Props) {
  const { getPacks, increment, decrement } = useCart();
  const hydrated = useHydrated();
  const packs = hydrated ? getPacks(slug) : 0;

  if (packs === 0 && !compact) {
    return (
      <button
        type="button"
        onClick={() => increment(slug)}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-bordo px-4 text-sm font-semibold text-krem transition hover:bg-bordo-light active:scale-[0.98]"
      >
        <PlusIcon className="h-4 w-4" />
        {t.products.add}
      </button>
    );
  }

  return (
    <div className="flex w-full items-center justify-between gap-1 rounded-xl bg-krem p-1">
      <button
        type="button"
        onClick={() => decrement(slug)}
        aria-label={t.products.decrease(name)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-bordo shadow-sm transition hover:bg-krem-light active:scale-95"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="min-w-0 flex-1 text-center text-sm font-semibold text-bordo" aria-live="polite">
        {packs} <span className="font-normal text-murekkep/70">{t.cart.packs.toLocaleLowerCase("tr-TR")}</span>
      </span>
      <button
        type="button"
        onClick={() => increment(slug)}
        aria-label={t.products.increase(name)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-bordo text-krem shadow-sm transition hover:bg-bordo-light active:scale-95"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
