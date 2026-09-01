import type { AdminPayment, PaymentStatus } from "@/domain";
import type { SelectOption } from "@/components/ui/select";

export interface PaymentFilters {
  query: string;
  status: PaymentStatus | "all";
}

export const DEFAULT_PAYMENT_FILTERS: PaymentFilters = {
  query: "",
  status: "all",
};

export const PAYMENT_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tous les statuts" },
  { value: "paid", label: "Encaissés" },
  { value: "pending", label: "En attente" },
  { value: "refunded", label: "Remboursés" },
  { value: "failed", label: "Échoués" },
];

export function filterPayments(
  payments: AdminPayment[],
  filters: PaymentFilters,
): AdminPayment[] {
  const query = filters.query.trim().toLowerCase();
  return payments.filter((p) => {
    const matchesQuery =
      !query ||
      p.user.toLowerCase().includes(query) ||
      p.email.toLowerCase().includes(query) ||
      p.planLabel.toLowerCase().includes(query) ||
      p.reference.toLowerCase().includes(query);
    const matchesStatus =
      filters.status === "all" || p.status === filters.status;
    return matchesQuery && matchesStatus;
  });
}

export function totalCollected(payments: AdminPayment[]): number {
  return payments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + Number(p.amount), 0);
}
