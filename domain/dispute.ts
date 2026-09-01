import type { DisputeSeverity, DisputeStatus } from "./common";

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
