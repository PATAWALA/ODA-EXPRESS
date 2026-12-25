"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Play } from "lucide-react";
import GalleryLightbox from "@/components/widgets/GalleryLightbox";
import { REALISATIONS, type Realisation } from "@/content/realisations";
import { cn } from "@/lib/utils";

const LIMIT = 6;

/**
 * Section sombre : une grande image à gauche, la liste des projets à droite.
 * Survoler ou toucher un projet change l'image ; un clic sur l'image l'agrandit.
 */
export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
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
  ].slice(0, LIMIT);
  const current = items[Math.min(active, items.length - 1)];

  if (!current) return null;

  return (
    <section className="bg-navy-950 py-20 text-white sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-400">
          Nos réalisations
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[44px] lg:text-[54px]">
          De vrais projets, livrés à de vrais clients.
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Image active */}
          <button
            type="button"
            onClick={() => setOpenIndex(items.indexOf(current))}
            aria-label={`Agrandir : ${current.title}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-900 lg:col-span-7"
          >
            {items.map((item, i) => (
              <Image
                key={item.id}
                src={item.src}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className={cn(
                  "object-cover transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            {current.type === "video" && (
              <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900">
                <Play className="h-4 w-4" fill="currentColor" />
              </span>
            )}
            <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-900 transition group-hover:bg-express-600 group-hover:text-white">
              <Maximize2 className="h-5 w-5" strokeWidth={2} />
            </span>
          </button>

          {/* Liste des projets */}
          <div className="flex flex-col lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {items.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-current={i === active}
                    className="group flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "w-8 shrink-0 text-[15px] font-bold tracking-[0.15em] transition",
                        i === active ? "text-express-400" : "text-white/30",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block font-display text-[20px] font-medium leading-snug transition lg:text-[24px]",
                          i === active ? "text-white" : "text-white/50",
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[14px] text-white/50">
                        {item.category}
                        {item.country ? ` · ${item.country}` : ""}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <Link
              href="/realisations"
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-white transition hover:text-express-400"
            >
              Voir toutes les réalisations
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-1"
                strokeWidth={2.5}
              />
            </Link>
          </div>
        </div>
      </div>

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
