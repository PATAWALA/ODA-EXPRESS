import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ConsultingBand() {
  return (
    <section className="bg-zinc-50 py-14 sm:py-16">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <h2 className="font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-navy-900 sm:text-[36px]">
            Une question avant de vous lancer ?
          </h2>
          <p className="mt-2 text-[17.5px] text-zinc-600 lg:text-[19.5px]">
            Consultez-nous gratuitement. Aucun engagement.
          </p>
        </div>
        <Link
          href="/consulting"
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-4 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-navy-800"
        >
          Consulter gratuitement
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
        </Link>
      </div>
    </section>
  );
}
