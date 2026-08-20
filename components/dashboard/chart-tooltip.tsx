"use client";

import type { TooltipProps } from "recharts";

import { formatNumber } from "@/lib/utils";

/** Shared tooltip shell — small, glassy, no chart-library chrome. */
export function ChartTooltip({
  active,
  payload,
  label,
  suffixes = {},
}: TooltipProps<number, string> & { suffixes?: Record<string, string> }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-black/[0.06] bg-page/95 px-3 py-2.5 shadow-lift backdrop-blur-xl">
      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{label}</p>
      <ul className="space-y-1">
        {payload.map((entry) => (
          <li key={entry.dataKey as string} className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-muted">{entry.name}</span>
            <span className="num ml-auto font-semibold text-ink">
              {formatNumber(entry.value ?? 0)}
              {suffixes[entry.dataKey as string] ?? ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
