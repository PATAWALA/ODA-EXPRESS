"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

type InstallOutcome = "accepted" | "dismissed" | "unavailable";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaContextValue {
  /** L'app tourne déjà en mode installé (fenêtre dédiée / écran d'accueil). */
  isStandalone: boolean;
  /** Le navigateur propose l'installation en un clic (Chrome, Edge, Android…). */
  canInstall: boolean;
  /** iPhone / iPad : installation manuelle via « Sur l'écran d'accueil ». */
  isIos: boolean;
  /** L'installation vient d'être acceptée. */
  installed: boolean;
  install: () => Promise<InstallOutcome>;
}

const PwaContext = createContext<PwaContextValue | null>(null);

export function usePwa() {
  const ctx = useContext(PwaContext);
  if (!ctx) throw new Error("usePwa doit être utilisé dans <PwaProvider>");
  return ctx;
}

const SW_URL = "/pwa/admin-sw.js";

// Valeurs fixes pour la durée de la session : pas d'abonnement nécessaire.
const subscribeNoop = () => () => {};

function readStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function readIos() {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export default function PwaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const isStandalone = useSyncExternalStore(
    subscribeNoop,
    readStandalone,
    () => false,
  );
  const isIos = useSyncExternalStore(subscribeNoop, readIos, () => false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // Le manifeste est redemandé avec les cookies : sans eux, la protection du site
    // peut répondre par une page de contrôle, et Chrome ne voit plus l'application.
    document.querySelectorAll("link[rel=manifest]").forEach((l) => l.remove());
    const manifest = document.createElement("link");
    manifest.rel = "manifest";
    manifest.href = "/pwa/admin.webmanifest";
    manifest.crossOrigin = "use-credentials";
    document.head.appendChild(manifest);

    // Comme sur SIAC : aucun service worker. On retire l'ancien s'il est resté
    // enregistré sur cet appareil, pour repartir d'un état propre.
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) =>
          regs
            .filter((r) => r.active?.scriptURL.endsWith(SW_URL))
            .forEach((r) => r.unregister()),
        )
        .catch(() => {});
    }

    function onBeforeInstall(e: Event) {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    }
    function onInstalled() {
      setInstalled(true);
      setDeferred(null);
    }
    // L'offre a pu arriver avant l'affichage : le script de la page l'a gardée.
    const early = (window as unknown as { __odaInstall?: Event }).__odaInstall;
    if (early) onBeforeInstall(early);
    function onReady() {
      const ev = (window as unknown as { __odaInstall?: Event }).__odaInstall;
      if (ev) setDeferred(ev as BeforeInstallPromptEvent);
    }
    window.addEventListener("oda-install-ready", onReady);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("oda-install-ready", onReady);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = useCallback(async (): Promise<InstallOutcome> => {
    if (!deferred) return "unavailable";
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    if (outcome === "accepted") setInstalled(true);
    return outcome;
  }, [deferred]);

  const value = useMemo<PwaContextValue>(
    () => ({
      isStandalone,
      canInstall: deferred !== null,
      isIos,
      installed,
      install,
    }),
    [isStandalone, deferred, isIos, installed, install],
  );

  return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>;
}
