import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SERVICES } from "@/content/services";

/**
 * Accordéon 100 % HTML (<details name="services">) : un seul service ouvert à la fois,
 * sans JavaScript, accessible au clavier et lisible sur mobile.
 */
export default function ServicesSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 sm:px-8 lg:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Titre fixe à gauche sur ordinateur */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-express-600">
              Nos services
            </p>
            <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[42px] lg:text-[54px]">
              Six services pour sécuriser chaque étape.
            </h2>
            <p className="mt-4 text-[17.5px] lg:text-[19.5px] leading-[1.65] text-zinc-600">
              De la recherche du fournisseur jusqu&apos;au paiement
              international, nous couvrons toutes vos opérations en Chine.
            </p>
            <ButtonLink
              href="/consulting"
              variant="primary"
              size="md"
              className="group mt-8 rounded-xl"
            >
              Consulter gratuitement
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                strokeWidth={2.5}
              />
            </ButtonLink>
          </div>
        </div>

        {/* Liste des services */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {SERVICES.map((service, index) => (
              <details
                key={service.slug}
                name="services"
                open={index === 0}
                className="group"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden sm:gap-6">
                  <span className="hidden w-8 shrink-0 text-[15.5px] lg:text-[17.5px] font-bold tracking-[0.15em] text-zinc-400 sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition group-open:bg-navy-900 group-open:text-white">
                    <service.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[18px] font-bold tracking-tight text-navy-900 sm:text-[20px]">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-[15.5px] lg:text-[17.5px] leading-snug text-zinc-500">
                      {service.short}
                    </span>
                  </span>
                  <Plus
                    className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 group-open:rotate-45 group-open:text-express-600"
                    strokeWidth={1.75}
                  />
                </summary>

                <div className="grid gap-8 pb-9 sm:pl-[88px] xl:grid-cols-[1fr_260px]">
                  <div>
                    <p className="text-[17px] lg:text-[19px] leading-[1.7] text-zinc-600">
                      {service.intro}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex gap-3">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-express-600"
                            strokeWidth={2.5}
                          />
                          <span className="text-[17px] lg:text-[19px] leading-relaxed text-navy-900">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href ?? `/services#${service.slug}`}
                      className="group/link mt-6 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-express-600 transition hover:gap-3"
                    >
                      {service.cta ?? "En savoir plus"}
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </Link>
                  </div>

                  <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100 xl:block">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
