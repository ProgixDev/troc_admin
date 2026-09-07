"use client";

import { Reorder } from "framer-motion";
import { Info, Plus } from "lucide-react";

import { formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { Segmented } from "@/components/ui/segmented";
import { AddCategoryModal } from "./components/add-category-modal";
import { CategoryRow } from "./components/category-row";
import { useCategories } from "./use-categories";

export function CategoriesView() {
  const {
    loading,
    kind,
    setKind,
    visible,
    maxListings,
    indexedCount,
    serviceCount,
    objectCount,
    adding,
    setAdding,
    pendingDelete,
    setPendingDelete,
    reorder,
    rename,
    toggle,
    create,
    remove,
    reload,
  } = useCategories();

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Catégories"
        description="Référentiel unique partagé par l'onboarding, la publication d'annonce et la recherche. L'ordre défini ici est celui affiché dans l'application."
        actions={
          <Button variant="primary" onClick={() => setAdding(true)}>
            <Plus strokeWidth={1.8} />
            <span className="hidden sm:inline">Ajouter une catégorie</span>
            <span className="sm:hidden">Ajouter</span>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          value={kind}
          onChange={setKind}
          options={[
            { value: "service", label: "Services", count: serviceCount },
            { value: "object", label: "Objets", count: objectCount },
          ]}
        />
        <p className="num text-[12.5px] text-muted">
          {formatNumber(indexedCount)} annonces indexées
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-black/[0.06] bg-panel p-3.5 text-[12.5px] leading-relaxed text-muted sm:p-4">
        <Info strokeWidth={1.6} className="mt-0.5 size-4 shrink-0 text-navy/60" />
        <p>
          Glissez une catégorie par sa poignée pour la réordonner, cliquez sur son intitulé pour le
          modifier. Désactiver une catégorie la retire des formulaires sans supprimer les annonces
          existantes.
        </p>
      </div>

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <SkeletonShimmer key={index} className="h-[68px] rounded-2xl" />
            ))}
          </div>
        }
      >
        <Reorder.Group axis="y" values={visible} onReorder={reorder} className="space-y-2">
          {visible.map((category) => (
            <CategoryRow
              key={category.id}
              category={category}
              share={category.listings / maxListings}
              onRename={rename}
              onToggle={toggle}
              onDelete={setPendingDelete}
              onOptionsChanged={reload}
            />
          ))}
        </Reorder.Group>
      </SkeletonSwap>

      <AddCategoryModal
        open={adding}
        onOpenChange={setAdding}
        defaultKind={kind}
        onCreate={create}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Supprimer cette catégorie ?"
        description={`« ${pendingDelete?.label ?? ""} » disparaîtra des formulaires. Les ${formatNumber(pendingDelete?.listings ?? 0)} annonces associées devront être reclassées.`}
        confirmLabel="Supprimer"
        onConfirm={() => pendingDelete && remove(pendingDelete)}
      />
    </div>
  );
}
