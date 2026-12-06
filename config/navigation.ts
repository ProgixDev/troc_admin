import {
  Award,
  BadgeCheck,
  CreditCard,
  FolderTree,
  LayoutGrid,
  ScrollText,
  Settings,
  ShieldAlert,
  Users,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Rendered as the pulsing count on the sidebar item. */
  badge?: number;
  /** Breadcrumb / topbar copy for the route. */
  meta: { title: string; description: string };
}

/**
 * Single source of navigation truth — the sidebar, mobile nav, topbar
 * breadcrumb and command palette all derive from this list.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Vue d'ensemble",
    icon: LayoutGrid,
    meta: {
      title: "Vue d'ensemble",
      description: "Santé de la plateforme sur les 30 derniers jours.",
    },
  },
  {
    href: "/users",
    label: "Utilisateurs",
    icon: Users,
    meta: {
      title: "Utilisateurs",
      description: "Comptes, abonnements et modération des profils.",
    },
  },
  {
    href: "/listings",
    label: "Annonces",
    icon: ScrollText,
    meta: {
      title: "Annonces",
      description: "Services et objets publiés, signalements et suspensions.",
    },
  },
  {
    href: "/moderation",
    label: "Validation",
    icon: BadgeCheck,
    meta: {
      title: "Validation des annonces",
      description:
        "Annonces reçues depuis l'application mobile, à accepter ou refuser avec un motif.",
    },
  },
  {
    href: "/categories",
    label: "Catégories",
    icon: FolderTree,
    meta: {
      title: "Catégories",
      description: "Référentiel partagé par l'onboarding, la publication et la recherche.",
    },
  },
  {
    href: "/badges",
    label: "Badges",
    icon: Award,
    meta: {
      title: "Badges",
      description:
        "Distinctions d'accomplissement, créées ici puis attribuées à un membre depuis sa fiche.",
    },
  },
  {
    href: "/disputes",
    label: "Litiges",
    icon: ShieldAlert,
    meta: {
      title: "Litiges",
      description: "Signalements ouverts et historique des conversations.",
    },
  },
  {
    href: "/subscriptions",
    label: "Abonnements",
    icon: Wallet,
    meta: {
      title: "Abonnements",
      description: "Tarification Freemium → Premium, modifiable sans mise à jour de l'app.",
    },
  },
  {
    href: "/boosts",
    label: "Boosts",
    icon: Zap,
    meta: {
      title: "Boosts",
      description: "Mise en avant payante des annonces : tarifs des packs et historique des achats.",
    },
  },
  {
    href: "/payments",
    label: "Paiements",
    icon: CreditCard,
    meta: {
      title: "Paiements",
      description: "Transactions d'abonnement réellement enregistrées par l'application.",
    },
  },
  {
    href: "/settings",
    label: "Réglages",
    icon: Settings,
    meta: {
      title: "Réglages",
      description: "Préférences de l'espace d'administration.",
    },
  },
];

/** Topbar breadcrumb copy for a pathname, falling back to the overview route. */
export function getPageMeta(pathname: string): NavItem["meta"] {
  return (NAV_ITEMS.find((item) => item.href === pathname) ?? NAV_ITEMS[0]).meta;
}
