import { Repeat2, ScrollText, TrendingUp, Users, type LucideIcon } from "lucide-react";

import type { Kpi } from "@/domain";
import type { SelectOption } from "@/components/ui/select";

/** Icon shown on each KPI card, keyed by the KPI id. */
export const KPI_ICONS: Record<Kpi["id"], LucideIcon> = {
  users: Users,
  listings: ScrollText,
  conversion: TrendingUp,
  trades: Repeat2,
};

export const OVERVIEW_PERIODS: SelectOption[] = [
  { value: "30d", label: "30 derniers jours" },
  { value: "90d", label: "90 derniers jours" },
  { value: "12m", label: "12 derniers mois" },
];

export const DEFAULT_OVERVIEW_PERIOD = "30d";

import type { QueueCounts } from "@/domain";

/** "What needs a human decision" shortcuts on the overview — values come
 *  from the live `admin_dashboard().queues` counts. */
export interface ModerationQueueLink {
  label: string;
  value: number;
  tone: string;
  href: string;
}

export function moderationQueueLinks(q?: QueueCounts): ModerationQueueLink[] {
  return [
    { label: "Annonces à valider", value: q?.pendingListings ?? 0, tone: "text-warning", href: "/moderation" },
    { label: "Litiges ouverts", value: q?.openDisputes ?? 0, tone: "text-negative", href: "/disputes" },
    { label: "Annonces signalées", value: q?.reportedListings ?? 0, tone: "text-warning", href: "/listings" },
    { label: "Profils à valider", value: q?.pendingProfiles ?? 0, tone: "text-navy", href: "/users" },
  ];
}
