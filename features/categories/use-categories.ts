"use client";

import * as React from "react";

import type { Category, ListingKind } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { categoriesApi } from "./api";
import {
  categoriesOfKind,
  DEFAULT_CATEGORY_KIND,
  maxListingsIn,
  totalIndexedListings,
  type NewCategoryInput,
} from "./model";

export function useCategories() {
  const { items, setItems, loading, reload } = useCollectionResource<Category>(categoriesApi.list);
  const { toast } = useToast();

  const [kind, setKind] = React.useState<ListingKind>(DEFAULT_CATEGORY_KIND);
  const [adding, setAdding] = React.useState(false);
  const [pendingDelete, setPendingDelete] = React.useState<Category | null>(null);

  const visible = React.useMemo(() => categoriesOfKind(items, kind), [items, kind]);
  const maxListings = React.useMemo(() => maxListingsIn(visible), [visible]);
  const indexedCount = React.useMemo(() => totalIndexedListings(visible), [visible]);
  const serviceCount = React.useMemo(
    () => categoriesOfKind(items, "service").length,
    [items],
  );
  const objectCount = React.useMemo(
    () => categoriesOfKind(items, "object").length,
    [items],
  );

  /** Reorder only reshuffles the visible referential; the other kind keeps its order. */
  const reorder = React.useCallback(
    (next: Category[]) => {
      const previous = items;
      setItems((prev) => [...next, ...prev.filter((row) => row.kind !== kind)]);
      categoriesApi.reorder(next.map((row) => row.id)).catch(() => {
        setItems(previous);
        toast({ title: "Réordonnancement impossible", tone: "warning" });
      });
    },
    [items, setItems, kind, toast],
  );

  const rename = React.useCallback(
    async (id: string, label: string) => {
      const previous = items.find((row) => row.id === id)?.label ?? "";
      setItems((prev) => prev.map((row) => (row.id === id ? { ...row, label } : row)));
      try {
        await categoriesApi.rename(id, label);
        toast({ title: "Catégorie renommée", description: label });
      } catch {
        setItems((prev) => prev.map((row) => (row.id === id ? { ...row, label: previous } : row)));
        toast({ title: "Renommage impossible", tone: "warning" });
      }
    },
    [items, setItems, toast],
  );

  const toggle = React.useCallback(
    async (id: string, active: boolean) => {
      const target = items.find((row) => row.id === id);
      setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active } : row)));
      try {
        await categoriesApi.setActive(id, active);
        toast({
          title: active ? "Catégorie activée" : "Catégorie désactivée",
          description: target?.label,
          tone: active ? "success" : "warning",
        });
      } catch {
        setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active: !active } : row)));
        toast({ title: "Action impossible", description: target?.label, tone: "warning" });
      }
    },
    [items, setItems, toast],
  );

  const create = React.useCallback(
    async (input: NewCategoryInput) => {
      setKind(input.kind);
      try {
        await categoriesApi.create(input);
        reload();
        toast({
          title: "Catégorie créée",
          description: `${input.label} · ${input.subcategories.length} sous-catégories`,
        });
      } catch {
        toast({ title: "Création impossible", description: input.label, tone: "warning" });
      }
    },
    [reload, toast],
  );

  const remove = React.useCallback(
    async (category: Category) => {
      setItems((prev) => prev.filter((row) => row.id !== category.id));
      try {
        await categoriesApi.remove(category.id);
        toast({ title: "Catégorie supprimée", description: category.label, tone: "warning" });
      } catch {
        setItems((prev) => [category, ...prev]);
        toast({ title: "Suppression impossible", description: category.label, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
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
  };
}
