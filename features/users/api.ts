import { supabase } from "@/lib/supabase/client";
import type { AdminUser } from "@/domain";

export const usersApi = {
  list: async (): Promise<AdminUser[]> => {
    const { data, error } = await supabase.rpc("admin_users");
    if (error) throw error;
    return (data as unknown as AdminUser[]) ?? [];
  },

  setStatus: async (id: string, status: AdminUser["status"]): Promise<void> => {
    const { error } = await supabase.from("profiles").update({ status }).eq("id", id);
    if (error) throw error;
  },

  /**
   * Removes the profile row (their listings, proposals and ratings cascade).
   * The underlying `auth.users` record is left for a service-role cleanup —
   * the anon key cannot delete auth users.
   */
  remove: async (id: string): Promise<void> => {
    const { error } = await supabase.from("profiles").delete().eq("id", id);
    if (error) throw error;
  },
};
