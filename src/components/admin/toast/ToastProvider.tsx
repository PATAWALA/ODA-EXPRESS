"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastKind = "success" | "error" | "info" | "warning";

interface ToastItem {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
}

interface ToastApi {
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
  dismiss: (id: number) => void;
  /**
   * Prépare une notification qui s'affichera APRÈS la prochaine navigation.
   * Utile quand une action serveur redirige : le message survit au changement de page.
   */
  flash: (kind: ToastKind, title: string, description?: string) => void;
  clearFlash: () => void;
}

const FLASH_KEY = "oda-admin-flash";

const ToastContext = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast doit être utilisé dans <ToastProvider>");
  return ctx;
}

const STYLES: Record<
  ToastKind,
  { icon: typeof Info; ring: string; iconBox: string; duration: number }
> = {
  success: {
    icon: CheckCircle2,
    ring: "border-emerald-200",
    iconBox: "bg-emerald-50 text-emerald-600",
    duration: 5000,
  },
  error: {
    icon: AlertCircle,
    ring: "border-red-200",
    iconBox: "bg-red-50 text-red-600",
    duration: 9000,
  },
  warning: {
    icon: TriangleAlert,
    ring: "border-amber-200",
    iconBox: "bg-amber-50 text-amber-600",
    duration: 8000,
  },
  info: {
    icon: Info,
    ring: "border-navy-100",
    iconBox: "bg-navy-50 text-navy-700",
    duration: 6000,
  },
};

export default function ToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setItems((list) => list.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (kind: ToastKind, title: string, description?: string) => {
      const id = nextId.current++;
      setItems((list) => [...list.slice(-3), { id, kind, title, description }]);
      window.setTimeout(() => dismiss(id), STYLES[kind].duration);
    },
    [dismiss],
  );

  const pathname = usePathname();

  // Affiche une notification « différée » déposée avant une redirection.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(FLASH_KEY);
      if (!raw) return;
      sessionStorage.removeItem(FLASH_KEY);
      const f = JSON.parse(raw) as {
        kind: ToastKind;
        title: string;
        description?: string;
      };
      push(f.kind, f.title, f.description);
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [pathname, push]);

  const api = useMemo<ToastApi>(
    () => ({
      success: (t, d) => push("success", t, d),
      error: (t, d) => push("error", t, d),
      info: (t, d) => push("info", t, d),
      warning: (t, d) => push("warning", t, d),
      dismiss,
      flash: (kind, title, description) => {
        try {
          sessionStorage.setItem(
            FLASH_KEY,
            JSON.stringify({ kind, title, description }),
          );
        } catch {
          /* ignore */
        }
      },
      clearFlash: () => {
        try {
          sessionStorage.removeItem(FLASH_KEY);
        } catch {
          /* ignore */
        }
      },
    }),
    [push, dismiss],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-[200] flex flex-col items-center gap-2.5 px-4 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end lg:bottom-6"
      >
        {items.map((t) => {
          const s = STYLES[t.kind];
          const Icon = s.icon;
          return (
            <div
              key={t.id}
              role={t.kind === "error" ? "alert" : "status"}
              className={cn(
                "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border bg-white p-3.5 shadow-xl",
                "animate-[toast-in_.28s_cubic-bezier(.22,1,.36,1)]",
                s.ring,
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  s.iconBox,
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-[13px] font-bold leading-tight text-navy-900">
                  {t.title}
                </p>
                {t.description && (
                  <p className="mt-1 text-[12px] leading-relaxed text-zinc-600">
                    {t.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Fermer la notification"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-navy-900"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
