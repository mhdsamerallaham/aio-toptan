"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { createPersistentStore } from "@/lib/persistent-store";
import { productMap, type Product } from "@/lib/catalog";

/** slug → paket sayısı */
export type CartItems = Record<string, number>;

export interface CartLine {
  product: Product;
  packs: number;
  lineTotal: number;
}

const MAX_PACKS = 999;

const cartStore = createPersistentStore<CartItems>("aio-toptan-sepet-v1", {}, (raw) => {
  const out: CartItems = {};
  if (raw && typeof raw === "object") {
    for (const [slug, n] of Object.entries(raw as Record<string, unknown>)) {
      // Artık listede olmayan ürünleri ve geçersiz adetleri at
      if (productMap[slug] && typeof n === "number" && Number.isFinite(n) && n > 0) {
        out[slug] = Math.min(MAX_PACKS, Math.floor(n));
      }
    }
  }
  return out;
});

interface CartContextValue {
  items: CartItems;
  lines: CartLine[];
  /** Sepetteki toplam paket sayısı */
  packCount: number;
  total: number;
  getPacks: (slug: string) => number;
  setPacks: (slug: string, packs: number) => void;
  increment: (slug: string) => void;
  decrement: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = cartStore.useValue();

  const setPacks = useCallback((slug: string, packs: number) => {
    cartStore.set((prev) => {
      const next = { ...prev };
      const n = Math.max(0, Math.min(MAX_PACKS, Math.floor(packs || 0)));
      if (n === 0) delete next[slug];
      else next[slug] = n;
      return next;
    });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = Object.entries(items)
      .filter(([slug]) => productMap[slug])
      .map(([slug, packs]) => {
        const product = productMap[slug];
        return { product, packs, lineTotal: Math.round(product.packPrice * packs * 100) / 100 };
      });
    return {
      items,
      lines,
      packCount: lines.reduce((s, l) => s + l.packs, 0),
      total: lines.reduce((s, l) => s + l.lineTotal, 0),
      getPacks: (slug) => items[slug] ?? 0,
      setPacks,
      increment: (slug) => setPacks(slug, (cartStore.get()[slug] ?? 0) + 1),
      decrement: (slug) => setPacks(slug, (cartStore.get()[slug] ?? 0) - 1),
      remove: (slug) => setPacks(slug, 0),
      clear: () => cartStore.set({}),
    };
  }, [items, setPacks]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart, CartProvider içinde kullanılmalı");
  return ctx;
}
