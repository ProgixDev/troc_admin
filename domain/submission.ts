import type { ListingKind, SubmissionStatus, UserPlan } from "./common";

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
  /** Bucket-prefixed `listing-photos` storage paths, in display order. */
  photos: string[];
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
