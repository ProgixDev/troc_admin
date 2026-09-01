"use client";

import * as React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Select, type SelectOption } from "@/components/ui/select";

export interface FilterDefinition {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

/** Sticky, glassy filter rail: free-text search + a row of dropdowns. */
export function FilterBar({
  query,
  onQueryChange,
  placeholder = "Rechercher…",
  filters = [],
  trailing,
  className,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  placeholder?: string;
  filters?: FilterDefinition[];
  trailing?: React.ReactNode;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const dirty = query.length > 0 || filters.some((filter) => filter.value !== "all");

  return (
    <div
      className={cn(
        "glass sticky top-[72px] z-20 rounded-2xl border border-black/[0.06] p-2.5 shadow-subtle sm:p-3",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            strokeWidth={1.6}
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint"
          />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={placeholder}
            className="focus-ring h-10 w-full rounded-xl border border-transparent bg-page/70 pl-10 pr-9 text-sm text-ink transition-colors duration-150 placeholder:text-faint hover:border-black/[0.06] focus-visible:border-navy/25"
          />
          {query && (
            <button
              onClick={() => onQueryChange("")}
              aria-label="Effacer la recherche"
              className="focus-ring absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink"
            >
              <X strokeWidth={1.7} className="size-3.5" />
            </button>
          )}
        </div>

        {filters.length > 0 && (
          <button
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label="Filtres"
            className={cn(
              "focus-ring relative grid size-10 shrink-0 place-items-center rounded-xl border border-black/[0.06] bg-page/70 transition-colors duration-150 active:scale-95 md:hidden",
              expanded || dirty ? "text-navy" : "text-muted",
            )}
          >
            <SlidersHorizontal strokeWidth={1.6} className="size-[18px]" />
            {dirty && <span className="absolute right-2 top-2 size-1.5 rounded-full bg-orange" />}
          </button>
        )}

        <div className="hidden items-center gap-2 md:flex">
          {filters.map((filter) => (
            <Select
              key={filter.id}
              value={filter.value}
              onValueChange={filter.onChange}
              options={filter.options}
              ariaLabel={filter.label}
              className="w-[178px] bg-page/70"
            />
          ))}
          {trailing}
        </div>
      </div>

      {filters.length > 0 && expanded && (
        <div className="grid grid-cols-1 gap-2 pt-2.5 min-[420px]:grid-cols-2 md:hidden">
          {filters.map((filter) => (
            <Select
              key={filter.id}
              value={filter.value}
              onValueChange={filter.onChange}
              options={filter.options}
              ariaLabel={filter.label}
              className="bg-page/70"
            />
          ))}
          {trailing}
        </div>
      )}
    </div>
  );
}
