"use client";

import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import type { Kpi } from "@/domain";
import { cn, formatDecimal } from "@/lib/utils";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { CountUp } from "@/components/ui/count-up";
import { Sparkline } from "./sparkline";

export function KpiCard({ kpi, icon: Icon, index = 0 }: { kpi: Kpi; icon: LucideIcon; index?: number }) {
  const positive = kpi.delta >= 0;

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="enter card group p-5 transition-[transform,box-shadow] duration-200 ease-brand will-change-transform hover:-translate-y-0.5 hover:shadow-lift sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-medium uppercase tracking-[0.08em] text-faint">
            {kpi.label}
          </p>
          <p className="num mt-3 text-[30px] font-semibold leading-none text-ink sm:text-[36px]">
            <CountUp value={kpi.value} format={kpi.format} />
          </p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sunken text-faint transition-colors duration-200 ease-brand group-hover:bg-blue-soft group-hover:text-navy">
          <Icon strokeWidth={1.6} className="size-[18px]" />
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[12px] font-medium leading-none",
            positive ? "bg-positive/[0.09] text-positive" : "bg-negative/[0.09] text-negative",
          )}
        >
          {positive ? (
            <ArrowUpRight strokeWidth={2} className="size-3.5" />
          ) : (
            <ArrowDownRight strokeWidth={2} className="size-3.5" />
          )}
          <span className="num">
            {positive ? "+" : "−"}
            {formatDecimal(Math.abs(kpi.delta))} %
          </span>
        </span>
        <Sparkline data={kpi.series} positive={positive} className="h-8 w-[92px] shrink-0" />
      </div>
      <p className="mt-2.5 text-[12px] leading-snug text-muted">{kpi.caption}</p>
    </article>
  );
}

/** Same footprint as the resolved card, to the pixel. */
export function KpiCardSkeleton() {
  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="w-full">
          <SkeletonShimmer className="h-3 w-32" />
          <SkeletonShimmer className="mt-3.5 h-9 w-28 rounded-xl" />
        </div>
        <SkeletonShimmer className="size-9 shrink-0 rounded-xl" />
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <SkeletonShimmer className="h-6 w-20 rounded-full" />
        <SkeletonShimmer className="h-8 w-[92px] shrink-0 rounded-lg" />
      </div>
      <SkeletonShimmer className="mt-3 h-2.5 w-28" />
    </div>
  );
}
