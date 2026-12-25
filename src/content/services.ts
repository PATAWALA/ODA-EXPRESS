import {
  Search,
  ShieldCheck,
  Ship,
  Plane,
  Compass,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  intro: string;
  features: string[];
  image: string;
  href?: string;
  cta?: string;
}

export const SERVICES: Service[] = [
  {
    slug: "sourcing",
    icon: Search,
    title: "Global Sourcing & Achat",
    short: "Recherche de fournisseurs fiables et négociation directe.",
    intro:
      "Nous identifions, vérifions et négocions directement auprès des usines chinoises pour vous livrer le produit qui correspond réellement à votre besoin.",
    features: [
      "Recherche de fournisseurs certifiés en Chine 🇨🇳",
      "Négociation commerciale et conditions de production",
      "Échantillons et photos avant validation",
      "Achat direct et sécurisé auprès de l'usine",
    ],
    image:
      "/v.jpeg",
  },
  {
    slug: "controle-qualite",
    icon: ShieldCheck,
    title: "Vérification & Contrôle Qualité",
    short: "Inspection d'usine et rapport sous 24 h.",
    intro:
      "Nous visitons physiquement les usines et contrôlons la marchandise avant le paiement final, pour supprimer le risque de mauvaise surprise à l'arrivée.",
    features: [
      "Visite physique de l'usine en Chine 🇨🇳",
      "Audit de conformité et vérification des licences",
      "Contrôle qualité complet avant expédition",
      "Rapport photo & vidéo sous 24 heures",
    ],
    image:
      "/global.jpeg",
  },
  {
    slug: "shipping",
    icon: Ship,
    title: "Shipping & Logistique",
    short: "Fret maritime, aérien, vrac et dédouanement.",
    intro:
      "Nous coordonnons l'ensemble de vos expéditions internationales, du choix du mode de transport jusqu'à la livraison finale à votre entrepôt.",
    features: [
      "Fret maritime : LCL (groupage) et FCL (conteneur complet)",
      "Fret aérien express",
      "Bulk carrier (vrac)",
      "Dédouanement et livraison finale à votre entrepôt",
    ],
    image:
      "/lo.jpeg",
  },
  {
    slug: "visa-hotel",
    icon: Plane,
    title: "Assistance Visa & Réservation d'Hôtel",
    short: "Organisation complète de vos déplacements en Chine.",
    intro:
      "Vous souhaitez venir vous-même en Chine rencontrer vos fournisseurs ? Nous organisons votre séjour de A à Z.",
    features: [
      "Assistance visa Chine 🇨🇳",
      "Réservation hôtel et transport",
      "Interprète professionnel francophone",
      "Accompagnement aux usines et marchés",
    ],
    image:
      "/team/fondateur-showroom-auto.jpeg",
  },
  {
    slug: "paiement-fournisseur",
    icon: CreditCard,
    title: "Paiement Fournisseur",
    short: "Transferts sécurisés vers la Chine.",
    intro:
      "Nous sécurisons le règlement de vos factures fournisseurs en Chine et à l'international, de la vérification du compte jusqu'à la traçabilité complète.",
    features: [
      "Vérification du compte bénéficiaire",
      "Transfert sécurisé de fonds",
      "Conformité documentaire",
      "Acompte et solde encadrés",
    ],
    image:
      "/paiement2.jpg",
  },
  {
    slug: "consulting",
    icon: Compass,
    title: "Consulting & Accompagnement",
    short: "Expliquez votre projet, nous vous disons comment l'importer.",
    intro:
      "Un échange gratuit et sans engagement pour savoir si votre projet est faisable, à quel prix et par où commencer.",
    features: [
      "Analyse de faisabilité de votre projet",
      "Budget, délais et risques expliqués simplement",
      "Plan d'action clair pour démarrer",
      "Réponse sous 24 h, sans engagement",
    ],
    image: "/team/fondateur-voiture-blanche.jpeg",
    href: "/consulting",
    cta: "Réserver un échange gratuit",
  },
];