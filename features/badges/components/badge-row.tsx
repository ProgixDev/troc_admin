"use client";

import { Pencil, Trash2 } from "lucide-react";

import type { Badge } from "@/domain";
import { cn, formatNumber } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";

export function BadgeRow({
  badge,
  onEdit,
  onToggle,
  onDelete,
}: {
  badge: Badge;
  onEdit: (badge: Badge) => void;
  onToggle: (id: string, active: boolean) => void;
  onDelete: (badge: Badge) => void;
}) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-page p-3 pr-3.5 sm:gap-4 sm:p-3.5">
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl font-display text-[13px] font-semibold",
          badge.active ? "bg-blue-soft text-navy" : "bg-sunken text-faint",
        )}
      >
        {badge.name.slice(0, 1).toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        <button
          onClick={() => onEdit(badge)}
          className="focus-ring flex max-w-full items-center gap-2 rounded-lg text-left"
        >
          <span className="truncate text-[13.5px] font-medium text-ink">{badge.name}</span>
          <Pencil
            strokeWidth={1.6}
            className="size-3.5 shrink-0 text-faint opacity-0 transition-opacity duration-150 group-hover:opacity-100"
          />
        </button>
        <p className="mt-0.5 truncate text-[12px] text-muted">
          {badge.criteria || badge.description || "Aucun critère défini"}
        </p>
      </div>

      <div className="hidden shrink-0 text-right sm:block">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Détenteurs</p>
        <p className="num mt-0.5 text-[15px] font-semibold text-ink">
          {formatNumber(badge.holders)}
        </p>
      </div>

      <Switch
        checked={badge.active}
        onCheckedChange={(checked) => onToggle(badge.id, checked)}
        ariaLabel={`Activer ${badge.name}`}
      />

      <button
        onClick={() => onDelete(badge)}
        aria-label={`Supprimer ${badge.name}`}
        className="focus-ring grid size-8 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-negative/[0.08] hover:text-negative active:scale-90 sm:opacity-0 sm:group-hover:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <Trash2 strokeWidth={1.6} className="size-4" />
      </button>
    </div>
  );
}
