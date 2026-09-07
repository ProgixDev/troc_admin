"use client";

import * as React from "react";
import { Reorder, useDragControls } from "framer-motion";
import { Check, GripVertical, Pencil, Plus, Trash2, X } from "lucide-react";

import type { CategoryOption } from "@/domain";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { useCategoryOptions } from "../use-category-options";

function OptionRow({
  option,
  onRename,
  onToggle,
  onDelete,
}: {
  option: CategoryOption;
  onRename: (id: string, label: string) => void;
  onToggle: (id: string, active: boolean) => void;
  onDelete: (option: CategoryOption) => void;
}) {
  const controls = useDragControls();
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(option.label);

  React.useEffect(() => setDraft(option.label), [option.label]);

  const commit = () => {
    const next = draft.trim();
    if (next && next !== option.label) onRename(option.id, next);
    else setDraft(option.label);
    setEditing(false);
  };

  return (
    <Reorder.Item
      value={option}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.01, boxShadow: "0 12px 28px rgb(0 0 0 / 0.08)" }}
      className="group flex touch-none items-center gap-2.5 rounded-xl border border-black/[0.05] bg-panel p-2.5 pr-3 will-change-transform"
    >
      <button
        onPointerDown={(event) => controls.start(event)}
        aria-label={`Déplacer ${option.label}`}
        className="focus-ring hidden size-7 shrink-0 cursor-grab place-items-center rounded-lg text-black/20 transition-colors duration-150 hover:bg-sunken hover:text-navy active:cursor-grabbing sm:grid"
      >
        <GripVertical strokeWidth={1.6} className="size-3.5" />
      </button>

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
                  setDraft(option.label);
                  setEditing(false);
                }
              }}
              onBlur={commit}
              className="focus-ring h-7 w-full max-w-[220px] rounded-lg border border-navy/25 bg-page px-2 text-[13px] font-medium text-ink"
            />
            <button
              onMouseDown={(event) => event.preventDefault()}
              onClick={commit}
              aria-label="Valider"
              className="focus-ring grid size-7 shrink-0 place-items-center rounded-lg text-positive transition-colors duration-150 hover:bg-positive/[0.08] active:scale-90"
            >
              <Check strokeWidth={1.8} className="size-3.5" />
            </button>
            <button
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setDraft(option.label);
                setEditing(false);
              }}
              aria-label="Annuler"
              className="focus-ring grid size-7 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-90"
            >
              <X strokeWidth={1.8} className="size-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="focus-ring flex max-w-full items-center gap-1.5 rounded-lg text-left"
          >
            <span className="truncate text-[13px] font-medium text-ink">{option.label}</span>
            <Pencil
              strokeWidth={1.6}
              className="size-3 shrink-0 text-faint opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            />
          </button>
        )}
      </div>

      <Switch
        checked={option.active}
        onCheckedChange={(checked) => onToggle(option.id, checked)}
        ariaLabel={`Activer ${option.label}`}
        className="scale-90"
      />

      <button
        onClick={() => onDelete(option)}
        aria-label={`Supprimer ${option.label}`}
        className="focus-ring grid size-7 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-negative/[0.08] hover:text-negative active:scale-90 sm:opacity-0 sm:group-hover:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <Trash2 strokeWidth={1.6} className="size-3.5" />
      </button>
    </Reorder.Item>
  );
}

/**
 * Inline sub-category manager nested under a `CategoryRow`, e.g. "Réparation"
 * expands to "Téléphone" / "PC" / "PlayStation" / "Xbox" here.
 */
export function CategoryOptionsPanel({
  categoryId,
  onCountChange,
}: {
  categoryId: string;
  onCountChange: () => void;
}) {
  const { items, loading, reorder, rename, toggle, create, remove } = useCategoryOptions(
    categoryId,
    onCountChange,
  );
  const [draft, setDraft] = React.useState("");

  const submit = () => {
    const label = draft.trim();
    if (!label) return;
    create(label);
    setDraft("");
  };

  return (
    <div
      className={cn(
        "ml-8 mt-1.5 space-y-1.5 border-l-2 border-black/[0.05] py-1 pl-3.5 sm:ml-11",
      )}
    >
      {loading ? (
        <div className="space-y-1.5">
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonShimmer key={index} className="h-11 rounded-xl" />
          ))}
        </div>
      ) : (
        <Reorder.Group axis="y" values={items} onReorder={reorder} className="space-y-1.5">
          {items.map((option) => (
            <OptionRow key={option.id} option={option} onRename={rename} onToggle={toggle} onDelete={remove} />
          ))}
        </Reorder.Group>
      )}

      {!loading && items.length === 0 && (
        <p className="py-1 text-[12.5px] text-muted">Aucune sous-catégorie pour l'instant.</p>
      )}

      <div className="flex items-center gap-1.5 pt-0.5">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && submit()}
          placeholder="ex. Téléphone, PC, PlayStation, Xbox…"
          className="focus-ring h-8 w-full max-w-[280px] rounded-lg border border-black/[0.06] bg-page px-2.5 text-[12.5px] text-ink placeholder:text-faint"
        />
        <button
          onClick={submit}
          disabled={!draft.trim()}
          aria-label="Ajouter une sous-catégorie"
          className="focus-ring grid size-8 shrink-0 place-items-center rounded-lg text-navy transition-colors duration-150 hover:bg-navy/[0.08] active:scale-90 disabled:pointer-events-none disabled:opacity-40"
        >
          <Plus strokeWidth={1.8} className="size-4" />
        </button>
      </div>
    </div>
  );
}
