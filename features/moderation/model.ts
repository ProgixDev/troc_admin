import type { ListingKind, Submission, SubmissionStatus } from "@/domain";
import type { SelectOption } from "@/components/ui/select";

export { rejectionReasons as REJECTION_REASONS } from "./api";

/** The signed-in moderator — stamped on every decision. */
export const MODERATOR_NAME = "Sonia Amrani";

export type SubmissionTab = SubmissionStatus;
export type ModerationSort = "oldest" | "newest" | "flagged";

export interface ModerationFilters {
  query: string;
  kind: ListingKind | "all";
  sort: ModerationSort;
}

export const DEFAULT_MODERATION_TAB: SubmissionTab = "pending";

export const DEFAULT_MODERATION_FILTERS: ModerationFilters = {
  query: "",
  kind: "all",
  sort: "oldest",
};

export const MODERATION_KIND_OPTIONS: SelectOption[] = [
  { value: "all", label: "Services et objets" },
  { value: "service", label: "Services" },
  { value: "object", label: "Objets" },
];

export const MODERATION_SORT_OPTIONS: SelectOption[] = [
  { value: "oldest", label: "Les plus anciennes" },
  { value: "newest", label: "Les plus récentes" },
  { value: "flagged", label: "Points relevés" },
];

export interface SubmissionCounts {
  pending: number;
  approved: number;
  rejected: number;
}

export function countSubmissionsByStatus(submissions: Submission[]): SubmissionCounts {
  return {
    pending: submissions.filter((row) => row.status === "pending").length,
    approved: submissions.filter((row) => row.status === "approved").length,
    rejected: submissions.filter((row) => row.status === "rejected").length,
  };
}

export function averageWaitHours(submissions: Submission[]): number {
  const pending = submissions.filter((row) => row.status === "pending");
  if (pending.length === 0) return 0;
  return Math.round(pending.reduce((sum, row) => sum + row.waitedHours, 0) / pending.length);
}

/** Tab + kind + free-text filtering, then sort by the selected strategy. */
export function selectSubmissions(
  submissions: Submission[],
  tab: SubmissionTab,
  filters: ModerationFilters,
): Submission[] {
  const query = filters.query.trim().toLowerCase();
  const list = submissions.filter((row) => {
    const matchesTab = row.status === tab;
    const matchesKind = filters.kind === "all" || row.kind === filters.kind;
    const matchesQuery =
      !query ||
      row.title.toLowerCase().includes(query) ||
      row.author.toLowerCase().includes(query) ||
      row.city.toLowerCase().includes(query) ||
      row.category.toLowerCase().includes(query);
    return matchesTab && matchesKind && matchesQuery;
  });

  return [...list].sort((a, b) => {
    if (filters.sort === "flagged") return (b.flags?.length ?? 0) - (a.flags?.length ?? 0);
    if (filters.sort === "newest") return a.waitedHours - b.waitedHours;
    return b.waitedHours - a.waitedHours;
  });
}

/** Human-readable queue wait, e.g. `à l'instant`, `depuis 4 h`, `depuis 3 j`. */
export function formatWaitDuration(hours: number): string {
  if (hours < 1) return "à l'instant";
  if (hours < 24) return `depuis ${hours} h`;
  return `depuis ${Math.round(hours / 24)} j`;
}
