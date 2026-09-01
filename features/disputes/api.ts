import { supabase } from "@/lib/supabase/client";
import type { Dispute, DisputeStatus } from "@/domain";

export const disputesApi = {
  list: async (): Promise<Dispute[]> => {
    const { data, error } = await supabase.rpc("admin_disputes");
    if (error) throw error;
    return (data as unknown as Dispute[]) ?? [];
  },

  setStatus: async (id: string, status: DisputeStatus): Promise<void> => {
    const resolved = status === "resolved" || status === "dismissed";
    const { data: auth } = await supabase.auth.getUser();
    const { error } = await supabase
      .from("disputes")
      .update({
        status,
        resolved_at: resolved ? new Date().toISOString() : null,
        resolved_by: resolved ? (auth.user?.id ?? null) : null,
      })
      .eq("id", id);
    if (error) throw error;
  },
};
