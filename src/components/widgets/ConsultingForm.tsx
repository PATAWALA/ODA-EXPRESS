"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { saveProject } from "@/lib/projects";

const TOPICS = [
  "Trouver un produit ou un fournisseur",
  "Vérifier un fournisseur",
  "Prix, coûts et délais",
  "Transport et douane",
  "Payer un fournisseur en sécurité",
  "Autre chose / je ne sais pas",
];

const WHATSAPP_NUMBER = "8619515660197";
const REDIRECT_DELAY_MS = 3500;

const FIELD =
  "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-[16px] text-navy-900 outline-none transition placeholder:text-zinc-400 focus:border-navy-900";
const LABEL = "mb-2 block text-[14px] font-semibold text-navy-900";

export default function ConsultingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const whatsappUrl = (() => {
    const lines = [
      "Bonjour ODA Sources,",
      `c'est ${form.name.trim()}. Je viens de réserver un consulting gratuit sur votre site.`,
      form.topic ? `Sujet : ${form.topic}` : "",
      form.message.trim().slice(0, 400),
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  })();

  // Une fois la demande enregistrée, on ouvre WhatsApp pour parler à l'équipe.
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => {
      window.location.href = whatsappUrl;
    }, REDIRECT_DELAY_MS);
    return () => clearTimeout(t);
  }, [state, whatsappUrl]);

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setState("loading");

    const message = form.topic
      ? `Sujet : ${form.topic}\n\n${form.message.trim()}`
      : form.message.trim();

    const result = await saveProject({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      service: "consulting",
      message,
    });

    if (!result.ok) {
      setError(result.error ?? "Une erreur est survenue. Réessayez.");
      setState("idle");
      return;
    }
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" strokeWidth={1.5} />
        <h2 className="mt-5 font-display text-[28px] font-medium text-navy-900">
          Merci {form.name.split(" ")[0]}.
        </h2>
        <p className="mt-3 text-[17px] leading-[1.6] text-zinc-600">
          Votre dossier est bien arrivé chez nous. Nous vous ouvrons WhatsApp
          pour que vous puissiez échanger directement avec l&apos;équipe.
        </p>
        <a
          href={whatsappUrl}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-4 text-[15px] font-bold text-white transition hover:brightness-95"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={2} />
          Ouvrir WhatsApp maintenant
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(1,18,52,0.25)] sm:p-9"
    >
      <div>
        <h2 className="font-display text-[26px] font-medium leading-tight text-navy-900">
          Réservez votre consulting gratuit
        </h2>
        <p className="mt-1 text-[15px] text-zinc-500">Deux minutes. Rien à payer.</p>
      </div>

      <div>
        <label htmlFor="c-name" className={LABEL}>Votre nom</label>
        <input id="c-name" required autoComplete="name" value={form.name}
          onChange={(e) => update("name", e.target.value)} className={FIELD} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className={LABEL}>WhatsApp</label>
          <input id="c-phone" type="tel" required autoComplete="tel"
            inputMode="tel" placeholder="+226 …" value={form.phone}
            onChange={(e) => update("phone", e.target.value)} className={FIELD} />
        </div>
        <div>
          <label htmlFor="c-email" className={LABEL}>Email</label>
          <input id="c-email" type="email" required autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)} className={FIELD} />
        </div>
      </div>

      <div>
        <label htmlFor="c-topic" className={LABEL}>Ce sur quoi vous voulez notre avis</label>
        <select id="c-topic" value={form.topic}
          onChange={(e) => update("topic", e.target.value)} className={FIELD}>
          <option value="">Choisir…</option>
          {TOPICS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="c-message" className={LABEL}>Parlez-nous de votre dossier</label>
        <textarea id="c-message" required rows={4}
          placeholder="Ce que vous voulez importer, pour qui, pour quand… dites-le comme vous le diriez à un ami."
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${FIELD} resize-none`} />
      </div>

      {error && <p className="text-[15px] font-medium text-express-600">{error}</p>}

      <button
        type="submit"
        disabled={state === "loading"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-express-600 px-7 py-4 text-[15px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-express-700 disabled:opacity-60"
      >
        {state === "loading" ? "Envoi…" : "Réserver mon consulting gratuit"}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
      </button>
      <p className="text-center text-[14px] text-zinc-500">
        Gratuit · Aucun engagement · Réponse sous 24 h
      </p>
    </form>
  );
}
