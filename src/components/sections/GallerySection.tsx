"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Play } from "lucide-react";
import GalleryLightbox from "@/components/widgets/GalleryLightbox";
import { REALISATIONS, type Realisation } from "@/content/realisations";
import { cn } from "@/lib/utils";

/**
 * Même mosaïque « bento » que la section Produits : une grande image mise en
 * avant, des tuiles plus petites, et une dernière tuile qui mène à toutes les
 * réalisations. Un clic ouvre la visionneuse.
 */
const LAYOUT = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2", // grande tuile
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-1",
];

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Départ : projets locaux (rendu immédiat), puis mêmes données que /realisations.
  const [source, setSource] = useState<Realisation[]>(REALISATIONS);

  useEffect(() => {
    fetch("/api/realisations")
      .then((res) => res.json())
      .then((data: Realisation[]) => {
        if (Array.isArray(data) && data.length > 0) setSource(data);
      })
      .catch(() => {});
  }, []);

  // Les projets mis en avant d'abord, puis les autres.
  const items = [
    ...source.filter((r) => r.featured),
    ...source.filter((r) => !r.featured),
  ].slice(0, LAYOUT.length);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              Nos réalisations
            </p>
            <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px] lg:text-[54px]">
              De vrais projets, livrés à de vrais clients.
            </h2>
          </div>
          <Link
            href="/realisations"
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-bold text-navy-900 transition hover:text-express-600"
          >
            Voir toutes les réalisations
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </Link>
        </div>

        <div className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Agrandir : ${item.title}`}
              className={cn(
                "group relative isolate overflow-hidden rounded-2xl bg-navy-900 text-left",
                LAYOUT[i],
              )}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes={
                  i === 0
                    ? "(min-width: 1024px) 640px, 100vw"
                    : "(min-width: 1024px) 320px, 50vw"
                }
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              {/* Voile de lisibilité du texte */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent"
              />
              {item.type === "video" && (
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900">
                  <Play className="h-4 w-4" fill="currentColor" />
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div className="min-w-0">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    {item.category}
                    {item.country ? ` · ${item.country}` : ""}
                  </span>
                  <h3
                    className={cn(
                      "mt-1 font-display font-medium leading-tight text-white",
                      i === 0
                        ? "text-[28px] lg:text-[36px]"
                        : "text-[22px] lg:text-[24px]",
                    )}
                  >
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition group-hover:bg-express-600 group-hover:text-white">
                  <Maximize2 className="h-5 w-5" strokeWidth={2} />
                </span>
              </div>
            </button>
          ))}

          {/* Dernière tuile : appel à l'action */}
          <Link
            href="/contact"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-express-600 p-7 text-white transition hover:bg-express-700 sm:col-span-2 lg:col-span-3"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Votre tour
            </p>
            <div>
              <h3 className="font-display text-[28px] font-medium leading-tight lg:text-[34px]">
                Un projet similaire à nous confier ?
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold">
                Se faire accompagner
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Visionneuse */}
      {openIndex !== null && (
        <GalleryLightbox
          items={items}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
