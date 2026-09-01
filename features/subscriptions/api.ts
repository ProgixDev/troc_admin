import { supabase } from "@/lib/supabase/client";
import type { PricingPlan } from "@/domain";

export const subscriptionsApi = {
  list: async (): Promise<PricingPlan[]> => {
    const { data, error } = await supabase.rpc("admin_pricing");
    if (error) throw error;
    return (data as unknown as PricingPlan[]) ?? [];
  },

  save: async (plan: PricingPlan): Promise<void> => {
    const { error } = await supabase
      .from("pricing_plans")
      .update({
        label: plan.label,
        price: plan.price,
        period: plan.period,
        trial_days: plan.trialDays,
        free_listings: plan.freeListings,
        active: plan.active,
      })
      .eq("id", plan.id);
    if (error) throw error;
  },
};
