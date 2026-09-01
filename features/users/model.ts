import type { AdminUser, UserPlan, UserStatus } from "@/domain";
import type { SelectOption } from "@/components/ui/select";

export interface UserFilters {
  query: string;
  status: UserStatus | "all";
  plan: UserPlan | "all";
}

export const DEFAULT_USER_FILTERS: UserFilters = {
  query: "",
  status: "all",
  plan: "all",
};

export const USER_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tous les statuts" },
  { value: "active", label: "Actifs" },
  { value: "pending", label: "En attente" },
  { value: "suspended", label: "Suspendus" },
];

export const USER_PLAN_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tous les plans" },
  { value: "premium", label: "Premium" },
  { value: "freemium", label: "Freemium" },
];

/** Free-text (name / email / city) + status + plan filtering. */
export function filterUsers(users: AdminUser[], filters: UserFilters): AdminUser[] {
  const query = filters.query.trim().toLowerCase();
  return users.filter((user) => {
    const matchesQuery =
      !query ||
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.city.toLowerCase().includes(query);
    const matchesStatus = filters.status === "all" || user.status === filters.status;
    const matchesPlan = filters.plan === "all" || user.plan === filters.plan;
    return matchesQuery && matchesStatus && matchesPlan;
  });
}
