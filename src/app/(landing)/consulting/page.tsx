import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import ConsultingForm from "@/components/widgets/ConsultingForm";

export const metadata: Metadata = {
  title: "Consulting import Chine — Échange gratuit",
  description:
    "Décrivez votre projet d'import depuis la Chine. Nous vous disons comment le réaliser. Échange gratuit et sans engagement.",
  alternates: { canonical: "/consulting" },
  openGraph: {
    title: "Consulting import Chine — Échange gratuit | ODA Sources",
    description:
      "Décrivez votre projet. Nous vous disons comment l'importer de Chine. Gratuit, sans engagement.",
    url: "/consulting",
    images: [{ url: "/og/og-image.png", width: 1200, height: 630 }],
  },
};

const STEPS = [
  { n: "01", title: "Vous décrivez votre projet", text: "Deux minutes, quelques lignes." },
  { n: "02", title: "Nous vous répondons", text: "Sous 24 h, avec une première analyse." },
  { n: "03", title: "Vous décidez", text: "Aucun engagement, quelle que soit la suite." },
];

export default function ConsultingPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
        <header className="flex items-center justify-between py-6">
          <Logo variant="navbar" width={200} priority />
          <Link
            href="/"
            className="text-[14px] font-semibold text-zinc-500 transition hover:text-navy-900"
          >
            Voir le site
          </Link>
        </header>

        <div className="grid gap-12 pb-20 pt-8 lg:grid-cols-[1fr_480px] lg:items-start lg:gap-16 lg:pt-16">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              Consulting import Chine
            </p>
            <h1 className="mt-4 font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-navy-900 sm:text-[52px] lg:text-[60px]">
              Parlez-nous de votre projet.{" "}
              <span className="text-express-600">On vous dit comment l&apos;importer.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[17.5px] leading-[1.65] text-zinc-600 lg:text-[19.5px]">
              Un échange gratuit avec notre équipe en Chine, pour savoir si votre
              projet est faisable, à quel prix et par où commencer.
            </p>

            <ol className="mt-10 space-y-6">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span className="font-display text-[28px] font-medium leading-none text-navy-200">
                    {s.n}
                  </span>
                  <span>
                    <span className="block text-[18px] font-bold text-navy-900">{s.title}</span>
                    <span className="mt-0.5 block text-[16px] text-zinc-600">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <ConsultingForm />
        </div>
      </div>
    </main>
  );
}
