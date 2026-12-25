import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Plus } from "lucide-react";
import ConsultingForm from "@/components/widgets/ConsultingForm";
import NewsletterSection from "@/components/widgets/NewsletterSection";

export const metadata: Metadata = {
  title: "Consulting gratuit — Import Chine",
  description:
    "Réservez un consulting gratuit sur votre import depuis la Chine. Aucun engagement, aucune obligation de suite. Réponse sous 24 h.",
  alternates: { canonical: "/consulting" },
  openGraph: {
    title: "Consulting gratuit — Import Chine | ODA Sources",
    description: "Un avis gratuit sur votre import depuis la Chine. Sans engagement.",
    url: "/consulting",
    images: [{ url: "/og/og-image.png", width: 1200, height: 630 }],
  },
};

const POINTS = ["Gratuit", "Aucun engagement", "Aucune obligation de suite"];

const TOPICS = [
  { title: "Trouver un produit ou un fournisseur", text: "Où chercher, et à quel prix." },
  { title: "Vérifier une usine", text: "Est-elle réelle et fiable ?" },
  { title: "Prix, coûts et délais", text: "Ce que votre import va vraiment coûter." },
  { title: "Transport, douane, paiement", text: "Les pièges à éviter avant d'envoyer de l'argent." },
];

const STEPS = [
  { title: "Vous nous racontez votre dossier", text: "Deux minutes, avec vos mots." },
  { title: "Nous l'étudions", text: "Quelqu'un de l'équipe vous écrit sur WhatsApp, sous 24 h." },
  { title: "Vous décidez", text: "Si ça vous convient, on avance. Sinon, vous repartez avec nos conseils." },
];

const FAQ = [
  { q: "C'est vraiment gratuit ?", a: "Oui. Vous ne payez rien et aucun moyen de paiement n'est demandé." },
  { q: "Dois-je acheter quelque chose ensuite ?", a: "Non. Vous êtes libre de ne donner aucune suite." },
  { q: "Dois-je déjà avoir un projet ?", a: "Non. Une idée, un doute, un devis reçu d'un fournisseur : tout nous intéresse." },
  { q: "Comment se passe l'échange ?", a: "Dès l'envoi du formulaire, nous vous ouvrons WhatsApp pour que vous parliez directement à l'équipe." },
];

const BTN =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700";

export default function ConsultingPage() {
  return (
    <>
      {/* ===== 1. Accroche + réservation ===== */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_500px] lg:items-start lg:gap-20 lg:px-12">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              Consulting gratuit
            </p>
            <h1 className="mt-4 font-display text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-navy-900 sm:text-[56px] lg:text-[68px]">
              Consultez-nous.
              <br />
              <span className="text-express-600">C&apos;est gratuit.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[17.5px] leading-[1.65] text-zinc-600 lg:text-[19.5px]">
              Racontez-nous ce que vous voulez importer, même si ce n&apos;est encore
              qu&apos;une idée. Nous regardons votre dossier avec vous, simplement.
              Vous ne nous devez rien.
            </p>

            <ul className="mt-8 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-[18px] font-semibold text-navy-900">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="reserver" className="scroll-mt-24">
            <ConsultingForm />
          </div>
        </div>
      </section>

      {/* ===== 2. Sujets ===== */}
      <section className="bg-zinc-50 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Ce que nous regardons avec vous
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((t) => (
              <div key={t.title} className="rounded-2xl border border-zinc-200 bg-white p-7">
                <h3 className="text-[21px] font-bold leading-snug tracking-tight text-navy-900">
                  {t.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-zinc-600">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. Déroulé ===== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px]">
            Simple, en trois temps.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-zinc-200 p-7">
                <span className="font-display text-[56px] font-medium leading-none text-navy-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-[22px] font-bold tracking-tight text-navy-900">{s.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-zinc-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <a href="#reserver" className={`${BTN} mt-10`}>
            Réserver mon consulting gratuit
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </section>

      {/* ===== 4. Pourquoi nous ===== */}
      <section className="bg-zinc-50 py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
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
            <h2 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px]">
              Une équipe sur place, en Chine.
            </h2>
            <ul className="mt-7 space-y-4">
              {[
                "Nous visitons les usines avant tout paiement.",
                "Nous parlons votre langue et celle des fournisseurs.",
                "Nous livrons vers l'Afrique.",
              ].map((p) => (
                <li key={p} className="flex gap-3">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-express-600" strokeWidth={2.5} />
                  <span className="text-[18px] leading-relaxed text-navy-900">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 5. Questions ===== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8">
          <h2 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px]">
            Questions fréquentes
          </h2>
          <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[19px] font-bold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-45 group-open:text-express-600" strokeWidth={1.75} />
                </summary>
                <p className="pb-6 text-[17.5px] leading-[1.65] text-zinc-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. Dernier appel ===== */}
      <section className="bg-navy-950 py-16 text-center sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-5">
          <h2 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-[44px]">
            Racontez-nous votre dossier. C&apos;est gratuit.
          </h2>
          <a href="#reserver" className={`${BTN} mt-8`}>
            Réserver mon consulting gratuit
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </section>

      {/* ===== Newsletter, tout en bas ===== */}
      <NewsletterSection />
    </>
  );
}
