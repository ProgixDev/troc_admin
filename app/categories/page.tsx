"use client";

import * as React from "react";
import { Reorder } from "framer-motion";
import { Info, Plus } from "lucide-react";

import { fetchCategories } from "@/lib/data";
import type { Category, ListingKind } from "@/lib/types";
import { useAsyncData } from "@/lib/use-async-data";
import { formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { AddCategoryModal } from "@/components/categories/add-category-modal";
import { CategoryRow } from "@/components/categories/category-row";
import { Segmented } from "@/components/categories/segmented";

export default function CategoriesPage() {
  const { data, loading } = useAsyncData(fetchCategories, []);
  const { toast } = useToast();

  const [rows, setRows] = React.useState<Category[]>([]);
  const [kind, setKind] = React.useState<ListingKind>("service");
  const [adding, setAdding] = React.useState(false);
  const [pendingDelete, setPendingDelete] = React.useState<Category | null>(null);

  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const visible = React.useMemo(() => rows.filter((row) => row.kind === kind), [rows, kind]);

  /** Reorder only ever reshuffles the visible referential; the other one keeps its order. */
  const handleReorder = (next: Category[]) => {
    setRows((prev) => [...next, ...prev.filter((row) => row.kind !== kind)]);
  };

  const rename = (id: string, label: string) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, label } : row)));
    toast({ title: "Catégorie renommée", description: label });
  };

  const toggle = (id: string, active: boolean) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, active } : row)));
    const target = rows.find((row) => row.id === id);
    toast({
      title: active ? "Catégorie activée" : "Catégorie désactivée",
      description: target?.label,
      tone: active ? "success" : "warning",
    });
  };

  const create = ({ label, kind: nextKind, options }: { label: string; kind: ListingKind; options: number }) => {
    const category: Category = {
      id: `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${rows.length + 1}`,
      label,
      kind: nextKind,
      options,
      listings: 0,
      active: true,
    };
    setRows((prev) => [category, ...prev]);
    setKind(nextKind);
    toast({ title: "Catégorie créée", description: `${label} · ${options} sous-catégories` });
  };

  const remove = (category: Category) => {
    setRows((prev) => prev.filter((row) => row.id !== category.id));
    toast({ title: "Catégorie supprimée", description: category.label, tone: "warning" });
  };

  const maxListings = Math.max(1, ...visible.map((row) => row.listings));
  const serviceCount = rows.filter((row) => row.kind === "service").length;
  const objectCount = rows.filter((row) => row.kind === "object").length;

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
          {formatNumber(visible.reduce((sum, row) => sum + row.listings, 0))} annonces indexées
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
        <Reorder.Group axis="y" values={visible} onReorder={handleReorder} className="space-y-2">
          {visible.map((category) => (
            <CategoryRow
              key={category.id}
              category={category}
              share={category.listings / maxListings}
              onRename={rename}
              onToggle={toggle}
              onDelete={setPendingDelete}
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
