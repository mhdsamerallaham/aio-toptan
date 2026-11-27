"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { SearchIcon } from "@/components/icons";
import { categoryOrder, normalizeSearch, products } from "@/lib/catalog";
import type { Category } from "@/data/products";
import { categoryLabels, t, vatText } from "@/data/texts";

type Filter = Category | "all";

function isCategory(v: string | null): v is Category {
  return !!v && (categoryOrder as string[]).includes(v);
}

/** URL'deki ?kategori= parametresini okuyan sürüm (Suspense içinde kullanılır) */
export function ProductBrowserWithParams() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = params.get("kategori");
  const filter: Filter = isCategory(raw) ? raw : "all";

  const onFilter = (f: Filter) => {
    const next = new URLSearchParams(params.toString());
    if (f === "all") next.delete("kategori");
    else next.set("kategori", f);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return <ProductBrowser filter={filter} onFilter={onFilter} />;
}

interface Props {
  filter: Filter;
  onFilter?: (f: Filter) => void;
}

export function ProductBrowser({ filter, onFilter }: Props) {
  const [query, setQuery] = useState("");
  const q = normalizeSearch(query);

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (filter === "all" || p.category === filter) &&
          (!q || normalizeSearch(`${p.name} ${p.sku} ${categoryLabels[p.category]}`).includes(q))
      ),
    [filter, q]
  );

  const tabs: Filter[] = ["all", ...categoryOrder];
  const grouped = filter === "all" && !q;

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 border-b border-bordo/10 bg-krem-light/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:pb-0" role="group" aria-label="Kategoriler">
            {tabs.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilter?.(f)}
                  className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-5 text-sm font-semibold transition ${
                    active ? "bg-bordo text-krem shadow-card" : "bg-white text-bordo ring-1 ring-bordo/15 hover:ring-bordo/40"
                  }`}
                >
                  {f === "all" ? t.products.all : categoryLabels[f]}
                </button>
              );
            })}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">{t.products.searchLabel}</span>
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-bordo/60" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.products.searchPlaceholder}
              className="h-11 w-full rounded-full border-0 bg-white pl-10 pr-4 text-base text-murekkep ring-1 ring-bordo/15 placeholder:text-murekkep/50 focus:outline-none focus:ring-2 focus:ring-bordo sm:text-sm"
            />
          </label>
        </div>
      </div>

      <p className="mt-4 text-xs text-murekkep/70">{vatText}</p>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-murekkep/70">{t.products.empty}</p>
      ) : grouped ? (
        categoryOrder.map((cat) => {
          const items = visible.filter((p) => p.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} className="mt-8" aria-labelledby={`kat-${cat}`}>
              <h2 id={`kat-${cat}`} className="text-xl font-bold text-bordo">
                {categoryLabels[cat]}
              </h2>
              <Grid items={items} />
            </section>
          );
        })
      ) : (
        <Grid items={visible} />
      )}
    </div>
  );
}

function Grid({ items }: { items: typeof products }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
