import {
  BadgeCheck,
  FolderTree,
  LayoutGrid,
  ScrollText,
  Settings,
  ShieldAlert,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Rendered as the pulsing count on the sidebar item. */
  badge?: number;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Vue d'ensemble", icon: LayoutGrid },
  { href: "/users", label: "Utilisateurs", icon: Users },
  { href: "/listings", label: "Annonces", icon: ScrollText },
  { href: "/moderation", label: "Validation", icon: BadgeCheck, badge: 6 },
  { href: "/categories", label: "Catégories", icon: FolderTree },
  { href: "/disputes", label: "Litiges", icon: ShieldAlert, badge: 3 },
  { href: "/subscriptions", label: "Abonnements", icon: Wallet },
  { href: "/settings", label: "Réglages", icon: Settings },
];

export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Vue d'ensemble",
    description: "Santé de la plateforme sur les 30 derniers jours.",
  },
  "/users": {
    title: "Utilisateurs",
    description: "Comptes, abonnements et modération des profils.",
  },
  "/listings": {
    title: "Annonces",
    description: "Services et objets publiés, signalements et suspensions.",
  },
  "/moderation": {
    title: "Validation des annonces",
    description: "Annonces reçues depuis l'application mobile, à accepter ou refuser avec un motif.",
  },
  "/categories": {
    title: "Catégories",
    description: "Référentiel partagé par l'onboarding, la publication et la recherche.",
  },
  "/disputes": {
    title: "Litiges",
    description: "Signalements ouverts et historique des conversations.",
  },
  "/subscriptions": {
    title: "Abonnements",
    description: "Tarification Freemium → Premium, modifiable sans mise à jour de l'app.",
  },
  "/settings": {
    title: "Réglages",
    description: "Préférences de l'espace d'administration.",
  },
};
