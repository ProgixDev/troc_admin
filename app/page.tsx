"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Download, Repeat2, ScrollText, TrendingUp, Users } from "lucide-react";

import {
  fetchActivity,
  fetchConversions,
  fetchKpis,
  fetchTradesByCategory,
} from "@/lib/data";
import { useAsyncData } from "@/lib/use-async-data";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { ActivityFeed, ActivityFeedSkeleton } from "@/components/dashboard/activity-feed";
import { ChartCard, ChartCardSkeleton, ChartLegendDot } from "@/components/dashboard/chart-card";
import { ConversionsChart } from "@/components/dashboard/conversions-chart";
import { KpiCard, KpiCardSkeleton } from "@/components/dashboard/kpi-card";
import { TradesChart } from "@/components/dashboard/trades-chart";

const icons = {
  users: Users,
  listings: ScrollText,
  conversion: TrendingUp,
  trades: Repeat2,
} as const;

const periods = [
  { value: "30d", label: "30 derniers jours" },
  { value: "90d", label: "90 derniers jours" },
  { value: "12m", label: "12 derniers mois" },
];

export default function OverviewPage() {
  const [period, setPeriod] = React.useState("30d");
  const kpis = useAsyncData(fetchKpis, [period]);
  const conversions = useAsyncData(fetchConversions, [period]);
  const trades = useAsyncData(fetchTradesByCategory, [period]);
  const activity = useAsyncData(fetchActivity, []);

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
              options={periods}
              ariaLabel="Période"
              className="w-[190px]"
            />
            <Button variant="primary">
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
            <KpiCard key={kpi.id} kpi={kpi} icon={icons[kpi.id]} index={index} />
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
                  <span className="num ml-auto hidden rounded-full bg-positive/[0.09] px-2.5 py-1 text-[12px] font-medium text-positive sm:inline">
                    +3,2 pts
                  </span>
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
            loading={activity.loading}
            skeleton={
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <SkeletonShimmer key={index} className="h-[62px] rounded-2xl" />
                ))}
              </div>
            }
          >
            <div className="space-y-3">
              {[
                { label: "Annonces à valider", value: "6", tone: "text-warning", href: "/moderation" },
                { label: "Litiges ouverts", value: "3", tone: "text-negative", href: "/disputes" },
                { label: "Annonces signalées", value: "7", tone: "text-warning", href: "/listings" },
                { label: "Profils à valider", value: "3", tone: "text-navy", href: "/users" },
              ].map((row) => (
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
