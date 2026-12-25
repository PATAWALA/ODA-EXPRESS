"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import GalleryLightbox from "@/components/widgets/GalleryLightbox";
import { REALISATIONS, type Realisation } from "@/content/realisations";

const LIMIT = 6;

/**
 * Même grille et même comportement que la page Réalisations :
 * tout est visible d'emblée, un clic ouvre la visionneuse.
 */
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
  ].slice(0, LIMIT);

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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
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

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[19px] font-medium text-navy-900">
            Un projet comme celui-ci ? Consultez-nous, c&apos;est gratuit.
          </p>
          <Link
            href="/consulting"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700"
          >
            Consulter gratuitement
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
          </Link>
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
