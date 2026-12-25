import type { Metadata } from "next";
import Image from "next/image";
import { Award, Eye, Target, Users } from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "ODA SOURCES IMPORT & EXPORT CO., LIMITED : une équipe installée en Chine pour sourcer, contrôler et expédier vos marchandises vers l'Afrique.",
  alternates: { canonical: "/a-propos" },
};

const VALUES = [
  { icon: Eye, title: "Transparence", text: "Photos réelles, rapports, prix départ usine." },
  { icon: Award, title: "Rigueur", text: "Rien n'est validé sans preuve." },
  { icon: Users, title: "Proximité", text: "Un seul interlocuteur, du début à la fin." },
  { icon: Target, title: "Maîtrise des risques", text: "Vérification avant chaque engagement." },
];

export default function AProposPage() {
  return (
    <>
      <section className="bg-white pb-14 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              À propos
            </p>
            <h1 className="mt-4 font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-navy-900 sm:text-[52px] lg:text-[60px]">
              Une équipe sur place, en Chine.
            </h1>
            <p className="mt-6 max-w-xl text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
              ODA SOURCES IMPORT &amp; EXPORT CO., LIMITED accompagne les
              commerçants, distributeurs et industriels africains dans leurs
              achats en Chine, depuis plus de trois ans.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src="/team/equipe-showroom.jpeg"
              alt="L'équipe ODA Sources en Chine"
              fill
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[360px_1fr] lg:gap-20 lg:px-12">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src="/team/fondateur-voiture-noire.jpeg"
              alt="DA Olivier, fondateur"
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              Le fondateur
            </p>
            <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px]">
              DA Olivier
            </h2>
            <p className="mt-5 max-w-2xl text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
              Entrepreneur burkinabè établi en Chine, formé en finance et
              management. Il a accompagné des projets de sourcing, d&apos;achat,
              de vérification et d&apos;expédition vers les marchés africains.
            </p>
            <p className="mt-4 max-w-2xl text-[17.5px] leading-[1.7] text-zinc-600 lg:text-[19.5px]">
              Notre rôle : trouver la solution la plus adaptée à votre besoin,
              pas seulement le prix le plus bas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Nos valeurs
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-zinc-200 p-7 transition hover:border-navy-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <v.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-[22px] font-bold tracking-tight text-navy-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-zinc-600">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
