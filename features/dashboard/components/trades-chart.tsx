"use client";

import * as React from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { CategoryVolume } from "@/domain";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { ChartTooltip } from "./chart-tooltip";

export function TradesChart({ data }: { data: CategoryVolume[] }) {
  const reduced = usePrefersReducedMotion();
  const [hovered, setHovered] = React.useState<number | null>(null);

  return (
    <div className="h-[240px] w-full sm:h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 12, bottom: 0, left: 0 }}
          onMouseLeave={() => setHovered(null)}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="category"
            width={112}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "rgb(106 116 133)", fontSize: 12 }}
          />
          <Tooltip cursor={{ fill: "rgb(0 0 0 / 0.03)" }} content={<ChartTooltip />} />
          <Bar
            dataKey="trades"
            name="Trocs"
            radius={[6, 6, 6, 6]}
            barSize={14}
            isAnimationActive={!reduced}
            animationDuration={900}
            animationEasing="ease-out"
            onMouseEnter={(_, index) => setHovered(index)}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.category}
                fill={
                  hovered === index
                    ? entry.kind === "service"
                      ? "rgb(23 59 114)"
                      : "rgb(255 107 53)"
                    : entry.kind === "service"
                      ? "rgb(44 90 160 / 0.55)"
                      : "rgb(255 107 53 / 0.5)"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
