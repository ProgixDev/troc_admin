"use client";

import * as React from "react";
import { Ban, CircleCheck, Eye, Trash2, UserPlus } from "lucide-react";

import { fetchUsers } from "@/lib/data";
import type { AdminUser } from "@/lib/types";
import { useAsyncData } from "@/lib/use-async-data";
import { formatDate, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusPill } from "@/components/ui/status-pill";
import { useToast } from "@/components/ui/toast";
import { DataTable, type Column } from "@/components/tables/data-table";
import { FilterBar } from "@/components/tables/filter-bar";
import { RowAction } from "@/components/tables/row-action";
import { UserPanel } from "@/components/users/user-panel";

const statusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "active", label: "Actifs" },
  { value: "pending", label: "En attente" },
  { value: "suspended", label: "Suspendus" },
];

const planOptions = [
  { value: "all", label: "Tous les plans" },
  { value: "premium", label: "Premium" },
  { value: "freemium", label: "Freemium" },
];

export default function UsersPage() {
  const { data, loading } = useAsyncData(fetchUsers, []);
  const { toast } = useToast();

  const [rows, setRows] = React.useState<AdminUser[]>([]);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [plan, setPlan] = React.useState("all");
  const [selected, setSelected] = React.useState<AdminUser | null>(null);
  const [pendingDelete, setPendingDelete] = React.useState<AdminUser | null>(null);

  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((user) => {
      const matchesQuery =
        !q ||
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.city.toLowerCase().includes(q);
      const matchesStatus = status === "all" || user.status === status;
      const matchesPlan = plan === "all" || user.plan === plan;
      return matchesQuery && matchesStatus && matchesPlan;
    });
  }, [rows, query, status, plan]);

  const setUserStatus = (user: AdminUser, next: AdminUser["status"]) => {
    setRows((prev) =>
      prev.map((row) => (row.id === user.id ? { ...row, status: next } : row)),
    );
    setSelected((prev) => (prev && prev.id === user.id ? { ...prev, status: next } : prev));
    toast({
      title: next === "suspended" ? "Compte suspendu" : "Compte réactivé",
      description: `${user.name} · ${user.email}`,
      tone: next === "suspended" ? "warning" : "success",
    });
  };

  const deleteUser = (user: AdminUser) => {
    setRows((prev) => prev.filter((row) => row.id !== user.id));
    setSelected(null);
    toast({ title: "Compte supprimé", description: user.name, tone: "warning" });
  };

  const columns: Column<AdminUser>[] = [
    {
      key: "name",
      header: "Utilisateur",
      sortable: true,
      sortValue: (row) => row.name,
      className: "min-w-[220px]",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} />
          <div className="min-w-0">
            <p className="truncate font-medium text-ink">{row.name}</p>
            <p className="truncate text-[12px] text-muted">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "city",
      header: "Ville",
      sortable: true,
      sortValue: (row) => row.city,
      className: "hidden sm:table-cell text-muted",
      cell: (row) => row.city,
    },
    {
      key: "plan",
      header: "Abonnement",
      sortable: true,
      sortValue: (row) => row.plan,
      className: "hidden md:table-cell",
      cell: (row) => <StatusPill status={row.plan} dot={false} />,
    },
    {
      key: "listings",
      header: "Annonces",
      sortable: true,
      sortValue: (row) => row.listings,
      className: "hidden lg:table-cell num text-muted",
      cell: (row) => formatNumber(row.listings),
    },
    {
      key: "trades",
      header: "Trocs",
      sortable: true,
      sortValue: (row) => row.trades,
      className: "hidden lg:table-cell num text-muted",
      cell: (row) => formatNumber(row.trades),
    },
    {
      key: "joinedAt",
      header: "Inscription",
      sortable: true,
      sortValue: (row) => row.joinedAt,
      className: "hidden xl:table-cell num text-muted whitespace-nowrap",
      cell: (row) => formatDate(row.joinedAt),
    },
    {
      key: "status",
      header: "Statut",
      sortable: true,
      sortValue: (row) => row.status,
      cell: (row) => <StatusPill status={row.status} />,
    },
  ];

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Utilisateurs"
        description="Comptes inscrits, plan d'abonnement et modération des profils signalés."
        actions={
          <Button variant="primary">
            <UserPlus strokeWidth={1.6} />
            <span className="hidden sm:inline">Inviter un admin</span>
            <span className="sm:hidden">Inviter</span>
          </Button>
        }
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Rechercher un nom, un e-mail, une ville…"
        filters={[
          { id: "status", label: "Statut", value: status, options: statusOptions, onChange: setStatus },
          { id: "plan", label: "Abonnement", value: plan, options: planOptions, onChange: setPlan },
        ]}
      />

      <DataTable
        data={filtered}
        columns={columns}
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
