"use client";

import { Flag, PackagePlus, Repeat2, Sparkles, UserPlus } from "lucide-react";

import type { ActivityEvent } from "@/lib/types";
import { cn, formatTime } from "@/lib/utils";
import { SkeletonShimmer } from "@/components/ui/skeleton";

const icons = {
  signup: UserPlus,
  listing: PackagePlus,
  trade: Repeat2,
  report: Flag,
  upgrade: Sparkles,
} as const;

const tints = {
  signup: "bg-blue-soft text-navy",
  listing: "bg-black/[0.04] text-muted",
  trade: "bg-positive/[0.09] text-positive",
  report: "bg-negative/[0.08] text-negative",
  upgrade: "bg-orange-soft text-orange-dark",
} as const;

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <ul className="space-y-1">
      {events.map((event, index) => {
        const Icon = icons[event.kind];
        return (
          <li
            key={event.id}
            style={{ animationDelay: `${index * 45}ms` }}
            className="enter group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-sunken/70"
          >
            <span
              className={cn(
                "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg",
                tints[event.kind],
              )}
            >
              <Icon strokeWidth={1.6} className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium leading-snug text-ink">{event.title}</span>
              <span className="block truncate text-[12px] text-muted">{event.meta}</span>
            </span>
            <span className="num shrink-0 pt-0.5 text-[11.5px] text-faint">{formatTime(event.at)}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function ActivityFeedSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-1">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-start gap-3 p-2.5">
          <SkeletonShimmer className="size-8 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2 pt-1">
            <SkeletonShimmer className="h-2.5 w-[75%]" />
            <SkeletonShimmer className="h-2.5 w-[45%]" />
          </div>
          <SkeletonShimmer className="mt-1 h-2.5 w-9 shrink-0" />
        </div>
      ))}
    </div>
  );
}
