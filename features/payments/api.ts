import { supabase } from "@/lib/supabase/client";
import type { AdminPayment, PaymentStatus } from "@/domain";

export const paymentsApi = {
  list: async (): Promise<AdminPayment[]> => {
    const { data, error } = await supabase.rpc("admin_payments");
    if (error) throw error;
    return (data as unknown as AdminPayment[]) ?? [];
  },

  setStatus: async (id: string, status: PaymentStatus): Promise<void> => {
    const { error } = await supabase
      .from("payments")
      .update({
        status,
        paid_at: status === "paid" ? new Date().toISOString() : null,
      })
      .eq("id", id);
    if (error) throw error;
  },
};
