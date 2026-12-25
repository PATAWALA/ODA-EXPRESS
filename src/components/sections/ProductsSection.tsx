import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCT_FAMILIES } from "@/content/products";
import { cn } from "@/lib/utils";

/**
 * Mosaïque « bento » : une grande image mise en avant, des tuiles plus petites,
 * et une dernière tuile qui mène à la demande sur mesure. Pas de filtres ici :
 * le visiteur choisit d'un coup d'œil (les filtres restent sur la page Produits).
 */
const LAYOUT = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2", // grande tuile
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-1",
];

export default function ProductsSection() {
  const picks = [
    ...PRODUCT_FAMILIES.filter((f) => f.featured),
    ...PRODUCT_FAMILIES.filter((f) => !f.featured),
  ].slice(0, 5);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
              Nos produits
            </p>
            <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-navy-900 sm:text-[44px] lg:text-[54px]">
              Tout ce que la Chine fabrique, nous vous le livrons.
            </h2>
          </div>
          <Link
            href="/produits"
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-bold text-navy-900 transition hover:text-express-600"
          >
            Voir tout le catalogue
            <ArrowRight
              className="h-4 w-4 transition group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </Link>
        </div>

        <div className="mt-12 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4">
          {picks.map((family, i) => (
            <Link
              key={family.slug}
              href={`/produits#${family.slug}`}
              className={cn(
                "group relative isolate overflow-hidden rounded-2xl bg-navy-900",
                LAYOUT[i],
              )}
            >
              <Image
                src={family.image}
                alt={family.title}
                fill
                sizes={
                  i === 0
                    ? "(min-width: 1024px) 640px, 100vw"
                    : "(min-width: 1024px) 320px, 50vw"
                }
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              {/* Voile de lisibilité du texte */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div className="min-w-0">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    {family.category}
                  </span>
                  <h3
                    className={cn(
                      "mt-1 font-display font-medium leading-tight text-white",
                      i === 0
                        ? "text-[28px] lg:text-[36px]"
                        : "text-[22px] lg:text-[24px]",
                    )}
                  >
                    {family.title}
                  </h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition group-hover:bg-express-600 group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
                </span>
              </div>
            </Link>
          ))}

          {/* Dernière tuile : appel à l'action */}
          <Link
            href="/consulting"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-express-600 p-7 text-white transition hover:bg-express-700 sm:col-span-2 lg:col-span-3"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Sur mesure
            </p>
            <div>
              <h3 className="font-display text-[28px] font-medium leading-tight lg:text-[34px]">
                Un produit introuvable ? Décrivez-le, nous le trouvons.
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold">
                Décrire mon produit
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
