import Link from "next/link";
import { Mail, MapPin, PhoneCall, Clock } from "lucide-react";

const NAV = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Consulting", href: "/consulting" },
  { label: "Produits", href: "/produits" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

const SERVICES = [
  "Global Sourcing & Achat",
  "Vérification & Contrôle Qualité",
  "Shipping & Logistique",
  "Assistance Visa & Hôtel",
  "Paiement Fournisseur",
  "Consulting gratuit",
];

const LINK =
  "text-[16px] text-navy-200 transition hover:text-white lg:text-[17.5px]";
const TITLE =
  "text-[13px] font-bold uppercase tracking-[0.2em] text-express-400";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.3fr] lg:gap-14 lg:py-24">
          {/* Identité */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo/logo-white-1920.png"
              alt="ODA Sources"
              className="h-auto w-[200px]"
            />
            <p className="mt-6 max-w-sm text-[16px] leading-[1.7] text-navy-200 lg:text-[17.5px]">
              Votre partenaire pour acheter en Chine&nbsp;: sourcing, contrôle
              qualité, shipping et accompagnement complet.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className={TITLE}>Navigation</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className={TITLE}>Nos services</p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <Link href="/services" className={LINK}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className={TITLE}>Contact direct</p>
            <ul className="mt-5 space-y-5">
              <li>
                <a
                  href="https://wa.me/8619515660197"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-navy-200 transition hover:text-white"
                >
                  <PhoneCall
                    className="mt-1 h-5 w-5 shrink-0 text-express-400"
                    strokeWidth={1.75}
                  />
                  <span>
                    <span className="block text-[17px] font-semibold text-white">
                      +86 195 1566 0197
                    </span>
                    <span className="mt-0.5 block text-[14px] text-navy-300">
                      WhatsApp · réponse sous 24 h
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:odaxpress10@gmail.com"
                  className="flex items-start gap-3 text-[16px] text-navy-200 transition hover:text-white lg:text-[17px]"
                >
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-express-400"
                    strokeWidth={1.75}
                  />
                  <span className="break-all">odaxpress10@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[16px] text-navy-200 lg:text-[17px]">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-express-400"
                  strokeWidth={1.75}
                />
                <span>Chine 🇨🇳</span>
              </li>
              <li className="flex items-start gap-3 text-[16px] text-navy-200 lg:text-[17px]">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-express-400"
                  strokeWidth={1.75}
                />
                <span>Lundi au samedi · 9h — 19h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre légale */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-navy-300">
            © {new Date().getFullYear()} ODA SOURCES IMPORT & EXPORT CO.,
            LIMITED.{" "}
            <Link href="/admin" className="transition hover:text-white">
              Tous droits réservés.
            </Link>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-navy-300">
            <Link
              href="/mentions-legales"
              className="transition hover:text-white"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="transition hover:text-white"
            >
              Confidentialité
            </Link>
            <span>
              Réalisé par{" "}
              <a
                href="https://www.patawala.com/"
                target="_blank"
                rel="noopener"
                className="font-semibold text-express-400 underline decoration-express-400/40 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                Abdoulaye Patawala
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
