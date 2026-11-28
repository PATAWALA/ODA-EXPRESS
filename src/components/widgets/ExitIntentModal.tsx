"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, X } from "lucide-react";
import { saveLead } from "@/lib/leads";

/**
 * Capture d'email « checklist fournisseur ».
 * - Jamais au chargement : apparaît quand le visiteur a lu la moitié de la page,
 *   ou (ordinateur) quand il va quitter l'onglet, après au moins 10 s de visite.
 * - Une seule fois par semaine par visiteur.
 * - Mobile : volet discret en bas. Ordinateur : fenêtre centrée avec photo.
 */
const STORAGE_KEY = "oda-checklist-popup-at";
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
const MIN_TIME_MS = 10_000;

function recentlyShown(): boolean {
  try {
    const at = Number(localStorage.getItem(STORAGE_KEY));
    return Boolean(at) && Date.now() - at < COOLDOWN_MS;
  } catch {
    return false;
  }
}

export default function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (recentlyShown()) return;

    const start = Date.now();
    let fired = false;

    function trigger() {
      if (fired) return;
      fired = true;
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setOpen(true);
    }

    function onScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const ratio = window.scrollY / scrollable;
      if (ratio >= 0.5 && Date.now() - start >= MIN_TIME_MS) trigger();
    }

    function onMouseOut(e: MouseEvent) {
      if (e.clientY <= 0 && !e.relatedTarget && Date.now() - start >= MIN_TIME_MS) {
        trigger();
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Merci de saisir un email valide.");
      return;
    }
    setError(null);
    setState("loading");

    const result = await saveLead({
      email,
      source: "exit-intent",
      metadata: { offer: "checklist-fournisseur" },
    });
    if (!result.ok) {
      setError(result.error ?? "Une erreur est survenue.");
      setState("idle");
      return;
    }
    setState("done");
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/40 sm:items-center sm:bg-navy-950/60 sm:px-4"
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checklist-title"
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-3xl animate-[oda-fade-up_.4s_ease-out_both] overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        {/* Photo (ordinateur) */}
        <div className="relative hidden w-[42%] shrink-0 sm:block">
          <Image
            src="/realisations/conteneurs-msc.jpeg"
            alt=""
            fill
            sizes="320px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy-950/30" />
        </div>

        <div className="relative flex-1 p-6 sm:p-9">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl text-zinc-400 transition hover:bg-zinc-100 hover:text-navy-900"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>

          {state === "done" ? (
            <div className="py-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h2
                id="checklist-title"
                className="mt-5 font-display text-[26px] font-medium leading-tight text-navy-900"
              >
                Votre checklist est prête.
              </h2>
              <p className="mt-3 text-[17px] lg:text-[19px] leading-relaxed text-zinc-600">
                Merci ! Ouvrez-la maintenant et gardez-la sous la main avant
                votre prochain paiement.
              </p>
              <Link
                href="/checklist-fournisseur"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-express-600 px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700"
              >
                Ouvrir la checklist
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                <FileCheck2 className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.2em] text-express-600">
                Guide gratuit
              </p>
              <h2
                id="checklist-title"
                className="mt-2 font-display text-[26px] font-medium leading-[1.15] tracking-[-0.01em] text-navy-900 sm:text-[30px]"
              >
                Évitez les arnaques : la checklist pour vérifier un fournisseur
              </h2>
              <p className="mt-3 text-[15.5px] lg:text-[17.5px] leading-relaxed text-zinc-600">
                12 vérifications à faire avant de payer en Chine. Gratuit, en
                lecture immédiate.
              </p>

              <label className="mt-5 block">
                <span className="sr-only">Votre email</span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-[17px] lg:text-[19px] text-navy-900 outline-none transition placeholder:text-zinc-400 focus:border-navy-700 focus:ring-4 focus:ring-navy-100"
                />
              </label>

              {error && (
                <p role="alert" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] text-amber-800">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={state === "loading"}
                className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-express-600 px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700 disabled:opacity-60"
              >
                {state === "loading" ? "Envoi..." : "Recevoir la checklist"}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
              </button>

              <p className="mt-3 text-center text-[13px] text-zinc-400">
                Pas de spam. Désinscription en un clic.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
