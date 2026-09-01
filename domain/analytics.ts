import type { ListingKind } from "./common";

export interface Kpi {
  id: "users" | "listings" | "conversion" | "trades";
  label: string;
  value: number;
  /** "count" renders raw, "percent" appends a French-formatted %. */
  format: "count" | "percent";
  delta: number;
  caption: string;
  series: number[];
}

export interface ConversionPoint {
  month: string;
  freemium: number;
  premium: number;
  rate: number;
}

export interface CategoryVolume {
  category: string;
  trades: number;
  kind: ListingKind;
}

export interface ActivityEvent {
  id: string;
  kind: "signup" | "listing" | "trade" | "report" | "upgrade";
  title: string;
  meta: string;
  at: string;
}

/** Live counts behind the overview's "what needs a human" shortcuts. */
export interface QueueCounts {
  pendingListings: number;
  openDisputes: number;
  reportedListings: number;
  pendingProfiles: number;
}

/** Real revenue figures, computed from `subscriptions` + `payments`. */
export interface Finance {
  mrr: number;
  activeSubscribers: number;
  revenueTotal: number;
  currency: string;
  byPlan: { planId: string; label: string; price: number; subscribers: number }[];
}
