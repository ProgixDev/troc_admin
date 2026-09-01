"use client";

import * as React from "react";

import type { Badge } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { badgesApi } from "./api";
import { totalHolders, type BadgeInput } from "./model";

export function useBadges() {
  const { items, setItems, loading, reload } = useCollectionResource<Badge>(badgesApi.list);
  const { toast } = useToast();

  const [editing, setEditing] = React.useState<Badge | null>(null);
  const [creating, setCreating] = React.useState(false);
  const [pendingDelete, setPendingDelete] = React.useState<Badge | null>(null);

  const holders = React.useMemo(() => totalHolders(items), [items]);

  const create = React.useCallback(
    async (input: BadgeInput) => {
      try {
        await badgesApi.create(input);
        reload();
        toast({ title: "Badge créé", description: input.name });
      } catch {
        toast({ title: "Création impossible", description: input.name, tone: "warning" });
      }
    },
    [reload, toast],
  );

  const update = React.useCallback(
    async (id: string, input: BadgeInput) => {
      const previous = items.find((row) => row.id === id);
      setItems((prev) =>
        prev.map((row) => (row.id === id ? { ...row, ...input } : row)),
      );
      try {
        await badgesApi.update(id, input);
        toast({ title: "Badge mis à jour", description: input.name });
      } catch {
        if (previous) setItems((prev) => prev.map((row) => (row.id === id ? previous : row)));
        toast({ title: "Enregistrement impossible", description: input.name, tone: "warning" });
      }
    },
    [items, setItems, toast],
  );

  const toggle = React.useCallback(
    async (id: string, active: boolean) => {
      const target = items.find((row) => row.id === id);
      setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active } : row)));
      try {
        await badgesApi.setActive(id, active);
        toast({
          title: active ? "Badge activé" : "Badge désactivé",
          description: target?.name,
          tone: active ? "success" : "warning",
        });
      } catch {
        setItems((prev) => prev.map((row) => (row.id === id ? { ...row, active: !active } : row)));
        toast({ title: "Action impossible", description: target?.name, tone: "warning" });
      }
    },
    [items, setItems, toast],
  );

  const remove = React.useCallback(
    async (badge: Badge) => {
      setItems((prev) => prev.filter((row) => row.id !== badge.id));
      try {
        await badgesApi.remove(badge.id);
        toast({ title: "Badge supprimé", description: badge.name, tone: "warning" });
      } catch {
        setItems((prev) => [badge, ...prev]);
        toast({ title: "Suppression impossible", description: badge.name, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    badges: items,
    holders,
    editing,
    setEditing,
    creating,
    setCreating,
    pendingDelete,
    setPendingDelete,
    create,
    update,
    toggle,
    remove,
  };
}
