"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCT_FAMILIES } from "@/content/products";
import { cn } from "@/lib/utils";

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return PRODUCT_FAMILIES;
    return PRODUCT_FAMILIES.filter(
      (family) => family.categoryId === activeCategory,
    );
  }, [activeCategory]);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Nos produits
          </p>
          <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px] lg:text-[54px]">
            Ce que nos clients nous confient.
          </h2>
          <p className="mt-4 text-[17.5px] lg:text-[19.5px] leading-[1.65] text-zinc-600">
            Machines, poids lourds, textile, construction : les familles de
            produits que nous sourçons et expédions régulièrement.
          </p>
        </div>

        {/* Filtres */}
        <div className="-mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-[15.5px] lg:text-[17.5px] font-semibold transition",
                activeCategory === cat.id
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-navy-900 hover:text-navy-900",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grille produits */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((family) => (
            <Link
              key={family.slug}
              href={`/produits#${family.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-navy-900"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                <Image
                  src={family.image}
                  alt={family.title}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[15.5px] lg:text-[17.5px] font-semibold text-navy-900">
                  {family.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] lg:text-[22.5px] font-bold tracking-tight text-navy-900 transition group-hover:text-express-600">
                  {family.title}
                </h3>
                {family.description && (
                  <p className="mt-2.5 flex-1 text-[17px] lg:text-[19px] leading-relaxed text-zinc-600">
                    {family.description}
                  </p>
                )}
                <span className="mt-5 inline-flex items-center gap-2 text-[15.5px] lg:text-[17.5px] font-bold text-express-600 transition group-hover:gap-3">
                  Voir les produits
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-10 text-center">
            <p className="text-[17px] lg:text-[19px] font-semibold text-navy-900">
              Aucun produit dans cette catégorie pour l&apos;instant.
            </p>
          </div>
        )}

        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-zinc-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-[17px] lg:text-[19px] text-navy-900">
            <strong>Un produit qui n&apos;apparaît pas ?</strong> Décrivez-le
            nous, nous le trouvons pour vous.
          </p>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-express-600 px-6 py-3.5 text-[13.5px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700"
          >
            Décrire mon produit
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-0.5"
              strokeWidth={2.5}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
