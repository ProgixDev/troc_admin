"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "focus-ring h-10 w-full rounded-xl border border-black/[0.06] bg-page px-3.5 text-sm text-ink shadow-[0_1px_2px_rgb(0_0_0/0.02)] transition-colors duration-150 placeholder:text-faint hover:border-black/[0.1] focus-visible:border-navy/30 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "focus-ring w-full resize-none rounded-xl border border-black/[0.06] bg-page p-3.5 text-sm leading-relaxed text-ink transition-colors duration-150 placeholder:text-faint hover:border-black/[0.1] focus-visible:border-navy/30",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] text-muted">{hint}</span>}
    </label>
  );
}
