"use client";

import { CreditCard, TrendingUp, Users } from "lucide-react";

import { formatNumber, formatPrice } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { CountUp } from "@/components/ui/count-up";
import { PricingCard, PricingCardSkeleton } from "./components/pricing-card";
import { useSubscriptions } from "./use-subscriptions";

export function SubscriptionsView() {
  const { loading, plans, mrr, revenueTotal, conversionRate, subscribers, save } =
    useSubscriptions();

  const stats = [
    { label: "Revenu mensuel récurrent", value: mrr, format: "price" as const, icon: CreditCard },
    { label: "Revenu encaissé", value: revenueTotal, format: "price" as const, icon: CreditCard },
    { label: "Abonnés Premium", value: subscribers, format: "count" as const, icon: Users },
    { label: "Taux de conversion", value: conversionRate, format: "percent" as const, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Abonnements"
        description="Tarification Freemium → Premium. Toute modification est appliquée côté application sans nouvelle mise en production."
      />

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonShimmer key={index} className="h-[108px] rounded-2xl" />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card flex items-center gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken text-navy">
                <stat.icon strokeWidth={1.6} className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                  {stat.label}
                </p>
                <p className="num mt-1.5 text-[24px] font-semibold leading-none text-ink">
                  {stat.format === "price" ? (
                    formatPrice(stat.value)
                  ) : (
                    <CountUp value={stat.value} format={stat.format} />
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SkeletonSwap>

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PricingCardSkeleton />
            <PricingCardSkeleton />
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              featured={plan.id === "annual"}
              onSave={save}
            />
          ))}
        </div>
      </SkeletonSwap>

      <section className="card p-5 sm:p-6">
        <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
          Répartition des abonnés
        </h2>
        <p className="mt-1 text-[13px] text-muted">
          Part de chaque formule dans la base Premium.
        </p>

        <SkeletonSwap
          className="mt-5"
          loading={loading}
          skeleton={<SkeletonShimmer className="h-3 w-full rounded-full" />}
        >
          <div className="space-y-4">
            <div className="flex h-3 overflow-hidden rounded-full bg-sunken">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  style={{ width: `${(plan.subscribers / (subscribers || 1)) * 100}%` }}
                  className={`enter-fade h-full transition-[width] duration-500 ease-brand ${
                    plan.id === "monthly" ? "bg-navy" : "bg-orange"
                  }`}
                />
              ))}
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {plans.map((plan) => (
                <li key={plan.id} className="flex items-center gap-2 text-[12.5px] text-muted">
                  <span
                    className={`size-2 rounded-full ${plan.id === "monthly" ? "bg-navy" : "bg-orange"}`}
                  />
                  {plan.label}
                  <span className="num font-semibold text-ink">
                    {formatNumber(plan.subscribers)}
                  </span>
                  <span className="num text-faint">
                    ({Math.round((plan.subscribers / (subscribers || 1)) * 100)} %)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </SkeletonSwap>
      </section>
    </div>
  );
}
