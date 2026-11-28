import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
          <Image
            src="/team/equipe-showroom.jpeg"
            alt="L'équipe ODA Sources en Chine"
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            À propos
          </p>
          <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px] lg:text-[52px]">
            Une équipe sur place, en Chine.
          </h2>
          <p className="mt-6 max-w-xl text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
            ODA SOURCES IMPORT &amp; EXPORT CO., LIMITED est une société spécialisée dans le sourcing, l&apos;import-export et l&apos;accompagnement des opérations commerciales internationales, avec une présence permanente en Chine 🇨🇳.
          </p>
          <p className="mt-4 max-w-xl text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
            Nous accompagnons les commerçants, distributeurs, industriels et investisseurs africains dans leurs approvisionnements en Chine, avec transparence, rigueur et maîtrise des risques.
          </p>
          <Link
            href="/a-propos"
            className="group mt-8 inline-flex items-center gap-2 text-[16px] font-bold text-navy-900 transition hover:text-express-600"
          >
            Découvrir notre histoire
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
