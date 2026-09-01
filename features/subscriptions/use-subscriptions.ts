"use client";

import * as React from "react";

import type { PricingPlan } from "@/domain";
import { formatPrice } from "@/lib/utils";
import { useAsyncResource } from "@/lib/hooks/use-async-resource";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { dashboardApi } from "@/features/dashboard/api";
import { subscriptionsApi } from "./api";
import { computeMrr, totalSubscribers } from "./model";

export function useSubscriptions() {
  const { items: plans, setItems, loading } = useCollectionResource<PricingPlan>(
    subscriptionsApi.list,
  );
  const finance = useAsyncResource(dashboardApi.finance, []);
  const kpis = useAsyncResource(dashboardApi.kpis, []);
  const { toast } = useToast();

  // Prefer the real revenue figures from the dashboard RPC; fall back to a
  // plan-derived MRR until they load.
  const derivedMrr = React.useMemo(() => computeMrr(plans), [plans]);
  const mrr = finance.data?.mrr ?? derivedMrr;
  const revenueTotal = finance.data?.revenueTotal ?? 0;
  const conversionRate =
    kpis.data?.find((k) => k.id === "conversion")?.value ?? 0;
  const subscribers = React.useMemo(() => totalSubscribers(plans), [plans]);

  const save = React.useCallback(
    async (next: PricingPlan) => {
      const previous = plans.find((plan) => plan.id === next.id);
      setItems((prev) => prev.map((plan) => (plan.id === next.id ? next : plan)));
      try {
        await subscriptionsApi.save(next);
        toast({
          title: `Tarif ${next.label.toLowerCase()} mis à jour`,
          description: `${formatPrice(next.price)} / ${next.period} · appliqué immédiatement dans l'app`,
        });
      } catch {
        if (previous) {
          setItems((prev) => prev.map((plan) => (plan.id === next.id ? previous : plan)));
        }
        toast({ title: "Enregistrement impossible", description: next.label, tone: "warning" });
      }
    },
    [plans, setItems, toast],
  );

  return { loading, plans, mrr, revenueTotal, conversionRate, subscribers, save };
}
