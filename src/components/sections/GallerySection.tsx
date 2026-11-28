"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, Play } from "lucide-react";
import GalleryLightbox from "@/components/widgets/GalleryLightbox";
import { REALISATIONS } from "@/content/realisations";

const LIMIT = 6;

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);

  // Les projets mis en avant d'abord, puis les autres.
  const items = [
    ...REALISATIONS.filter((r) => r.featured),
    ...REALISATIONS.filter((r) => !r.featured),
  ].slice(0, LIMIT);

  function scrollByCard(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 400) + 20;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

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

          {/* Flèches (ordinateur) */}
          <div className="hidden gap-3 lg:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Projets précédents"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Projets suivants"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Défilé : déborde à droite pour montrer qu'on peut continuer */}
      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth oda-bleed pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            data-card
            onClick={() => setOpenIndex(index)}
            aria-label={`Agrandir : ${item.title}`}
            className="group w-[82%] shrink-0 snap-start text-left sm:w-[46%] lg:w-[394px]"
          >
            <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 420px, 82vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              {item.type === "video" && (
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900">
                  <Play className="h-4 w-4" fill="currentColor" />
                </span>
              )}
              <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-900 opacity-0 transition group-hover:opacity-100 max-lg:opacity-100">
                <Maximize2 className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
            </span>

            <span className="mt-5 block">
              <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-express-600">
                {item.category}
                {item.country ? ` · ${item.country}` : ""}
              </span>
              <span className="mt-1.5 block font-display text-[22px] font-medium leading-snug text-navy-900 lg:text-[26px]">
                {item.title}
              </span>
            </span>
          </button>
        ))}

        {/* Dernière carte : voir tout */}
        <Link
          href="/realisations"
          className="group flex w-[82%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-navy-900 p-8 text-white transition hover:bg-navy-800 sm:w-[46%] lg:w-[394px]"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
            Et bien d&apos;autres
          </p>
          <div>
            <p className="font-display text-[28px] font-medium leading-tight lg:text-[34px]">
              Voir toutes nos réalisations
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold">
              Découvrir
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-1"
                strokeWidth={2.5}
              />
            </span>
          </div>
        </Link>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-zinc-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-[19px] font-medium text-navy-900">
            Un projet similaire à nous confier ?
          </p>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700"
          >
            Se faire accompagner
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-0.5"
              strokeWidth={2.5}
            />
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
