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
