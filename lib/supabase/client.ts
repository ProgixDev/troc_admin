import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "./database.types";

type BrowserClient = ReturnType<typeof createBrowserClient<Database>>;

let client: BrowserClient | undefined;

/**
 * Browser-side Supabase client. The feature `api.ts` modules and the client
 * hooks talk to this; Row Level Security on the project is what actually
 * gates every read and write to the signed-in admin.
 *
 * Built lazily and memoised: `createBrowserClient` throws synchronously when
 * `NEXT_PUBLIC_SUPABASE_URL` is missing, so constructing it at module scope
 * would crash `next build`'s page-data collection whenever the env vars
 * aren't present in the build environment.
 */
export function createClient(): BrowserClient {
  return (client ??= createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  ));
}

/**
 * Shared browser client. A `Proxy` so that merely importing this module
 * never touches the Supabase env vars — the real client is created on first
 * property access (in the browser / at request time), never during the
 * build's static analysis.
 */
export const supabase: BrowserClient = new Proxy({} as BrowserClient, {
  get(_target, prop) {
    const real = createClient();
    const value = Reflect.get(real, prop) as unknown;
    return typeof value === "function" ? value.bind(real) : value;
  },
});
