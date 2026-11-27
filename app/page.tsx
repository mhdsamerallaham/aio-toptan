import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/icons";
import { categoryOrder, products } from "@/lib/catalog";
import type { Category } from "@/data/products";
import { categoryLabels, t } from "@/data/texts";

const categoryCovers: Record<Category, { src: string; alt: string }> = {
  cookie: { src: "/products/lotus-cookie.webp", alt: "AIO Lotus Cookie" },
  tatli: { src: "/products/brownie.webp", alt: "AIO Brownie" },
  sandvic: { src: "/products/ciabatta-napoletana.webp", alt: "AIO Ciabatta Napoletana" },
  kahve: { src: "/products/aio-kahve.webp", alt: "AIO Kahve" },
};

export default function HomePage() {
  const counts = Object.fromEntries(
    categoryOrder.map((cat) => [cat, products.filter((p) => p.category === cat).length])
  ) as Record<Category, number>;

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-bordo text-krem">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex rounded-full border border-krem/25 bg-bordo-dark/40 px-3.5 py-1 text-xs font-medium tracking-wide text-krem">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              {t.hero.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-krem/90 sm:text-lg">
              {t.hero.text}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/urunler"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-krem px-6 text-sm font-semibold text-bordo shadow-card transition hover:bg-white"
              >
                {t.hero.ctaPrimary}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="#nasil-calisir"
                className="inline-flex min-h-12 items-center rounded-full border border-krem/35 px-6 text-sm font-semibold text-krem transition hover:bg-krem/10"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-krem/85">
              {t.hero.badges.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-kirmizi" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-bordo-dark shadow-lift ring-1 ring-krem/15">
              <Image
                src="/brand/hero-toptan.webp"
                alt={t.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 KATEGORİ KARTI */}
      <section className="container-page py-14 sm:py-20" aria-labelledby="kategoriler-baslik">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="kategoriler-baslik" className="text-2xl font-bold text-bordo sm:text-3xl">
              {t.categories.title}
            </h2>
            <p className="mt-1.5 text-sm text-murekkep/75 sm:text-base">{t.categories.subtitle}</p>
          </div>
          <Link
            href="/urunler"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-bordo underline-offset-4 hover:underline"
          >
            {t.products.all}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categoryOrder.map((cat) => (
            <Link
              key={cat}
              href={`/urunler?kategori=${cat}`}
              className="lift group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] bg-krem">
                <Image
                  src={categoryCovers[cat].src}
                  alt={categoryCovers[cat].alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2 top-2 rounded-full bg-bordo/90 px-2.5 py-0.5 text-[11px] font-semibold text-krem">
                  {counts[cat]} çeşit
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-bold text-bordo sm:text-lg">{categoryLabels[cat]}</h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-murekkep/75 sm:text-sm">
                  {t.categories.items[cat]}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-kirmizi group-hover:gap-2">
                  {t.categories.cta}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NASIL ÇALIŞIR (3 ADIM) */}
      <section id="nasil-calisir" className="scroll-mt-20 bg-krem py-14 sm:py-20" aria-labelledby="nasil-baslik">
        <div className="container-page">
          <h2 id="nasil-baslik" className="text-2xl font-bold text-bordo sm:text-3xl">
            {t.how.title}
          </h2>
          <p className="mt-1.5 text-sm text-murekkep/75 sm:text-base">{t.how.subtitle}</p>

          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {t.how.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bordo text-base font-bold text-krem">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-bordo">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-murekkep/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TOPTAN AVANTAJLARI */}
      <section className="container-page py-14 sm:py-20" aria-labelledby="avantaj-baslik">
        <h2 id="avantaj-baslik" className="text-2xl font-bold text-bordo sm:text-3xl">
          {t.advantages.title}
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.advantages.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-bordo/10 bg-white p-6 shadow-card">
              <h3 className="text-base font-bold text-bordo">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-murekkep/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HAKKIMIZDA (Ambalaj görseli) */}
      <section className="bg-bordo text-krem" aria-labelledby="hakkimizda-baslik">
        <div className="container-page grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-bordo-dark ring-1 ring-krem/15">
              <Image
                src="/brand/about.webp"
                alt={t.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-4">
            <h2 id="hakkimizda-baslik" className="text-2xl font-bold text-white sm:text-3xl">
              {t.about.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-krem/90">{t.about.text}</p>
            <Link
              href="/urunler"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-krem px-6 text-sm font-semibold text-bordo transition hover:bg-white"
            >
              {t.hero.ctaPrimary}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SIK SORULAN SORULAR */}
      <section id="sss" className="container-page scroll-mt-20 py-14 sm:py-20" aria-labelledby="sss-baslik">
        <h2 id="sss-baslik" className="text-2xl font-bold text-bordo sm:text-3xl">
          {t.faq.title}
        </h2>
        <div className="mt-7 divide-y divide-bordo/10 overflow-hidden rounded-2xl bg-white shadow-card">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-bordo [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDownIcon className="h-5 w-5 shrink-0 text-bordo/70 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-murekkep/80">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
