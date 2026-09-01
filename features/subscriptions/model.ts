import type { PricingPlan } from "@/domain";

/** Monthly recurring revenue: monthly plans at face value, annual amortised over 12. */
export function computeMrr(plans: PricingPlan[]): number {
  const monthly = plans.find((plan) => plan.id === "monthly");
  const annual = plans.find((plan) => plan.id === "annual");
  return (
    (monthly ? monthly.price * monthly.subscribers : 0) +
    (annual ? (annual.price / 12) * annual.subscribers : 0)
  );
}

export function totalSubscribers(plans: PricingPlan[]): number {
  return plans.reduce((sum, plan) => sum + plan.subscribers, 0);
}
