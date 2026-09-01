"use client";

import * as React from "react";

import type { AdminPayment, PaymentStatus } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { paymentsApi } from "./api";
import {
  DEFAULT_PAYMENT_FILTERS,
  filterPayments,
  totalCollected,
  type PaymentFilters,
} from "./model";

export function usePayments() {
  const { items, setItems, loading } = useCollectionResource<AdminPayment>(
    paymentsApi.list,
  );
  const { toast } = useToast();

  const [filters, setFilters] = React.useState<PaymentFilters>(
    DEFAULT_PAYMENT_FILTERS,
  );

  const patchFilters = React.useCallback(
    (patch: Partial<PaymentFilters>) =>
      setFilters((prev) => ({ ...prev, ...patch })),
    [],
  );

  const visible = React.useMemo(
    () => filterPayments(items, filters),
    [items, filters],
  );
  const collected = React.useMemo(() => totalCollected(items), [items]);

  const setStatus = React.useCallback(
    async (payment: AdminPayment, status: PaymentStatus) => {
      const previous = payment.status;
      setItems((prev) =>
        prev.map((row) => (row.id === payment.id ? { ...row, status } : row)),
      );
      try {
        await paymentsApi.setStatus(payment.id, status);
        toast({ title: "Paiement mis à jour", description: `${payment.user} · ${status}` });
      } catch {
        setItems((prev) =>
          prev.map((row) =>
            row.id === payment.id ? { ...row, status: previous } : row,
          ),
        );
        toast({ title: "Action impossible", description: payment.user, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    payments: visible,
    collected,
    currency: items[0]?.currency ?? "EUR",
    count: items.length,
    filters,
    patchFilters,
    setStatus,
  };
}
