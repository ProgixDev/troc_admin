"use client";

import * as React from "react";

import type { CategoryOption } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { categoryOptionsApi } from "./api";

/** Manages the `catalog_options` (sub-categories) nested under one category. */
export function useCategoryOptions(categoryId: string, onCountChange?: () => void) {
  const loader = React.useCallback(() => categoryOptionsApi.list(categoryId), [categoryId]);
  const { items, setItems, loading, reload } = useCollectionResource<CategoryOption>(loader);
  const { toast } = useToast();

  const reorder = React.useCallback(
    (next: CategoryOption[]) => {
      const previous = items;
      setItems(next);
      categoryOptionsApi.reorder(next.map((row) => row.id)).catch(() => {
        setItems(previous);
        toast({ title: "Réordonnancement impossible", tone: "warning" });
      });
    },
    [items, setItems, toast],
  );

  const rename = React.useCallback(
    async (id: string, label: string) => {
      const previous = items.find((row) => row.id === id)?.label ?? "";
      setItems((prev) => prev.map((row) => (row.id === id ? { ...row, label } : row)));
      try {
        await categoryOptionsApi.rename(id, label);
      } catch {
        setItems((prev) => prev.map((row) => (row.id === id ? { ...row, label: previous } : row)));
        toast({ title: "Renommage impossible", tone: "warning" });
      }
    },
    [items, setItems, toast],
  );

  const toggle = React.useCallback(
    async (id: string, active: boolean) => {
      setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active } : row)));
      try {
        await categoryOptionsApi.setActive(id, active);
      } catch {
        setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active: !active } : row)));
        toast({ title: "Action impossible", tone: "warning" });
      }
    },
    [setItems, toast],
  );

  const create = React.useCallback(
    async (label: string) => {
      try {
        await categoryOptionsApi.create(categoryId, label);
        reload();
        onCountChange?.();
        toast({ title: "Sous-catégorie ajoutée", description: label });
      } catch {
        toast({ title: "Création impossible", description: label, tone: "warning" });
      }
    },
    [categoryId, reload, onCountChange, toast],
  );

  const remove = React.useCallback(
    async (option: CategoryOption) => {
      setItems((prev) => prev.filter((row) => row.id !== option.id));
      try {
        await categoryOptionsApi.remove(option.id);
        onCountChange?.();
        toast({ title: "Sous-catégorie supprimée", description: option.label, tone: "warning" });
      } catch {
        setItems((prev) => [option, ...prev]);
        toast({ title: "Suppression impossible", description: option.label, tone: "warning" });
      }
    },
    [setItems, onCountChange, toast],
  );

  return { items, loading, reorder, rename, toggle, create, remove };
}
