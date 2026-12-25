"use client";

import { useEffect, useMemo, useState } from "react";
import { Play } from "lucide-react";
import GalleryLightbox from "@/components/widgets/GalleryLightbox";
import FinalCTA from "@/components/sections/FinalCTA";
import { REALISATION_CATEGORIES } from "@/content/realisations";
import type { RealisationDisplay } from "@/lib/data/realisations";
import { cn } from "@/lib/utils";

export default function RealisationsPage() {
  const [items, setItems] = useState<RealisationDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/realisations")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((i) => i.categoryId === activeCategory),
    [items, activeCategory],
  );

  return (
    <>
      <section className="bg-white pb-20 pt-14 sm:pt-20 lg:pt-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Nos réalisations
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-navy-900 sm:text-[52px] lg:text-[64px]">
            De vrais projets, livrés à de vrais clients.
          </h1>

          <div className="mt-10 flex flex-wrap gap-2">
            {REALISATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-[14px] font-semibold transition",
                  activeCategory === cat.id
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-zinc-300 text-navy-900 hover:border-navy-900",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="mt-12 text-[17px] text-zinc-500">Chargement…</p>
          ) : filtered.length === 0 ? (
            <p className="mt-12 text-[17px] text-zinc-500">
              Aucune réalisation dans cette catégorie pour l&apos;instant.
            </p>
          ) : (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Agrandir : ${item.title}`}
                  className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900 text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
                  />
                  {item.type === "video" && (
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900">
                      <Play className="h-4 w-4" fill="currentColor" />
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-display text-[22px] font-medium leading-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCTA />

      {openIndex !== null && (
        <GalleryLightbox
          items={filtered}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
