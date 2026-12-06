export interface BoostPackage {
  id: string;
  label: string;
  durationHours: number;
  price: number;
  currency: string;
  active: boolean;
  position: number;
}

export type BoostStatus = "active" | "expired";

export interface ListingBoost {
  id: string;
  listingId: string;
  listingTitle: string;
  userName: string;
  userEmail: string;
  packageId: string | null;
  packageLabel: string;
  amount: number;
  currency: string;
  startsAt: string;
  expiresAt: string;
  status: BoostStatus;
}

export interface BoostStats {
  activeBoosts: number;
  totalBoosts: number;
  last30Count: number;
  revenueTotal: number;
}
