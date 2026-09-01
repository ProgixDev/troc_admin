"use client";

import * as React from "react";

import type { AdminUser } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { usersApi } from "./api";
import { DEFAULT_USER_FILTERS, filterUsers, type UserFilters } from "./model";

/**
 * Application layer for the users screen: loads the collection, holds the
 * filter / selection / pending-delete state, and owns the side effects of each
 * moderation action (list mutation, open-panel sync, toast).
 */
export function useUsers() {
  const { items, setItems, loading } = useCollectionResource<AdminUser>(usersApi.list);
  const { toast } = useToast();

  const [filters, setFilters] = React.useState<UserFilters>(DEFAULT_USER_FILTERS);
  const [selected, setSelected] = React.useState<AdminUser | null>(null);
  const [pendingDelete, setPendingDelete] = React.useState<AdminUser | null>(null);

  const patchFilters = React.useCallback(
    (patch: Partial<UserFilters>) => setFilters((prev) => ({ ...prev, ...patch })),
    [],
  );

  const visibleUsers = React.useMemo(() => filterUsers(items, filters), [items, filters]);

  const setUserStatus = React.useCallback(
    async (user: AdminUser, next: AdminUser["status"]) => {
      setItems((prev) => prev.map((row) => (row.id === user.id ? { ...row, status: next } : row)));
      setSelected((prev) => (prev && prev.id === user.id ? { ...prev, status: next } : prev));
      try {
        await usersApi.setStatus(user.id, next);
        toast({
          title: next === "suspended" ? "Compte suspendu" : "Compte réactivé",
          description: `${user.name} · ${user.email}`,
          tone: next === "suspended" ? "warning" : "success",
        });
      } catch {
        setItems((prev) =>
          prev.map((row) => (row.id === user.id ? { ...row, status: user.status } : row)),
        );
        setSelected((prev) =>
          prev && prev.id === user.id ? { ...prev, status: user.status } : prev,
        );
        toast({ title: "Action impossible", description: user.name, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  const deleteUser = React.useCallback(
    async (user: AdminUser) => {
      setItems((prev) => prev.filter((row) => row.id !== user.id));
      setSelected(null);
      try {
        await usersApi.remove(user.id);
        toast({ title: "Compte supprimé", description: user.name, tone: "warning" });
      } catch {
        setItems((prev) => [user, ...prev]);
        toast({ title: "Suppression impossible", description: user.name, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    users: visibleUsers,
    filters,
    patchFilters,
    selected,
    setSelected,
    pendingDelete,
    setPendingDelete,
    setUserStatus,
    deleteUser,
  };
}
