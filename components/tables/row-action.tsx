"use client";

import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Small icon button used inside the hover-revealed row action cluster. */
export const RowAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: LucideIcon;
    label: string;
    tone?: "default" | "danger";
  }
>(({ icon: Icon, label, tone = "default", className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    title={label}
    aria-label={label}
    className={cn(
      "focus-ring grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-150 active:scale-90",
      tone === "danger"
        ? "text-faint hover:bg-negative/[0.08] hover:text-negative"
        : "text-faint hover:bg-black/[0.05] hover:text-navy",
      className,
    )}
    {...props}
  >
    <Icon strokeWidth={1.6} className="size-4" />
  </button>
));
RowAction.displayName = "RowAction";
