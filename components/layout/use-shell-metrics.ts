"use client";

import { useAsyncResource } from "@/lib/hooks/use-async-resource";
import type { Kpi, QueueCounts } from "@/domain";
import { dashboardApi } from "@/features/dashboard/api";

/**
 * Live numbers the shell needs on every route: the "what needs a human"
 * counts that ride on the sidebar / bottom-nav items as a badge, and the
 * real Premium-conversion figure for the sidebar footer card.
 *
 * All of it comes from the same `admin_dashboard()` round-trip the overview
 * page uses — `dashboardApi` de-dupes the in-flight call, so mounting the
 * shell next to the overview costs one request, not two.
 */
const QUEUE_BY_HREF: Record<string, keyof QueueCounts> = {
  "/moderation": "pendingListings",
  "/disputes": "openDisputes",
  "/listings": "reportedListings",
  "/users": "pendingProfiles",
};

export interface ShellMetrics {
  /** Count to show on a nav item, or `undefined` when there is nothing to flag. */
  badgeFor: (href: string) => number | undefined;
  /** The raw "what needs a human" counts, or `null` while loading. */
  queues: QueueCounts | null;
  /** Premium conversion rate as a percentage (e.g. `23.8`), or `null` while loading. */
  conversionRate: number | null;
  /** Active paying subscribers. */
  subscribers: number | null;
  /** Total registered accounts. */
  accounts: number | null;
  loading: boolean;
}

export function useShellMetrics(): ShellMetrics {
  const queues = useAsyncResource(dashboardApi.queues, []);
  const kpis = useAsyncResource(dashboardApi.kpis, []);
  const finance = useAsyncResource(dashboardApi.finance, []);

  const badgeFor = (href: string): number | undefined => {
    const key = QUEUE_BY_HREF[href];
    if (!key || !queues.data) return undefined;
    const count = queues.data[key];
    return count > 0 ? count : undefined;
  };

  const kpiList = (kpis.data ?? []) as Kpi[];
  const conversionKpi = kpiList.find((k) => k.id === "conversion") ?? null;
  const usersKpi = kpiList.find((k) => k.id === "users") ?? null;

  return {
    badgeFor,
    queues: (queues.data as QueueCounts | undefined) ?? null,
    conversionRate: conversionKpi ? conversionKpi.value : null,
    subscribers: finance.data ? finance.data.activeSubscribers : null,
    accounts: usersKpi ? usersKpi.value : null,
    loading: queues.loading || kpis.loading || finance.loading,
  };
}
