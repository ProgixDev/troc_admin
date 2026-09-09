"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { buildCsv, downloadCsv } from "@/lib/utils/csv";
import { ActivityFeed, ActivityFeedSkeleton } from "./components/activity-feed";
import { ChartCard, ChartCardSkeleton, ChartLegendDot } from "./components/chart-card";
import { ConversionsChart } from "./components/conversions-chart";
import { KpiCard, KpiCardSkeleton } from "./components/kpi-card";
import { TradesChart } from "./components/trades-chart";
import { KPI_ICONS, moderationQueueLinks, OVERVIEW_PERIODS } from "./model";
import { useDashboard } from "./use-dashboard";

export function DashboardView() {
  const { period, setPeriod, kpis, conversions, trades, activity, queues } =
    useDashboard();
  const conversionKpi = (kpis.data ?? []).find((k) => k.id === "conversion");

  const exportCsv = () => {
    const periodLabel =
      OVERVIEW_PERIODS.find((option) => option.value === period)?.label ?? period;
    const csv = buildCsv([
      {
        title: `Indicateurs — ${periodLabel}`,
        columns: ["Indicateur", "Valeur", "Variation"],
        rows: (kpis.data ?? []).map((kpi) => [
          kpi.label,
          kpi.format === "percent" ? `${kpi.value}%` : kpi.value,
          `${kpi.delta >= 0 ? "+" : ""}${kpi.delta}%`,
        ]),
      },
      {
        title: "Conversion Freemium → Premium",
        columns: ["Mois", "Freemium", "Premium", "Taux de conversion"],
        rows: (conversions.data ?? []).map((point) => [
          point.month,
          point.freemium,
          point.premium,
          `${point.rate}%`,
        ]),
      },
      {
        title: "Trocs par catégorie",
        columns: ["Catégorie", "Type", "Trocs"],
        rows: (trades.data ?? []).map((row) => [row.category, row.kind, row.trades]),
      },
    ]);
    downloadCsv(`troc-travail-vue-ensemble-${period}.csv`, csv);
  };

  return (
    <div className="space-y-6 pb-4 sm:space-y-7">
      <PageHeader
        title="Vue d'ensemble"
        description="Santé de la plateforme : acquisition, conversion Premium et volume de trocs finalisés."
        actions={
          <>
            <Select
              value={period}
              onValueChange={setPeriod}
              options={OVERVIEW_PERIODS}
              ariaLabel="Période"
              className="w-[190px]"
            />
            <Button variant="primary" onClick={exportCsv} disabled={kpis.loading}>
              <Download strokeWidth={1.6} />
              <span className="hidden sm:inline">Exporter</span>
            </Button>
          </>
        }
      />

      <SkeletonSwap
        loading={kpis.loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {(kpis.data ?? []).map((kpi, index) => (
            <KpiCard key={kpi.id} kpi={kpi} icon={KPI_ICONS[kpi.id]} index={index} />
          ))}
        </div>
      </SkeletonSwap>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SkeletonSwap
          className="xl:col-span-2"
          loading={conversions.loading}
          skeleton={<ChartCardSkeleton />}
        >
          <div>
            <ChartCard
              title="Conversion Freemium → Premium"
              description="Comptes actifs et abonnés payants, mois par mois."
              legend={
                <>
                  <ChartLegendDot color="rgb(44 90 160)" label="Freemium" />
                  <ChartLegendDot color="rgb(255 107 53)" label="Premium" />
                  {conversionKpi && (
                    <span
                      className={`num ml-auto hidden rounded-full px-2.5 py-1 text-[12px] font-medium sm:inline ${
                        conversionKpi.delta >= 0
                          ? "bg-positive/[0.09] text-positive"
                          : "bg-negative/[0.08] text-negative"
                      }`}
                    >
                      {conversionKpi.delta >= 0 ? "+" : ""}
                      {conversionKpi.delta.toLocaleString("fr-FR")} pts
                    </span>
                  )}
                </>
              }
            >
              <ConversionsChart data={conversions.data ?? []} />
            </ChartCard>
          </div>
        </SkeletonSwap>

        <SkeletonSwap loading={trades.loading} skeleton={<ChartCardSkeleton />}>
          <div>
            <ChartCard
              title="Trocs par catégorie"
              description="Échanges finalisés sur la période."
              legend={
                <>
                  <ChartLegendDot color="rgb(44 90 160 / 0.55)" label="Services" />
                  <ChartLegendDot color="rgb(255 107 53 / 0.5)" label="Objets" />
                </>
              }
            >
              <TradesChart data={trades.data ?? []} />
            </ChartCard>
          </div>
        </SkeletonSwap>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
        <div className="card p-5 sm:p-6 xl:col-span-2">
          <header className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
                Activité récente
              </h2>
              <p className="mt-1 text-[13px] text-muted">Les derniers événements de la plateforme.</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/listings">
                Tout voir
                <ArrowRight strokeWidth={1.6} />
              </Link>
            </Button>
          </header>

          <div className="mt-4">
            <SkeletonSwap loading={activity.loading} skeleton={<ActivityFeedSkeleton />}>
              <ActivityFeed events={activity.data ?? []} />
            </SkeletonSwap>
          </div>
        </div>

        <div className="card flex flex-col p-5 sm:p-6">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
            File de modération
          </h2>
          <p className="mt-1 text-[13px] text-muted">Ce qui attend une décision humaine.</p>

          <SkeletonSwap
            className="mt-5 flex-1"
            loading={queues.loading}
            skeleton={
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <SkeletonShimmer key={index} className="h-[62px] rounded-2xl" />
                ))}
              </div>
            }
          >
            <div className="space-y-3">
              {moderationQueueLinks(queues.data ?? undefined).map((row) => (
                <Link
                  key={row.label}
                  href={row.href}
                  className="focus-ring group flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-panel p-4 transition-colors duration-150 hover:bg-sunken"
                >
                  <span className="text-[13.5px] font-medium text-ink">{row.label}</span>
                  <span className="flex items-center gap-2">
                    <span className={`num text-[20px] font-semibold ${row.tone}`}>{row.value}</span>
                    <ArrowRight
                      strokeWidth={1.6}
                      className="size-4 text-faint transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-navy"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </SkeletonSwap>
        </div>
      </div>
    </div>
  );
}
