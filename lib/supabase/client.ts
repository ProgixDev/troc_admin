import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "./database.types";

/**
 * Browser-side Supabase client. The feature `api.ts` modules and the client
 * hooks talk to this; Row Level Security on the project is what actually
 * gates every read and write to the signed-in admin.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

/** Shared singleton — the browser only ever needs one. */
export const supabase = createClient();
