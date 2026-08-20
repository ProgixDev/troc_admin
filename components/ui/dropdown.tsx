"use client";

import * as React from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";

import { cn } from "@/lib/utils";

export const Dropdown = DropdownPrimitive.Root;
export const DropdownTrigger = DropdownPrimitive.Trigger;

export function DropdownContent({
  className,
  align = "end",
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof DropdownPrimitive.Content>) {
  return (
    <DropdownPrimitive.Portal>
      <DropdownPrimitive.Content
        align={align}
        sideOffset={8}
        className={cn(
          "z-[95] min-w-[200px] overflow-hidden rounded-2xl border border-black/[0.06] bg-page p-1.5 shadow-lift data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className,
        )}
        {...props}
      >
        {children}
      </DropdownPrimitive.Content>
    </DropdownPrimitive.Portal>
  );
}

export function DropdownItem({
  className,
  tone = "default",
  ...props
}: React.ComponentPropsWithoutRef<typeof DropdownPrimitive.Item> & { tone?: "default" | "danger" }) {
  return (
    <DropdownPrimitive.Item
      className={cn(
        "flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] outline-none transition-colors duration-150 [&_svg]:size-4",
        tone === "danger"
          ? "text-negative data-[highlighted]:bg-negative/[0.08]"
          : "text-muted data-[highlighted]:bg-sunken data-[highlighted]:text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-3 pb-1.5 pt-2 text-[11px] font-medium uppercase tracking-[0.09em] text-faint", className)}
      {...props}
    />
  );
}

export function DropdownSeparator() {
  return <DropdownPrimitive.Separator className="my-1.5 h-px bg-black/[0.06]" />;
}
