export type UserStatus = "active" | "pending" | "suspended";
export type UserPlan = "freemium" | "premium";
export type ListingStatus = "active" | "pending" | "suspended" | "traded" | "rejected";
export type ListingKind = "service" | "object";
export type DisputeStatus = "open" | "reviewing" | "resolved" | "dismissed";
export type DisputeSeverity = "low" | "medium" | "high";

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

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  city: string;
  plan: UserPlan;
  status: UserStatus;
  listings: number;
  trades: number;
  rating: number;
  reports: number;
  joinedAt: string;
}

export interface Listing {
  id: string;
  title: string;
  kind: ListingKind;
  category: string;
  author: string;
  city: string;
  status: ListingStatus;
  reports: number;
  views: number;
  createdAt: string;
  /** Set when the submission was refused during moderation. */
  rejectionReason?: string;
}

export type SubmissionStatus = "pending" | "approved" | "rejected";

/**
 * An annonce sent from the mobile app, waiting for a human decision before it
 * goes live in search. Approving publishes it; refusing sends the motif back to
 * the member so they can correct and repost.
 */
export interface Submission {
  id: string;
  title: string;
  kind: ListingKind;
  category: string;
  subCategory: string;
  author: string;
  authorPlan: UserPlan;
  authorTrades: number;
  authorRating: number;
  city: string;
  description: string;
  /** What the member wants in exchange — the other half of the troc. */
  wants: string;
  photos: number;
  submittedAt: string;
  /** Hours spent in the queue; stored, not computed, so SSR and client agree. */
  waitedHours: number;
  status: SubmissionStatus;
  rejectionReason?: string;
  rejectionDetail?: string;
  moderatedBy?: string;
  /** Heuristics raised by the automatic pre-check, shown as review hints. */
  flags?: string[];
}

export interface RejectionReason {
  id: string;
  label: string;
  hint: string;
}

export interface DisputeMessage {
  id: string;
  author: string;
  self: boolean;
  body: string;
  at: string;
}

export interface Dispute {
  id: string;
  reference: string;
  reporter: string;
  reported: string;
  listingTitle: string;
  listingCategory: string;
  listingCity: string;
  reason: string;
  severity: DisputeSeverity;
  status: DisputeStatus;
  openedAt: string;
  thread: DisputeMessage[];
}

export interface Category {
  id: string;
  label: string;
  kind: ListingKind;
  options: number;
  listings: number;
  active: boolean;
}

export interface PricingPlan {
  id: "monthly" | "annual";
  label: string;
  price: number;
  period: string;
  subscribers: number;
  trialDays: number;
  freeListings: number;
  active: boolean;
}
