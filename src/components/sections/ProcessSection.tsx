import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Search,
  ShieldCheck,
  Ship,
} from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Brief & cadrage",
    description:
      "Vous nous décrivez votre produit, votre quantité, votre budget et votre marché. Nous cadrons le cahier des charges.",
  },
  {
    icon: Search,
    title: "Recherche & négociation",
    description:
      "Nous identifions les bons fournisseurs, négocions les prix et vous transmettons les meilleures options avec échantillons.",
  },
  {
    icon: ShieldCheck,
    title: "Vérification & contrôle",
    description:
      "Visite d'usine, contrôle qualité, rapport photo et vidéo sous 24 heures. Rien n'est payé sans votre validation.",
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
    <section className="bg-navy-900 py-20 text-white sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-400">
              Notre méthode
            </p>
            <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[46px] lg:text-[56px]">
              Quatre étapes, un seul interlocuteur.
            </h2>
          </div>
          <p className="max-w-md text-[17.5px] leading-[1.65] text-navy-200 lg:text-[19.5px]">
            Vous savez toujours où en est votre commande, et vous gardez la main
            sur chaque décision.
          </p>
        </div>

        {/* Étapes : 4 colonnes sur ordinateur, pile verticale sur mobile */}
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="group relative lg:border-t lg:border-white/15 lg:pr-8 lg:pt-10"
            >
              {/* Repère sur la ligne (ordinateur) */}
              <span
                aria-hidden
                className="absolute -top-[5px] left-0 hidden h-[9px] w-[9px] rounded-full bg-express-500 lg:block"
              />

              <div className="flex items-center gap-4 lg:block">
                <span className="font-display text-[56px] font-medium leading-none text-white/20 transition group-hover:text-express-400 lg:text-[84px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white lg:mt-6">
                  <step.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
              </div>

              <h3 className="mt-5 text-[22px] font-bold tracking-tight lg:text-[24px]">
                {step.title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.65] text-navy-200">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[19px] font-medium">
            Prêt à lancer votre premier projet ?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-500"
          >
            Démarrer mon projet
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
