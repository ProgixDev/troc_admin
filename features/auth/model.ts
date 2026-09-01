import type { Enums } from "@/lib/supabase/database.types";

export type AdminRole = Enums<"admin_role">;

/** The signed-in back-office user, resolved from `auth.users` + `admins`. */
export interface AdminAccount {
  name: string;
  email: string;
  role: AdminRole;
}

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  "super-admin": "Super-admin",
  moderator: "Modérateur",
  analyst: "Analyste",
};
