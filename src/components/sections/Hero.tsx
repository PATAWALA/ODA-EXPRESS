import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const STATS = [
  { value: "5", label: "services, de l'usine à la livraison" },
  { value: "24 h", label: "pour recevoir votre réponse" },
  { value: "Chine · Afrique", label: "une équipe sur place" },
];

export default function Hero() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-14 pt-10 sm:px-8 lg:px-12 sm:pt-14 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ---------- Texte ---------- */}
          <div className="lg:col-span-7">
            <p className="animate-[oda-fade-up_.6s_ease-out_both] text-[13px] font-bold uppercase tracking-[0.22em] text-express-600">
              Sourcing · Contrôle qualité · Shipping
            </p>

            <h1 className="mt-5 animate-[oda-fade-up_.6s_.08s_ease-out_both] font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-navy-900 sm:text-[56px] lg:text-[74px]">
              Importez de Chine en toute sécurité,{" "}
              <span className="text-express-600">de l&apos;usine à votre porte.</span>
            </h1>

            <p className="mt-6 max-w-xl lg:max-w-2xl animate-[oda-fade-up_.6s_.16s_ease-out_both] text-[17.5px] lg:text-[19.5px] leading-[1.65] text-zinc-600">
              Nous trouvons et vérifions vos fournisseurs, négocions pour vous,
              contrôlons la qualité sur place et organisons l&apos;expédition
              jusqu&apos;en Afrique. Vous payez en confiance.
            </p>

            <div className="mt-9 flex animate-[oda-fade-up_.6s_.24s_ease-out_both] flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="primary" size="lg" className="group rounded-xl">
                Demander un devis gratuit
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="lg" className="rounded-xl">
                Découvrir nos services
              </ButtonLink>
            </div>
          </div>

          {/* ---------- Photo ---------- */}
          <div className="relative mx-auto w-full max-w-md animate-[oda-fade-in_.8s_.2s_ease-out_both] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-50">
              <Image
                src="/team/fondateur-voiture-noire.jpeg"
                alt="Le fondateur d'ODA Sources en Chine"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-lg sm:left-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[15.5px] lg:text-[17.5px] font-bold text-navy-900">
                  Présents en Chine
                </span>
                <span className="block text-[14.5px] text-zinc-500">
                  Visites d&apos;usines avant tout paiement
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* ---------- Chiffres ---------- */}
        <dl className="mt-16 grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((s) => (
            <div key={s.label} className="px-0 py-5 sm:px-8 sm:py-6 sm:first:pl-0">
              <dt className="font-display text-[28px] font-medium tracking-tight text-navy-900 sm:text-[34px] lg:text-[44px]">
                {s.value}
              </dt>
              <dd className="mt-1 text-[15.5px] lg:text-[17.5px] text-zinc-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
