import type { UserPlan, UserStatus } from "./common";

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
