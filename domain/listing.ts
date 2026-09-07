import type { ListingKind, ListingStatus } from "./common";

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
  description: string;
  /** Bucket-prefixed `listing-photos` storage paths, in display order. */
  photos: string[];
}
