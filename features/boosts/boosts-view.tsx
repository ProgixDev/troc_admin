"use client";

import { Rocket, Timer, TrendingUp, Zap } from "lucide-react";

import { formatNumber, formatPrice } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { DataTable } from "@/components/data-table";
import { StatusPill } from "@/components/ui/status-pill";
import { boostColumns } from "./components/boost-columns";
import { BoostPackageCard, BoostPackageCardSkeleton } from "./components/boost-package-card";
import { useBoosts } from "./use-boosts";

export function BoostsView() {
  const { loading, packages, boosts, stats, savePackage } = useBoosts();

  const statCards = [
    { label: "Boosts actifs", value: stats.activeBoosts, icon: Zap, format: "count" as const },
    { label: "Achats (30 jours)", value: stats.last30Count, icon: Timer, format: "count" as const },
    { label: "Total achats", value: stats.totalBoosts, icon: Rocket, format: "count" as const },
    { label: "Revenu boosts", value: stats.revenueTotal, icon: TrendingUp, format: "price" as const },
  ];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Boosts"
        description="Mise en avant payante d'une annonce (achat ponctuel via RevenueCat). Les tarifs ci-dessous sont appliqués immédiatement dans l'app."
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
          {statCards.map((stat) => (
            <div key={stat.label} className="card flex items-center gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken text-navy">
                <stat.icon strokeWidth={1.6} className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                  {stat.label}
                </p>
                <p className="num mt-1.5 text-[24px] font-semibold leading-none text-ink">
                  {stat.format === "price" ? formatPrice(stat.value) : formatNumber(stat.value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SkeletonSwap>

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <BoostPackageCardSkeleton />
            <BoostPackageCardSkeleton />
            <BoostPackageCardSkeleton />
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {packages.map((pkg) => (
            <BoostPackageCard key={pkg.id} pkg={pkg} onSave={savePackage} />
          ))}
        </div>
      </SkeletonSwap>

      <section className="card p-5 sm:p-6">
        <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
          Historique des boosts
        </h2>
        <p className="mt-1 text-[13px] text-muted">
          Les 200 derniers achats, actifs ou expirés.
        </p>

        <DataTable
          data={boosts}
          columns={boostColumns}
          loading={loading}
          rowKey={(row) => row.id}
          emptyLabel="Aucun boost acheté pour le moment."
          mobileCard={(row) => (
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium text-ink">{row.listingTitle}</p>
                <p className="truncate text-[12px] text-muted">
                  {row.userName || row.userEmail} · {row.packageLabel}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="num font-semibold text-ink">{formatPrice(row.amount)}</span>
                <StatusPill status={row.status} />
              </div>
            </div>
          )}
        />
      </section>
    </div>
  );
}
