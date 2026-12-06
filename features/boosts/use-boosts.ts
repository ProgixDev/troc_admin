"use client";

import * as React from "react";

import type { BoostPackage, BoostStats, ListingBoost } from "@/domain";
import { useAsyncResource } from "@/lib/hooks/use-async-resource";
import { useToast } from "@/components/ui/toast";
import { boostsApi } from "./api";

const EMPTY_STATS: BoostStats = {
  activeBoosts: 0,
  totalBoosts: 0,
  last30Count: 0,
  revenueTotal: 0,
};

export function useBoosts() {
  const resource = useAsyncResource(boostsApi.load, []);
  const { toast } = useToast();
  const [packages, setPackages] = React.useState<BoostPackage[]>([]);

  React.useEffect(() => {
    if (resource.data) setPackages(resource.data.packages);
  }, [resource.data]);

  const savePackage = React.useCallback(
    async (next: BoostPackage) => {
      const previous = packages.find((pkg) => pkg.id === next.id);
      setPackages((prev) => prev.map((pkg) => (pkg.id === next.id ? next : pkg)));
      try {
        await boostsApi.savePackage(next);
        toast({
          title: `Pack "${next.label}" mis à jour`,
          description: `${next.price.toFixed(2)} € · ${next.durationHours} h`,
        });
      } catch {
        if (previous) {
          setPackages((prev) => prev.map((pkg) => (pkg.id === next.id ? previous : pkg)));
        }
        toast({ title: "Enregistrement impossible", description: next.label, tone: "warning" });
      }
    },
    [packages, toast],
  );

  const boosts: ListingBoost[] = resource.data?.boosts ?? [];

  return {
    loading: resource.loading,
    packages,
    boosts,
    stats: resource.data?.stats ?? EMPTY_STATS,
    savePackage,
  };
}
