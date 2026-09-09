import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

/**
 * Service-role client — bypasses RLS entirely. `server-only` makes any
 * accidental import from client code a build error instead of a leaked key.
 * Only `app/api/admin/invite/route.ts` uses this today: it needs
 * `auth.admin.inviteUserByEmail`, which the anon/browser client can't call.
 */
export function createAdminClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
