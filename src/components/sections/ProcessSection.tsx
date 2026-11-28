import { ClipboardList, Search, ShieldCheck, Ship } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Brief & cadrage",
    description:
      "Vous nous décrivez votre produit, votre quantité, votre budget et votre marché. Nous cadrons ensemble le cahier des charges.",
  },
  {
    icon: Search,
    title: "Recherche & négociation",
    description:
      "Nous identifions les bons fournisseurs, négocions prix et conditions, et vous transmettons les meilleures options avec échantillons.",
  },
  {
    icon: ShieldCheck,
    title: "Vérification & contrôle",
    description:
      "Visite d'usine, contrôle qualité complet, rapport photo et vidéo sous 24 heures. Rien n'est payé sans votre validation.",
  },
  {
    icon: Ship,
    title: "Expédition & livraison",
    description:
      "Emballage, consolidation, dédouanement et livraison à votre entrepôt. Un seul interlocuteur du début à la fin.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-zinc-50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-express-600">
            Notre méthode
          </p>
          <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[42px] lg:text-[54px]">
            Quatre étapes, un seul interlocuteur.
          </h2>
          <p className="mt-4 text-[17.5px] lg:text-[19.5px] leading-[1.65] text-zinc-600">
            Vous savez toujours où en est votre commande, et vous gardez la
            main sur chaque décision.
          </p>
        </div>

        <ol className="relative mt-14 space-y-0">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8">
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-[23px] top-12 h-[calc(100%-2rem)] w-px bg-zinc-300"
                />
              )}
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-white text-navy-700">
                <step.icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div className="min-w-0 pt-1.5">
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                  Étape {i + 1}
                </p>
                <h3 className="mt-1 text-[19px] lg:text-[21.5px] font-bold tracking-tight text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xl text-[17px] lg:text-[19px] leading-[1.65] text-zinc-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
