import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECTORS } from "@/content/sectors";

export default function SectorsSection() {
  return (
    <section className="bg-zinc-50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-express-600">
            Secteurs d&apos;intervention
          </p>
          <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[42px]">
            Ce que nos clients nous confient le plus souvent.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-zinc-600">
            Des équipements lourds aux marchandises en gros, nous sourçons et
            expédions dans tous les grands secteurs.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((sector) => (
            <Link
              key={sector.slug}
              href="/produits"
              className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-navy-900"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition group-hover:bg-navy-900 group-hover:text-white">
                <sector.icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-[17px] font-bold tracking-tight text-navy-900">
                {sector.title}
              </h3>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-zinc-600">
                {sector.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-zinc-400 transition group-hover:gap-2.5 group-hover:text-express-600">
                Voir les produits
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15.5px] text-zinc-600">
            Votre secteur n&apos;apparaît pas dans la liste ?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl border border-navy-900 bg-white px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-navy-900 transition hover:bg-navy-50"
          >
            Nous consulter
            <ArrowRight
              className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
              strokeWidth={2.5}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
