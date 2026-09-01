"use client";

import { Ban, CircleSlash, Eye, TriangleAlert } from "lucide-react";

import { APP_CONFIG } from "@/config";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable, FilterBar, RowAction } from "@/components/data-table";
import { disputeColumns } from "./components/dispute-columns";
import { DisputePanel } from "./components/dispute-panel";
import { DISPUTE_SEVERITY_OPTIONS, DISPUTE_STATUS_OPTIONS } from "./model";
import { useDisputes } from "./use-disputes";

export function DisputesView() {
  const {
    loading,
    disputes,
    counters,
    filters,
    patchFilters,
    selected,
    setSelected,
    applyAction,
  } = useDisputes();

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
        query={filters.query}
        onQueryChange={(query) => patchFilters({ query })}
        placeholder="Rechercher une référence, un motif, un membre…"
        filters={[
          {
            id: "status",
            label: "Statut",
            value: filters.status,
            options: DISPUTE_STATUS_OPTIONS,
            onChange: (status) => patchFilters({ status: status as typeof filters.status }),
          },
          {
            id: "severity",
            label: "Gravité",
            value: filters.severity,
            options: DISPUTE_SEVERITY_OPTIONS,
            onChange: (severity) => patchFilters({ severity: severity as typeof filters.severity }),
          },
        ]}
      />

      <DataTable
        data={disputes}
        columns={disputeColumns}
        loading={loading}
        pageSize={APP_CONFIG.pagination.disputesPageSize}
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
