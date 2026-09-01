"use client";

import * as React from "react";

import type { Dispute } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { disputesApi } from "./api";
import {
  countDisputes,
  DEFAULT_DISPUTE_FILTERS,
  DISPUTE_ACTION_OUTCOMES,
  filterDisputes,
  type DisputeAction,
  type DisputeFilters,
} from "./model";

export function useDisputes() {
  const { items, setItems, loading } = useCollectionResource<Dispute>(disputesApi.list);
  const { toast } = useToast();

  const [filters, setFilters] = React.useState<DisputeFilters>(DEFAULT_DISPUTE_FILTERS);
  const [selected, setSelected] = React.useState<Dispute | null>(null);

  const patchFilters = React.useCallback(
    (patch: Partial<DisputeFilters>) => setFilters((prev) => ({ ...prev, ...patch })),
    [],
  );

  const visibleDisputes = React.useMemo(
    () => filterDisputes(items, filters),
    [items, filters],
  );

  const counters = React.useMemo(
    () => [
      { label: "Ouverts", value: countDisputes(items, "open"), tone: "text-negative" },
      { label: "En cours", value: countDisputes(items, "reviewing"), tone: "text-warning" },
      { label: "Résolus", value: countDisputes(items, "resolved"), tone: "text-positive" },
      { label: "Classés", value: countDisputes(items, "dismissed"), tone: "text-muted" },
    ],
    [items],
  );

  const applyAction = React.useCallback(
    async (dispute: Dispute, action: DisputeAction) => {
      const outcome = DISPUTE_ACTION_OUTCOMES[action];
      setItems((prev) =>
        prev.map((row) => (row.id === dispute.id ? { ...row, status: outcome.status } : row)),
      );
      setSelected(null);
      try {
        await disputesApi.setStatus(dispute.id, outcome.status);
        toast({
          title: outcome.title,
          description: `${dispute.reference} · ${dispute.reported}`,
          tone: outcome.tone,
        });
      } catch {
        setItems((prev) =>
          prev.map((row) => (row.id === dispute.id ? { ...row, status: dispute.status } : row)),
        );
        toast({ title: "Action impossible", description: dispute.reference, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    disputes: visibleDisputes,
    counters,
    filters,
    patchFilters,
    selected,
    setSelected,
    applyAction,
  };
}
