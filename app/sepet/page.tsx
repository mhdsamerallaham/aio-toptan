import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { t } from "@/data/texts";

export const metadata: Metadata = {
  title: t.meta.cartTitle,
  description: t.meta.cartDescription,
  alternates: { canonical: "/sepet" },
};

export default function CartPage() {
  return (
    <main className="container-page py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-bordo sm:text-3xl">{t.cart.title}</h1>
      <div className="mt-6">
        <CartView />
      </div>
    </main>
  );
}
