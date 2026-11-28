"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Download,
  Monitor,
  Share,
  Smartphone,
  SquarePlus,
} from "lucide-react";
import { usePwa } from "./PwaProvider";
import { useToast } from "../toast/ToastProvider";

/**
 * Carte « Installer Oda Source Admin » affichée sur l'écran de connexion.
 * - Chrome / Edge / Android : bouton d'installation en un clic.
 * - iPhone / iPad : mode d'emploi en 2 étapes (Safari n'autorise pas le clic direct).
 * - Autre navigateur : explication pour installer depuis le menu.
 */
export default function InstallCard() {
  const { isStandalone, canInstall, isIos, installed, install } = usePwa();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  if (isStandalone) return null;

  async function handleInstall() {
    setBusy(true);
    const outcome = await install();
    setBusy(false);
    if (outcome === "accepted") {
      toast.success(
        "Installation en cours",
        "Oda Source Admin apparaît sur votre bureau ou votre écran d'accueil.",
      );
    } else if (outcome === "dismissed") {
      toast.info(
        "Installation annulée",
        "Vous pouvez la relancer quand vous voulez avec le bouton « Installer l'application ».",
      );
    }
  }

  return (
    <section
      aria-labelledby="install-title"
      className="mt-6 overflow-hidden rounded-2xl border border-navy-100 bg-navy-50/60 p-5"
    >
      <div className="flex items-start gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/icon-192.png"
          alt=""
          className="h-14 w-14 shrink-0 rounded-[14px] shadow-md"
        />
        <div className="min-w-0 flex-1">
          <h2
            id="install-title"
            className="text-[14.5px] font-bold tracking-tight text-navy-900"
          >
            Installez Oda Source Admin
          </h2>
          <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-600">
            Ouvrez votre gestion en un clic, comme Word ou Excel, depuis votre
            bureau ou votre téléphone. Plus besoin de passer par le site.
          </p>
        </div>
      </div>

      {installed ? (
        <p className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50 px-3.5 py-2.5 text-[12.5px] font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} />
          Installée ! Ouvrez-la depuis votre bureau ou votre écran
          d&apos;accueil.
        </p>
      ) : canInstall ? (
        <>
          <button
            type="button"
            onClick={handleInstall}
            disabled={busy}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-express-600 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-express-700 disabled:opacity-60"
          >
            <Download className="h-4 w-4" strokeWidth={2} />
            {busy ? "Ouverture..." : "Installer l'application"}
          </button>
          <p className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <Monitor className="h-3 w-3" strokeWidth={1.75} /> Ordinateur
            </span>
            <span className="inline-flex items-center gap-1">
              <Smartphone className="h-3 w-3" strokeWidth={1.75} /> Téléphone
            </span>
            <span>Gratuit · 10 secondes</span>
          </p>
        </>
      ) : isIos ? (
        <ol className="mt-4 space-y-2.5 text-[12.5px] text-zinc-700">
          <li className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5">
            <Share
              className="h-4 w-4 shrink-0 text-navy-700"
              strokeWidth={1.75}
            />
            <span>
              <strong>1.</strong> Touchez le bouton <strong>Partager</strong> de
              Safari.
            </span>
          </li>
          <li className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5">
            <SquarePlus
              className="h-4 w-4 shrink-0 text-navy-700"
              strokeWidth={1.75}
            />
            <span>
              <strong>2.</strong> Choisissez{" "}
              <strong>Sur l&apos;écran d&apos;accueil</strong>, puis{" "}
              <strong>Ajouter</strong>.
            </span>
          </li>
        </ol>
      ) : (
        <p className="mt-4 rounded-2xl bg-white px-3.5 py-2.5 text-[12.5px] leading-relaxed text-zinc-600">
          Dans le menu de votre navigateur (⋮), choisissez{" "}
          <strong>« Installer Oda Source Admin »</strong> ou{" "}
          <strong>« Ajouter à l&apos;écran d&apos;accueil »</strong>. Avec Chrome
          ou Edge, l&apos;option apparaît aussi dans la barre d&apos;adresse.
        </p>
      )}
    </section>
  );
}
