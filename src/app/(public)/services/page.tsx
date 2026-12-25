import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import { SERVICES } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Sourcing, contrôle qualité, shipping, visa & hôtel, paiement fournisseur : les services d'ODA SOURCES pour importer de Chine.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white pb-6 pt-14 sm:pt-20 lg:pt-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Nos services
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-navy-900 sm:text-[52px] lg:text-[64px]">
            Six services pour sécuriser chaque étape.
          </h1>
        </div>
      </section>

      {SERVICES.map((service, i) => (
        <section
          key={service.slug}
          id={service.slug}
          className={cn("scroll-mt-24 py-14 sm:py-20", i % 2 === 1 && "bg-zinc-50")}
        >
          <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                <service.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-6 font-display text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[40px]">
                {service.title}
              </h2>
              <p className="mt-4 max-w-xl text-[17.5px] leading-[1.65] text-zinc-600 lg:text-[19.5px]">
                {service.short}
              </p>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-express-600"
                      strokeWidth={2.5}
                    />
                    <span className="text-[17px] leading-relaxed text-navy-900 lg:text-[18px]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              {service.href && (
                <Link
                  href={service.href}
                  className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700"
                >
                  {service.cta ?? "En savoir plus"}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
                </Link>
              )}
            </div>

            <div
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100",
                i % 2 === 1 && "lg:order-1",
              )}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      ))}

      <FinalCTA />
    </>
  );
}
