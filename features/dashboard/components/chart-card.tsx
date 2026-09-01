"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { SkeletonShimmer } from "@/components/ui/skeleton";

export function ChartCard({
  title,
  description,
  legend,
  action,
  children,
  className,
}: {
  title: string;
  description?: string;
  legend?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("enter card flex flex-col p-5 sm:p-6", className)}>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
          {description && <p className="mt-1 text-[13px] leading-relaxed text-muted">{description}</p>}
        </div>
        {action}
      </header>

      {legend && <div className="mt-4 flex flex-wrap items-center gap-4">{legend}</div>}

      <div className="mt-5 flex-1">{children}</div>
    </section>
  );
}

export function ChartLegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[12.5px] text-muted">
      <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

export function ChartCardSkeleton({ height = 260 }: { height?: number }) {
  return (
    <div className="card p-5 sm:p-6">
      <SkeletonShimmer className="h-3.5 w-40" />
      <SkeletonShimmer className="mt-2.5 h-2.5 w-56" />
      <div className="mt-5 flex gap-4">
        <SkeletonShimmer className="h-2.5 w-20" />
        <SkeletonShimmer className="h-2.5 w-24" />
      </div>
      <div className="mt-6 flex items-end gap-2" style={{ height }}>
        {[42, 58, 50, 72, 64, 84, 76, 92, 70, 96, 88, 100].map((value, index) => (
          <SkeletonShimmer key={index} className="flex-1 rounded-lg" style={{ height: `${value}%` }} />
        ))}
      </div>
    </div>
  );
}
