import type { Dispute, DisputeSeverity, DisputeStatus } from "@/domain";
import type { SelectOption } from "@/components/ui/select";
import type { ToastTone } from "@/components/ui/toast";

export type DisputeAction = "warn" | "suspend" | "dismiss";

/** Effect of each moderator decision on a dispute: new status + toast copy. */
export const DISPUTE_ACTION_OUTCOMES: Record<
  DisputeAction,
  { status: DisputeStatus; title: string; tone: Extract<ToastTone, "success" | "warning"> }
> = {
  warn: { status: "reviewing", title: "Avertissement envoyé", tone: "warning" },
  suspend: { status: "resolved", title: "Compte suspendu", tone: "warning" },
  dismiss: { status: "dismissed", title: "Signalement classé", tone: "success" },
};

export interface DisputeFilters {
  query: string;
  status: DisputeStatus | "all";
  severity: DisputeSeverity | "all";
}

export const DEFAULT_DISPUTE_FILTERS: DisputeFilters = {
  query: "",
  status: "all",
  severity: "all",
};

export const DISPUTE_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tous les statuts" },
  { value: "open", label: "Ouverts" },
  { value: "reviewing", label: "En cours" },
  { value: "resolved", label: "Résolus" },
  { value: "dismissed", label: "Classés" },
];

export const DISPUTE_SEVERITY_OPTIONS: SelectOption[] = [
  { value: "all", label: "Toutes gravités" },
  { value: "high", label: "Élevée" },
  { value: "medium", label: "Moyenne" },
  { value: "low", label: "Faible" },
];

export const SEVERITY_RANK: Record<DisputeSeverity, number> = { high: 3, medium: 2, low: 1 };

export function filterDisputes(disputes: Dispute[], filters: DisputeFilters): Dispute[] {
  const query = filters.query.trim().toLowerCase();
  return disputes.filter((dispute) => {
    const matchesQuery =
      !query ||
      dispute.reference.toLowerCase().includes(query) ||
      dispute.reason.toLowerCase().includes(query) ||
      dispute.reporter.toLowerCase().includes(query) ||
      dispute.reported.toLowerCase().includes(query) ||
      dispute.listingTitle.toLowerCase().includes(query);
    const matchesStatus = filters.status === "all" || dispute.status === filters.status;
    const matchesSeverity = filters.severity === "all" || dispute.severity === filters.severity;
    return matchesQuery && matchesStatus && matchesSeverity;
  });
}

export function countDisputes(disputes: Dispute[], status: DisputeStatus): number {
  return disputes.filter((dispute) => dispute.status === status).length;
}
