"use client";

import * as React from "react";

import { useAsyncResource } from "@/lib/hooks/use-async-resource";
import { dashboardApi } from "./api";
import { DEFAULT_OVERVIEW_PERIOD } from "./model";

/**
 * Orchestrates the four overview resources and the period selector. The KPI /
 * conversion / trades series re-load when the period changes; the activity feed
 * is period-independent.
 */
export function useDashboard() {
  const [period, setPeriod] = React.useState(DEFAULT_OVERVIEW_PERIOD);

  const kpis = useAsyncResource(dashboardApi.kpis, [period]);
  const conversions = useAsyncResource(dashboardApi.conversions, [period]);
  const trades = useAsyncResource(dashboardApi.tradesByCategory, [period]);
  const activity = useAsyncResource(dashboardApi.activity, []);
  const queues = useAsyncResource(dashboardApi.queues, []);

  return { period, setPeriod, kpis, conversions, trades, activity, queues };
}
