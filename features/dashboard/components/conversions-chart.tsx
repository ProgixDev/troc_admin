"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ConversionPoint } from "@/domain";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { ChartTooltip } from "./chart-tooltip";

const axis = {
  stroke: "transparent",
  tick: { fill: "rgb(147 156 171)", fontSize: 11.5 },
  tickLine: false,
  axisLine: false,
};

export function ConversionsChart({ data }: { data: ConversionPoint[] }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="h-[240px] w-full sm:h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -18 }}>
          <defs>
            <linearGradient id="grad-freemium" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(44 90 160)" stopOpacity={0.16} />
              <stop offset="100%" stopColor="rgb(44 90 160)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="grad-premium" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(255 107 53)" stopOpacity={0.22} />
              <stop offset="100%" stopColor="rgb(255 107 53)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} stroke="rgb(0 0 0 / 0.05)" strokeDasharray="3 6" />
          <XAxis dataKey="month" {...axis} dy={6} />
          <YAxis {...axis} width={54} tickFormatter={(value: number) => `${value / 1000}k`} />
          <Tooltip
            cursor={{ stroke: "rgb(0 0 0 / 0.12)", strokeWidth: 1 }}
            content={<ChartTooltip />}
          />

          <Area
            type="monotone"
            dataKey="freemium"
            name="Freemium"
            stroke="rgb(44 90 160)"
            strokeWidth={1.8}
            fill="url(#grad-freemium)"
            isAnimationActive={!reduced}
            animationDuration={1100}
            animationEasing="ease-out"
            activeDot={{ r: 4, strokeWidth: 2, stroke: "white" }}
          />
          <Area
            type="monotone"
            dataKey="premium"
            name="Premium"
            stroke="rgb(255 107 53)"
            strokeWidth={2}
            fill="url(#grad-premium)"
            isAnimationActive={!reduced}
            animationDuration={1300}
            animationEasing="ease-out"
            activeDot={{ r: 4, strokeWidth: 2, stroke: "white" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
