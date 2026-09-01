/**
 * Application configuration — the single place for values that are not code:
 * storage keys and pagination sizes. Data now comes from Supabase (see
 * `lib/supabase/*` and each `features/<f>/api.ts`).
 */
export const APP_CONFIG = {
  app: {
    name: "Troc Travail",
    productLabel: "Back-office",
  },
  storageKeys: {
    /** Persisted sidebar collapse preference (`"1"` / `"0"`). */
    sidebarCollapsed: "troc-admin:sidebar-collapsed",
  },
  pagination: {
    defaultPageSize: 8,
    disputesPageSize: 6,
  },
} as const;
