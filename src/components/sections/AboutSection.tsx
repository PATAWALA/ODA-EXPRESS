import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const STATS = [
  { value: "+3 ans", label: "d'expérience terrain" },
  { value: "5 pôles", label: "d'expertise intégrés" },
  { value: "24 h", label: "délai de réponse" },
];

export default function AboutSection() {
  return (
    <section className="bg-zinc-50 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* ---------- Photos ---------- */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200 lg:aspect-[5/4]">
            <Image
              src="/team/equipe-showroom.jpeg"
              alt="L'équipe ODA Sources en Chine"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Seconde photo : le fondateur */}
          <figure className="absolute -bottom-10 right-3 w-[36%] overflow-hidden rounded-2xl border-4 border-zinc-50 bg-white shadow-xl sm:right-6 lg:-right-4">
            <div className="relative aspect-[4/5]">
              <Image
                src="/team/fondateur-showroom-auto.jpeg"
                alt="Da Olivier, fondateur d'ODA Sources"
                fill
                sizes="(min-width: 1024px) 280px, 44vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-3">
              <span className="block text-[15px] font-bold text-navy-900">
                Da Olivier
              </span>
              <span className="block text-[13px] text-zinc-500">Fondateur</span>
            </figcaption>
          </figure>
        </div>

        {/* ---------- Texte ---------- */}
        <div className="mt-6 lg:col-span-6 lg:mt-0 lg:pl-6">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            À propos d&apos;ODA Sources
          </p>

          <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px] lg:text-[54px]">
            Une expertise construite sur le terrain,{" "}
            <span className="text-express-600">au cœur de la Chine.</span>
          </h2>

          <p className="mt-7 text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
            ODA SOURCES IMPORT &amp; EXPORT CO., LIMITED est une société
            spécialisée dans le sourcing, l&apos;import-export et
            l&apos;accompagnement des opérations commerciales internationales.
          </p>
          <p className="mt-4 text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
            Nous accompagnons les commerçants, distributeurs, industriels et
            investisseurs africains dans leurs approvisionnements en Chine, avec
            transparence, rigueur et maîtrise des risques.
          </p>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-navy-900 ring-1 ring-zinc-200">
            <MapPin className="h-4 w-4 text-express-600" strokeWidth={2} />
            Présence permanente en Chine
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5"
              >
                <dt className="font-display text-[26px] font-medium tracking-tight text-navy-900 sm:text-[32px]">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[14px] leading-snug text-zinc-500 sm:text-[15px]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/a-propos"
            className="group mt-10 inline-flex items-center gap-2 rounded-xl border border-navy-900 bg-white px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-navy-900 transition hover:bg-navy-900 hover:text-white"
          >
            En savoir plus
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
