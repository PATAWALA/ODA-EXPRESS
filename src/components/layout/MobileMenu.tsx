"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLink {
  href: string;
  label: string;
  subtitle: string;
}

const LINKS: NavLink[] = [
  { href: "/", label: "Accueil", subtitle: "Page d'accueil" },
  { href: "/services", label: "Services", subtitle: "Nos 6 pôles d'expertise" },
  { href: "/produits", label: "Produits", subtitle: "Catalogue produits" },
  { href: "/realisations", label: "Réalisations", subtitle: "Galerie de projets" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  const pathname = usePathname();

  /* Bloquer le scroll du body quand le menu est ouvert */
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  /* Fermer avec Échap */
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* Fermer au changement de route */
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!open) return null;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        className="relative flex h-full w-full flex-col bg-white shadow-2xl sm:w-[400px] sm:border-r sm:border-zinc-200"
        style={{
          animation: "oda-slide-in 300ms cubic-bezier(0.32, 0.72, 0, 1) both",
        }}
      >
        {/* En-tête : logo + fermer */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/navbar/logo-navbar@3x.png"
            alt="ODA Sources"
            className="h-auto max-h-10 w-[150px] object-contain object-left"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 text-zinc-500 transition hover:border-navy-900 hover:text-navy-900"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {LINKS.map((link, index) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-4 border-b border-zinc-100 py-5 transition",
                      active && "bg-zinc-50/60 -mx-5 px-5",
                    )}
                  >
                    {/* Numéro */}
                    <span
                      className={cn(
                        "w-6 shrink-0 text-[13px] font-bold uppercase tracking-[0.2em] transition",
                        active
                          ? "text-express-600"
                          : "text-zinc-400 group-hover:text-express-600",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Titre + sous-titre */}
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-[18px] lg:text-[20px] font-bold leading-tight tracking-tight transition",
                          active
                            ? "text-navy-900"
                            : "text-navy-900 group-hover:text-express-600",
                        )}
                      >
                        {link.label}
                      </p>
                      <p className="mt-1 text-[15.5px] lg:text-[17.5px] leading-snug text-zinc-500">
                        {link.subtitle}
                      </p>
                    </div>

                    {/* Flèche */}
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition",
                        active
                          ? "text-express-600"
                          : "text-zinc-300 group-hover:translate-x-1 group-hover:text-express-600",
                      )}
                      strokeWidth={2}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA en bas */}
        <div className="shrink-0 space-y-3 border-t border-zinc-200 bg-zinc-50/60 px-5 py-5">
          <Link
            href="/consulting"
            onClick={onClose}
            className="group inline-flex w-full items-center justify-between gap-3 rounded-2xl bg-express-600 px-5 py-4 text-[14px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-express-700"
          >
            Consulting gratuit
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center rounded-2xl border border-zinc-300 bg-white px-5 py-4 text-[14px] font-bold uppercase tracking-[0.1em] text-navy-900 transition hover:border-navy-900"
          >
            Se faire accompagner
          </Link>
        </div>
      </aside>
    </div>
  );
}