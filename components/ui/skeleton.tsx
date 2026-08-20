"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A single shimmering block. Sizes are passed by the caller so the skeleton
 * always matches the exact footprint of the content it stands in for.
 */
export function SkeletonShimmer({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("shimmer rounded-lg", className)} {...props} />;
}

/** Convenience: a stack of shimmer lines with a shortened last row. */
export function SkeletonLines({
  lines = 3,
  className,
  lineClassName,
}: {
  lines?: number;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonShimmer
          key={i}
          className={cn("h-3", i === lines - 1 ? "w-2/3" : "w-full", lineClassName)}
        />
      ))}
    </div>
  );
}

/**
 * Crossfades a skeleton out and the resolved content in — never an abrupt pop.
 *
 * The swap is a plain conditional plus a CSS fade-in: no AnimatePresence exit
 * gate, so resolved content can never be held back by an animation that failed
 * to finish. Worst case the fade is skipped and the data appears instantly.
 */
export function SkeletonSwap({
  loading,
  skeleton,
  children,
  className,
}: {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {loading ? (
        <div key="skeleton">{skeleton}</div>
      ) : (
        <div key="content" className="enter-fade">
          {children}
        </div>
      )}
    </div>
  );
}
