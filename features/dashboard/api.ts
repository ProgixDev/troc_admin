import { supabase } from "@/lib/supabase/client";
import type {
  ActivityEvent,
  CategoryVolume,
  ConversionPoint,
  Finance,
  Kpi,
  QueueCounts,
} from "@/domain";

interface DashboardPayload {
  kpis: Kpi[];
  conversions: ConversionPoint[];
  tradesByCategory: CategoryVolume[];
  activity: ActivityEvent[];
  queues: QueueCounts;
  finance: Finance;
}

/**
 * The overview is one `admin_dashboard()` RPC call. The four `use-dashboard`
 * resources each take a slice of it; this memo makes sure the round-trip only
 * happens once per mount.
 */
let inflight: Promise<DashboardPayload> | null = null;

async function fetchDashboard(): Promise<DashboardPayload> {
  const { data, error } = await supabase.rpc("admin_dashboard");
  if (error) throw error;
  return data as unknown as DashboardPayload;
}

function load(): Promise<DashboardPayload> {
  if (!inflight) {
    inflight = fetchDashboard().finally(() => {
      inflight = null;
    });
  }
  return inflight;
}

export const dashboardApi = {
  kpis: () => load().then((d) => d.kpis),
  conversions: () => load().then((d) => d.conversions),
  tradesByCategory: () => load().then((d) => d.tradesByCategory),
  activity: () => load().then((d) => d.activity),
  queues: () => load().then((d) => d.queues),
  finance: () => load().then((d) => d.finance),
};
