import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser, ProductBrowserWithParams } from "@/components/ProductBrowser";
import { t } from "@/data/texts";

export const metadata: Metadata = {
  title: t.meta.productsTitle,
  description: t.meta.productsDescription,
  alternates: { canonical: "/urunler" },
};

export default function ProductsPage() {
  return (
    <main className="container-page py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-bordo sm:text-3xl">{t.products.title}</h1>
      <p className="mt-1.5 text-sm text-murekkep/75 sm:text-base">{t.products.subtitle}</p>
      <div className="mt-6">
        <Suspense fallback={<ProductBrowser filter="all" />}>
          <ProductBrowserWithParams />
        </Suspense>
      </div>
    </main>
  );
}
