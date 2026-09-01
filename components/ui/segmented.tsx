"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; count?: number }[];
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn(
        "no-scrollbar inline-flex max-w-full overflow-x-auto rounded-xl border border-black/[0.06] bg-panel p-1",
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "focus-ring relative flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-[13px] font-medium transition-colors duration-150 active:scale-[0.98]",
              active ? "text-navy" : "text-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="segmented-pill"
                transition={spring}
                className="absolute inset-0 -z-10 rounded-lg bg-page shadow-subtle"
              />
            )}
            {option.label}
            {typeof option.count === "number" && (
              <span
                className={cn(
                  "num rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                  active ? "bg-blue-soft text-navy" : "bg-black/[0.05] text-faint",
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
