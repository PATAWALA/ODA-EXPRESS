"use client";

import { useEffect, useState } from "react";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { usePwa } from "./PwaProvider";
import { useToast } from "../toast/ToastProvider";

/**
 * Notification d'installation en haut de l'écran de connexion.
 * Un seul geste : le client clique sur « Installer » et c'est fait.
 * (Seul iPhone/iPad impose une étape manuelle : elle s'affiche dans la notification.)
 */
export default function InstallBanner() {
  const { isStandalone, canInstall, isIos, installed, install } = usePwa();
  const toast = useToast();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [iosHelp, setIosHelp] = useState(false);

  // Apparition douce juste après l'ouverture de la page.
  useEffect(() => {
    const t = window.setTimeout(() => setVisible(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  if (isStandalone || !visible) return null;

  async function handleInstall() {
    if (isIos) {
      setIosHelp(true);
      return;
    }
    setBusy(true);
    const outcome = await install();
    setBusy(false);

    if (outcome === "accepted") {
      toast.success(
        "Oda Source Admin est installée",
        "Retrouvez son icône sur votre bureau ou votre écran d'accueil.",
      );
      setVisible(false);
    } else if (outcome === "unavailable") {
      const diag = await diagnose();
      toast.info(
        "Installation depuis le navigateur",
        "Cliquez sur l'icône d'installation à droite de la barre d'adresse, ou ouvrez le menu ⋮ puis « Installer Oda Source Admin ». Code : " + diag,
      );
    }
  }

  if (installed) {
    return (
      <Shell onClose={() => setVisible(false)}>
        <p className="text-[13px] font-bold text-navy-900">
          Installation réussie
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-zinc-600">
          Ouvrez Oda Source Admin depuis votre bureau ou votre écran d&apos;accueil.
        </p>
      </Shell>
    );
  }

  return (
    <Shell onClose={() => setVisible(false)}>
      <p className="text-[13px] font-bold text-navy-900">
        Installez Oda Source Admin
      </p>
      <p className="mt-0.5 text-[12px] leading-snug text-zinc-600">
        Ouvrez votre gestion en un clic, comme Word ou Excel.
      </p>

      {iosHelp ? (
        <ol className="mt-3 space-y-1.5 text-[12px] text-zinc-700">
          <li className="flex items-center gap-2">
            <Share className="h-4 w-4 shrink-0 text-navy-700" strokeWidth={1.75} />
            Touchez <strong>Partager</strong> dans Safari
          </li>
          <li className="flex items-center gap-2">
            <SquarePlus className="h-4 w-4 shrink-0 text-navy-700" strokeWidth={1.75} />
            Puis <strong>Sur l&apos;écran d&apos;accueil</strong>
          </li>
        </ol>
      ) : (
        <button
          type="button"
          onClick={handleInstall}
          disabled={busy}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-express-600 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700 disabled:opacity-60"
        >
          <Download className="h-4 w-4" strokeWidth={2} />
          {busy ? "Installation..." : canInstall ? "Installer" : "Installer l'application"}
        </button>
      )}
    </Shell>
  );
}

/** Code court qui indique pourquoi le navigateur ne propose pas l'installation. */
async function diagnose() {
  const nav = navigator as Navigator & { brave?: unknown };
  const browser = nav.brave ? "brave" : navigator.userAgent.includes("Edg") ? "edge" : /chrome/i.test(navigator.userAgent) ? "chrome" : "autre";
  let manifest = "?";
  try {
    const r = await fetch("/pwa/admin.webmanifest", { credentials: "include" });
    manifest = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? "ok" : "bloque" + r.status;
  } catch {
    manifest = "erreur";
  }
  return browser + "/" + location.host + "/manifeste-" + manifest + "/https-" + window.isSecureContext;
}

function Shell({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[150] flex justify-center px-4 pt-4 sm:justify-end sm:px-6 sm:pt-6">
      <div
        role="dialog"
        aria-label="Installer l'application"
        className="pointer-events-auto flex w-full max-w-sm animate-[toast-in_.4s_cubic-bezier(.22,1,.36,1)] items-start gap-3.5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/icon-192.png"
          alt=""
          className="h-12 w-12 shrink-0 rounded-xl shadow-sm"
        />
        <div className="min-w-0 flex-1">{children}</div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Plus tard"
          title="Plus tard"
          className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-navy-900"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
