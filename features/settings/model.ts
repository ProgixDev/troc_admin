import type { SelectOption } from "@/components/ui/select";

export interface AdminProfile {
  name: string;
  email: string;
  role: string;
}

export interface NotificationPreference {
  id: string;
  label: string;
  hint: string;
  value: boolean;
}

export interface ModerationRules {
  threshold: string;
  retention: string;
  autoSuspend: boolean;
}

export const DEFAULT_ADMIN_PROFILE: AdminProfile = {
  name: "Sonia Amrani",
  email: "sonia.amrani@troctravail.fr",
  role: "super-admin",
};

export const ADMIN_ROLE_OPTIONS: SelectOption[] = [
  { value: "super-admin", label: "Super-admin — accès complet" },
  { value: "moderator", label: "Modérateur — annonces et litiges" },
  { value: "analyst", label: "Analyste — lecture seule" },
];

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreference[] = [
  {
    id: "disputes",
    label: "Nouveau litige",
    hint: "Alerte immédiate dès qu'un membre signale un profil ou une annonce.",
    value: true,
  },
  {
    id: "reports",
    label: "Seuil de signalements atteint",
    hint: "Notification quand une annonce dépasse le seuil de suspension automatique.",
    value: true,
  },
  {
    id: "digest",
    label: "Résumé quotidien",
    hint: "Un e-mail chaque matin avec les indicateurs de la veille.",
    value: false,
  },
];

export const DEFAULT_MODERATION_RULES: ModerationRules = {
  threshold: "3",
  retention: "12",
  autoSuspend: true,
};
