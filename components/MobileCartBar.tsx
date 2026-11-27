"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { ArrowRightIcon } from "@/components/icons";
import { useHydrated } from "@/lib/persistent-store";
import { formatTL } from "@/lib/catalog";
import { t } from "@/data/texts";

/** Mobilde ekranın altında sabit "Sepeti Gör" özeti */
export function MobileCartBar() {
  const { lines, packCount, total } = useCart();
  const hydrated = useHydrated();
  const pathname = usePathname();

  if (!hydrated || lines.length === 0 || pathname === "/sepet") return null;

  return (
    <>
      <div className="h-24 md:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <Link
          href="/sepet"
          className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-bordo px-4 py-3 text-krem shadow-lift"
        >
          <span className="flex flex-col leading-tight">
            <span className="text-xs text-krem/80">
              {t.cart.itemCount(lines.length)} · {packCount} {t.cart.packs.toLocaleLowerCase("tr-TR")}
            </span>
            <span className="text-base font-semibold">{formatTL(total)}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-krem px-4 py-2 text-sm font-semibold text-bordo">
            {t.cart.viewCart}
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </>
  );
}
