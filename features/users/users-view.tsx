"use client";

import * as React from "react";
import { Ban, CircleCheck, Eye, Trash2, UserPlus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable, FilterBar, RowAction } from "@/components/data-table";
import { InviteAdminModal } from "./components/invite-admin-modal";
import { userColumns } from "./components/user-columns";
import { UserPanel } from "./components/user-panel";
import { USER_PLAN_OPTIONS, USER_STATUS_OPTIONS } from "./model";
import { useUsers } from "./use-users";

export function UsersView() {
  const {
    loading,
    users,
    filters,
    patchFilters,
    selected,
    setSelected,
    pendingDelete,
    setPendingDelete,
    setUserStatus,
    deleteUser,
  } = useUsers();
  const [inviting, setInviting] = React.useState(false);

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Utilisateurs"
        description="Comptes inscrits, plan d'abonnement et modération des profils signalés."
        actions={
          <Button variant="primary" onClick={() => setInviting(true)}>
            <UserPlus strokeWidth={1.6} />
            <span className="hidden sm:inline">Inviter un admin</span>
            <span className="sm:hidden">Inviter</span>
          </Button>
        }
      />

      <InviteAdminModal open={inviting} onOpenChange={setInviting} />

      <FilterBar
        query={filters.query}
        onQueryChange={(query) => patchFilters({ query })}
        placeholder="Rechercher un nom, un e-mail, une ville…"
        filters={[
          {
            id: "status",
            label: "Statut",
            value: filters.status,
            options: USER_STATUS_OPTIONS,
            onChange: (status) => patchFilters({ status: status as typeof filters.status }),
          },
          {
            id: "plan",
            label: "Abonnement",
            value: filters.plan,
            options: USER_PLAN_OPTIONS,
            onChange: (plan) => patchFilters({ plan: plan as typeof filters.plan }),
          },
        ]}
      />

      <DataTable
        data={users}
        columns={userColumns}
        loading={loading}
        rowKey={(row) => row.id}
        onRowClick={setSelected}
        emptyLabel="Aucun utilisateur ne correspond à ces filtres."
        actions={(row) => (
          <>
            <RowAction
              icon={Eye}
              label="Voir le profil"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(row);
              }}
            />
            {row.status === "suspended" ? (
              <RowAction
                icon={CircleCheck}
                label="Réactiver"
                onClick={(event) => {
                  event.stopPropagation();
                  setUserStatus(row, "active");
                }}
              />
            ) : (
              <RowAction
                icon={Ban}
                label="Suspendre"
                onClick={(event) => {
                  event.stopPropagation();
                  setUserStatus(row, "suspended");
                }}
              />
            )}
            <RowAction
              icon={Trash2}
              label="Supprimer"
              tone="danger"
              onClick={(event) => {
                event.stopPropagation();
                setPendingDelete(row);
              }}
            />
          </>
        )}
        mobileCard={(row) => (
          <div className="flex items-start gap-3">
            <Avatar name={row.name} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="truncate font-medium text-ink">{row.name}</p>
                <StatusPill status={row.status} />
              </div>
              <p className="truncate text-[12px] text-muted">{row.email}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
                <span>{row.city}</span>
                <span className="num">{row.listings} annonces</span>
                <span className="num">{row.trades} trocs</span>
                <StatusPill status={row.plan} dot={false} />
              </div>
            </div>
          </div>
        )}
      />

      <UserPanel
        user={selected}
        onOpenChange={(open) => !open && setSelected(null)}
        onSuspend={(user) => setUserStatus(user, "suspended")}
        onReinstate={(user) => setUserStatus(user, "active")}
        onDelete={(user) => setPendingDelete(user)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Supprimer ce compte ?"
        description={`${pendingDelete?.name ?? ""} perdra ses annonces, son historique de trocs et ses évaluations.`}
        confirmLabel="Supprimer définitivement"
        onConfirm={() => pendingDelete && deleteUser(pendingDelete)}
      />
    </div>
  );
}
