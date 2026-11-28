"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { usePwa } from "./pwa/PwaProvider";
import InstallBanner from "./pwa/InstallBanner";

export default function LoginForm({
  redirectTo,
  hasSession,
}: {
  redirectTo: string;
  hasSession: boolean;
}) {
  const router = useRouter();
  const { isStandalone } = usePwa();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Dans l'application installée, une session ouverte mène directement au
  // tableau de bord. Dans le navigateur, on redemande toujours les identifiants.
  useEffect(() => {
    if (isStandalone && hasSession) router.replace(redirectTo);
  }, [isStandalone, hasSession, redirectTo, router]);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await loginAction(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-8">
          <div className="text-center">
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/navbar/logo-navbar@3x.png"
                alt="ODA Sources — Import & Export"
                className="h-auto max-h-12 w-[180px] object-contain"
              />
            </div>
            <h1 className="mt-7 text-[22px] font-bold tracking-tight text-navy-900">
              Espace de gestion
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
              Connectez-vous pour gérer vos partenaires, projets, clients et
              contenus.
            </p>
          </div>

          <form action={handleSubmit} className="mt-7 space-y-5">
            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-500">
                Email
              </span>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  strokeWidth={1.75}
                />
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="username"
                  placeholder="votre@email.com"
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-[13.5px] text-navy-900 outline-none transition focus:border-navy-700"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-500">
                Mot de passe
              </span>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  strokeWidth={1.75}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-10 pr-12 text-[13.5px] text-navy-900 outline-none transition focus:border-navy-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  title={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-2xl text-zinc-400 transition hover:bg-zinc-100 hover:text-navy-900"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </label>

            <input type="hidden" name="redirect" value={redirectTo} />

            {error && (
              <p
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700"
              >
                {error} Vérifiez votre email et votre mot de passe, puis
                réessayez.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-navy-900 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-navy-800 disabled:opacity-60"
            >
              {loading ? "Connexion..." : "Se connecter"}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          </form>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11.5px] text-zinc-400">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            Accès réservé à l&apos;équipe ODA Sources
          </p>
        </div>

        <InstallBanner />
      </div>
    </div>
  );
}
