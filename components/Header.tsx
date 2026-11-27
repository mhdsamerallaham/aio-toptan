"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { CartIcon } from "@/components/icons";
import { useHydrated } from "@/lib/persistent-store";
import { t } from "@/data/texts";

export function Header() {
  const { lines } = useCart();
  const hydrated = useHydrated();
  const count = hydrated ? lines.length : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-bordo/10 bg-krem-light/95 backdrop-blur supports-[backdrop-filter]:bg-krem-light/80">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center rounded-lg" aria-label="AIO Coffee — Ana sayfa">
          <Image src="/logo.png" alt="AIO All in One logosu" width={399} height={240} priority className="h-10 w-auto" />
        </Link>

        <nav aria-label="Ana menü" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/urunler"
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-bordo hover:bg-bordo/5 sm:px-4"
          >
            {t.nav.products}
          </Link>
          <Link
            href="/#nasil-calisir"
            className="hidden min-h-11 items-center rounded-full px-4 text-sm font-medium text-bordo hover:bg-bordo/5 md:inline-flex"
          >
            {t.nav.how}
          </Link>
          <Link
            href="/#sss"
            className="hidden min-h-11 items-center rounded-full px-4 text-sm font-medium text-bordo hover:bg-bordo/5 md:inline-flex"
          >
            {t.nav.faq}
          </Link>
          <Link
            href="/sepet"
            aria-label={t.nav.cartAria(count)}
            className="relative ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-bordo text-krem transition hover:bg-bordo-light"
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-kirmizi px-1 text-[11px] font-semibold text-white ring-2 ring-krem-light">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
