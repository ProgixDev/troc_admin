import { supabase } from "@/lib/supabase/client";
import type { TablesUpdate } from "@/lib/supabase/database.types";
import type { Listing } from "@/domain";

export const listingsApi = {
  list: async (): Promise<Listing[]> => {
    const { data, error } = await supabase.rpc("admin_listings");
    if (error) throw error;
    return (data as unknown as Listing[]) ?? [];
  },

  setStatus: async (id: string, status: Listing["status"]): Promise<void> => {
    const patch: TablesUpdate<"listings"> = { status };
    if (status === "active") patch.published_at = new Date().toISOString();
    const { error } = await supabase.from("listings").update(patch).eq("id", id);
    if (error) throw error;
  },

  remove: async (id: string): Promise<void> => {
    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (error) throw error;
  },
};
