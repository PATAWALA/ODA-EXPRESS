import type { Metadata } from "next";
import { CheckSquare, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Checklist : vérifier un fournisseur chinois",
  description:
    "Les 12 vérifications à faire avant de payer un fournisseur en Chine. Checklist gratuite par ODA Sources.",
  alternates: { canonical: "/checklist-fournisseur" },
};

const GROUPS = [
  {
    title: "1. L'entreprise existe vraiment",
    items: [
      "Demandez la licence d'exploitation (营业执照) et vérifiez le nom exact de la société.",
      "Contrôlez le numéro d'enregistrement sur le registre officiel chinois (GSXT).",
      "Comparez l'adresse de la licence avec l'adresse donnée par le fournisseur.",
      "Méfiez-vous des fournisseurs sans site, sans adresse précise ou joignables seulement par messagerie.",
    ],
  },
  {
    title: "2. C'est une usine, pas un intermédiaire",
    items: [
      "Demandez une visioconférence en direct depuis l'atelier (pas une vidéo préenregistrée).",
      "Demandez des photos datées de la chaîne de production avec votre nom sur une feuille.",
      "Vérifiez les certificats (ISO, CE…) et que le nom du certificat est celui de l'usine.",
    ],
  },
  {
    title: "3. Les conditions de paiement sont sûres",
    items: [
      "Le compte bancaire doit être au nom de la société, jamais au nom d'une personne.",
      "Ne payez jamais 100 % d'avance. Visez un acompte limité, le solde après contrôle.",
      "Faites valider un contrat écrit avec spécifications, délais et pénalités.",
    ],
  },
  {
    title: "4. La qualité est contrôlée avant l'expédition",
    items: [
      "Commandez un échantillon et comparez-le avec votre cahier des charges.",
      "Faites inspecter la marchandise sur place avant de payer le solde.",
    ],
  },
];

export default function ChecklistPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-express-600">
        Guide gratuit
      </p>
      <h1 className="mt-4 font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-navy-900 sm:text-[46px]">
        Vérifier un fournisseur chinois avant de payer
      </h1>
      <p className="mt-5 text-[17.5px] lg:text-[19.5px] leading-[1.65] text-zinc-600">
        12 vérifications simples qui évitent la plupart des arnaques et des
        mauvaises surprises. Cochez-les une par une avant d&apos;envoyer le
        moindre acompte.
      </p>

      <div className="mt-12 space-y-10">
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="text-[19px] lg:text-[21.5px] font-bold tracking-tight text-navy-900">
              {g.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4"
                >
                  <CheckSquare
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy-700"
                    strokeWidth={1.6}
                  />
                  <span className="text-[15.5px] lg:text-[17.5px] leading-[1.6] text-zinc-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-navy-900 p-7 sm:p-9">
        <h2 className="font-display text-[26px] font-medium leading-tight text-white">
          Pas le temps de tout vérifier vous-même ?
        </h2>
        <p className="mt-3 text-[15.5px] lg:text-[17.5px] leading-relaxed text-navy-200">
          Notre équipe en Chine visite l&apos;usine, contrôle la marchandise et
          vous envoie photos et vidéos avant tout paiement.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/consulting" variant="white" size="md" className="rounded-xl">
            Faire vérifier mon fournisseur
          </ButtonLink>
          <ButtonLink
            href="https://wa.me/8619515660197"
            variant="whatsapp"
            size="md"
            className="rounded-xl"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
