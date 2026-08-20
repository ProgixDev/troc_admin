"use client";

import * as React from "react";
import { Ban, CircleSlash, Eye, TriangleAlert } from "lucide-react";

import { fetchDisputes } from "@/lib/data";
import type { Dispute } from "@/lib/types";
import { useAsyncData } from "@/lib/use-async-data";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { useToast } from "@/components/ui/toast";
import { DataTable, type Column } from "@/components/tables/data-table";
import { FilterBar } from "@/components/tables/filter-bar";
import { RowAction } from "@/components/tables/row-action";
import { DisputePanel, type DisputeAction } from "@/components/disputes/dispute-panel";

const statusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "open", label: "Ouverts" },
  { value: "reviewing", label: "En cours" },
  { value: "resolved", label: "Résolus" },
  { value: "dismissed", label: "Classés" },
];

const severityOptions = [
  { value: "all", label: "Toutes gravités" },
  { value: "high", label: "Élevée" },
  { value: "medium", label: "Moyenne" },
  { value: "low", label: "Faible" },
];

const outcomes: Record<DisputeAction, { status: Dispute["status"]; title: string; tone: "success" | "warning" }> = {
  warn: { status: "reviewing", title: "Avertissement envoyé", tone: "warning" },
  suspend: { status: "resolved", title: "Compte suspendu", tone: "warning" },
  dismiss: { status: "dismissed", title: "Signalement classé", tone: "success" },
};

export default function DisputesPage() {
  const { data, loading } = useAsyncData(fetchDisputes, []);
  const { toast } = useToast();

  const [rows, setRows] = React.useState<Dispute[]>([]);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [severity, setSeverity] = React.useState("all");
  const [selected, setSelected] = React.useState<Dispute | null>(null);

  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((dispute) => {
      const matchesQuery =
        !q ||
        dispute.reference.toLowerCase().includes(q) ||
        dispute.reason.toLowerCase().includes(q) ||
        dispute.reporter.toLowerCase().includes(q) ||
        dispute.reported.toLowerCase().includes(q) ||
        dispute.listingTitle.toLowerCase().includes(q);
      const matchesStatus = status === "all" || dispute.status === status;
      const matchesSeverity = severity === "all" || dispute.severity === severity;
      return matchesQuery && matchesStatus && matchesSeverity;
    });
  }, [rows, query, status, severity]);

  const applyAction = (dispute: Dispute, action: DisputeAction) => {
    const outcome = outcomes[action];
    setRows((prev) =>
      prev.map((row) => (row.id === dispute.id ? { ...row, status: outcome.status } : row)),
    );
    setSelected(null);
    toast({
      title: outcome.title,
      description: `${dispute.reference} · ${dispute.reported}`,
      tone: outcome.tone,
    });
  };

  const counters = [
    { label: "Ouverts", value: rows.filter((row) => row.status === "open").length, tone: "text-negative" },
    { label: "En cours", value: rows.filter((row) => row.status === "reviewing").length, tone: "text-warning" },
    { label: "Résolus", value: rows.filter((row) => row.status === "resolved").length, tone: "text-positive" },
    { label: "Classés", value: rows.filter((row) => row.status === "dismissed").length, tone: "text-muted" },
  ];

  const columns: Column<Dispute>[] = [
    {
      key: "reference",
      header: "Litige",
      sortable: true,
      sortValue: (row) => row.reference,
      className: "min-w-[230px]",
      cell: (row) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-ink">{row.reason}</p>
          <p className="num truncate text-[12px] text-muted">
            {row.reference} · {row.listingTitle}
          </p>
        </div>
      ),
    },
    {
      key: "parties",
      header: "Parties",
      className: "hidden md:table-cell",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.reporter} size="sm" />
          <span className="text-[12px] text-faint">→</span>
          <Avatar name={row.reported} size="sm" />
          <span className="ml-1 truncate text-[12.5px] text-muted">{row.reported}</span>
        </div>
      ),
    },
    {
      key: "severity",
      header: "Gravité",
      sortable: true,
      sortValue: (row) => ({ high: 3, medium: 2, low: 1 })[row.severity],
      className: "hidden sm:table-cell",
      cell: (row) => <StatusPill status={row.severity} dot={false} />,
    },
    {
      key: "openedAt",
      header: "Ouvert le",
      sortable: true,
      sortValue: (row) => row.openedAt,
      className: "hidden lg:table-cell num text-muted whitespace-nowrap",
      cell: (row) => formatDate(row.openedAt),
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
        title="Litiges"
        description="Signalements entre membres. L'ouverture d'un litige donne accès à l'historique complet de la conversation."
      />

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonShimmer key={index} className="h-[86px] rounded-2xl" />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {counters.map((counter) => (
            <div key={counter.label} className="card p-4">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-faint">
                {counter.label}
              </p>
              <p className={`num mt-2 text-[26px] font-semibold leading-none ${counter.tone}`}>
                {counter.value}
              </p>
            </div>
          ))}
        </div>
      </SkeletonSwap>

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Rechercher une référence, un motif, un membre…"
        filters={[
          { id: "status", label: "Statut", value: status, options: statusOptions, onChange: setStatus },
          {
            id: "severity",
            label: "Gravité",
            value: severity,
            options: severityOptions,
            onChange: setSeverity,
          },
        ]}
      />

      <DataTable
        data={filtered}
        columns={columns}
        loading={loading}
        pageSize={6}
        rowKey={(row) => row.id}
        onRowClick={setSelected}
        emptyLabel="Aucun litige ne correspond à ces filtres."
        initialSort={{ key: "severity", direction: "desc" }}
        actions={(row) => (
          <>
            <RowAction
              icon={Eye}
              label="Ouvrir le litige"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(row);
              }}
            />
            <RowAction
              icon={TriangleAlert}
              label="Avertir"
              onClick={(event) => {
                event.stopPropagation();
                applyAction(row, "warn");
              }}
            />
            <RowAction
              icon={Ban}
              label="Suspendre"
              onClick={(event) => {
                event.stopPropagation();
                applyAction(row, "suspend");
              }}
            />
            <RowAction
              icon={CircleSlash}
              label="Classer"
              tone="danger"
              onClick={(event) => {
                event.stopPropagation();
                applyAction(row, "dismiss");
              }}
            />
          </>
        )}
        mobileCard={(row) => (
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-2">
              <p className="truncate font-medium text-ink">{row.reason}</p>
              <StatusPill status={row.status} />
            </div>
            <p className="num truncate text-[12px] text-muted">
              {row.reference} · {row.listingTitle}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-muted">
              <StatusPill status={row.severity} dot={false} />
              <span className="truncate">
                {row.reporter} → {row.reported}
              </span>
            </div>
          </div>
        )}
      />

      <DisputePanel
        dispute={selected}
        onOpenChange={(open) => !open && setSelected(null)}
        onAction={applyAction}
      />
    </div>
  );
}
