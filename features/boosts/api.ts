import { supabase } from "@/lib/supabase/client";
import type { BoostPackage, BoostStats, ListingBoost } from "@/domain";

interface AdminBoostsPayload {
  packages: BoostPackage[];
  boosts: ListingBoost[];
  stats: BoostStats;
}

export const boostsApi = {
  load: async (): Promise<AdminBoostsPayload> => {
    const { data, error } = await supabase.rpc("admin_boosts");
    if (error) throw error;
    return data as unknown as AdminBoostsPayload;
  },

  savePackage: async (pkg: BoostPackage): Promise<void> => {
    const { error } = await supabase
      .from("boost_packages")
      .update({
        label: pkg.label,
        price: pkg.price,
        duration_hours: pkg.durationHours,
        active: pkg.active,
      })
      .eq("id", pkg.id);
    if (error) throw error;
  },
};
