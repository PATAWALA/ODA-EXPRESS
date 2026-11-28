"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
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

export default function PwaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    const ua = navigator.userAgent;
    setIsIos(
      /iphone|ipad|ipod/i.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register(SW_URL, { scope: "/admin" })
        .catch(() => {
          /* silencieux : l'app reste utilisable sans service worker */
        });
    }

    function onBeforeInstall(e: Event) {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    }
    function onInstalled() {
      setInstalled(true);
      setDeferred(null);
    }
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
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
