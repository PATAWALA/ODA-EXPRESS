import type { Metadata } from "next";
import { Check } from "lucide-react";
import ConsultingForm from "@/components/widgets/ConsultingForm";

export const metadata: Metadata = {
  title: "Consulting gratuit — Import Chine",
  description:
    "Un avis gratuit sur votre import depuis la Chine. Aucun engagement, aucune obligation de suite.",
  alternates: { canonical: "/consulting" },
  openGraph: {
    title: "Consulting gratuit — Import Chine | ODA Sources",
    description: "Un avis gratuit sur votre import depuis la Chine. Sans engagement.",
    url: "/consulting",
    images: [{ url: "/og/og-image.png", width: 1200, height: 630 }],
  },
};

const POINTS = ["Gratuit", "Aucun engagement", "Aucune obligation de suite"];

export default function ConsultingPage() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_500px] lg:items-start lg:gap-20 lg:px-12">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
            Consulting
          </p>
          <h1 className="mt-4 font-display text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-navy-900 sm:text-[56px] lg:text-[68px]">
            Consultez-nous.
            <br />
            <span className="text-express-600">C&apos;est gratuit.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[17.5px] leading-[1.65] text-zinc-600 lg:text-[19.5px]">
            Une question sur l&apos;import depuis la Chine ? Notre équipe sur
            place vous répond. Vous n&apos;avez rien à acheter ni à signer.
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

        <ConsultingForm />
      </div>
    </section>
  );
}
