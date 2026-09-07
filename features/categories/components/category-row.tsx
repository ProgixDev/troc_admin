"use client";

import * as React from "react";
import { Reorder, useDragControls } from "framer-motion";
import { Check, ChevronRight, GripVertical, Pencil, Trash2, X } from "lucide-react";

import type { Category } from "@/domain";
import { cn, formatNumber } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { CategoryOptionsPanel } from "./category-options-panel";

/**
 * One referential entry: drag handle (pointer-events limited to the grip so a
 * click on the label still opens the inline editor), click-to-rename, an
 * activity switch and a delete action.
 */
export function CategoryRow({
  category,
  share,
  onRename,
  onToggle,
  onDelete,
  onOptionsChanged,
}: {
  category: Category;
  /** Share of the referential's listings, 0–1, drawn as a usage bar. */
  share: number;
  onRename: (id: string, label: string) => void;
  onToggle: (id: string, active: boolean) => void;
  onDelete: (category: Category) => void;
  /** Called after a sub-category is added/removed, so the parent count refreshes. */
  onOptionsChanged: () => void;
}) {
  const controls = useDragControls();
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(category.label);
  const [expanded, setExpanded] = React.useState(false);

  React.useEffect(() => setDraft(category.label), [category.label]);

  const commit = () => {
    const next = draft.trim();
    if (next && next !== category.label) onRename(category.id, next);
    else setDraft(category.label);
    setEditing(false);
  };

  return (
    <Reorder.Item
      value={category}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.01, boxShadow: "0 18px 40px rgb(0 0 0 / 0.10)" }}
      className="group touch-none rounded-2xl border border-black/[0.06] bg-page p-3 pr-3.5 will-change-transform sm:p-3.5"
    >
    <div className="flex items-center gap-3 sm:gap-4">
      <button
        onPointerDown={(event) => controls.start(event)}
        aria-label={`Déplacer ${category.label}`}
        className="focus-ring hidden size-8 shrink-0 cursor-grab place-items-center rounded-lg text-black/20 transition-colors duration-150 hover:bg-sunken hover:text-navy active:cursor-grabbing sm:grid"
      >
        <GripVertical strokeWidth={1.6} className="size-4" />
      </button>

      <button
        onClick={() => setExpanded((prev) => !prev)}
        aria-label={expanded ? "Masquer les sous-catégories" : "Afficher les sous-catégories"}
        aria-expanded={expanded}
        className="focus-ring grid size-7 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink"
      >
        <ChevronRight
          strokeWidth={1.8}
          className={cn("size-4 transition-transform duration-150", expanded && "rotate-90")}
        />
      </button>

      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl font-display text-[13px] font-semibold",
          category.kind === "service" ? "bg-blue-soft text-navy" : "bg-orange-soft text-orange-dark",
        )}
      >
        {category.label.slice(0, 1).toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        {editing ? (
          <div className="flex items-center gap-1.5">
            <input
              autoFocus
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") commit();
                if (event.key === "Escape") {
                  setDraft(category.label);
                  setEditing(false);
                }
              }}
              onBlur={commit}
              className="focus-ring h-8 w-full max-w-[260px] rounded-lg border border-navy/25 bg-page px-2.5 text-[13.5px] font-medium text-ink"
            />
            <button
              onMouseDown={(event) => event.preventDefault()}
              onClick={commit}
              aria-label="Valider"
              className="focus-ring grid size-8 shrink-0 place-items-center rounded-lg text-positive transition-colors duration-150 hover:bg-positive/[0.08] active:scale-90"
            >
              <Check strokeWidth={1.8} className="size-4" />
            </button>
            <button
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setDraft(category.label);
                setEditing(false);
              }}
              aria-label="Annuler"
              className="focus-ring grid size-8 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-90"
            >
              <X strokeWidth={1.8} className="size-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="focus-ring flex max-w-full items-center gap-2 rounded-lg text-left"
          >
            <span className="truncate text-[13.5px] font-medium text-ink">{category.label}</span>
            <Pencil
              strokeWidth={1.6}
              className="size-3.5 shrink-0 text-faint opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            />
          </button>
        )}

        <p className="num mt-0.5 truncate text-[12px] text-muted">
          {category.options} sous-catégories · {formatNumber(category.listings)} annonces
        </p>
      </div>

      <div className="hidden w-36 shrink-0 lg:block xl:w-44">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
          <span>Part</span>
          <span className="num">{Math.round(share * 100)} %</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-sunken">
          <div
            style={{ transform: `scaleX(${Math.max(share, 0.02)})` }}
            className={cn(
              "h-full w-full origin-left rounded-full transition-transform duration-500 ease-brand",
              category.kind === "service" ? "bg-navy/55" : "bg-orange/55",
            )}
          />
        </div>
      </div>

      <Switch
        checked={category.active}
        onCheckedChange={(checked) => onToggle(category.id, checked)}
        ariaLabel={`Activer ${category.label}`}
      />

      <button
        onClick={() => onDelete(category)}
        aria-label={`Supprimer ${category.label}`}
        className="focus-ring grid size-8 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-negative/[0.08] hover:text-negative active:scale-90 sm:opacity-0 sm:group-hover:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <Trash2 strokeWidth={1.6} className="size-4" />
      </button>
    </div>

      {expanded && (
        <CategoryOptionsPanel categoryId={category.id} onCountChange={onOptionsChanged} />
      )}
    </Reorder.Item>
  );
}
