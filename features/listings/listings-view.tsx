"use client";

import { Ban, CircleCheck, Eye, Flag, Trash2 } from "lucide-react";

import { cn, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable, FilterBar, RowAction } from "@/components/data-table";
import { listingColumns } from "./components/listing-columns";
import { ListingPanel } from "./components/listing-panel";
import { LISTING_STATUS_OPTIONS } from "./model";
import { useListings } from "./use-listings";

export function ListingsView() {
  const {
    loading,
    listings,
    reportedCount,
    categoryOptions,
    filters,
    patchFilters,
    toggleReportedOnly,
    selected,
    setSelected,
    pendingDelete,
    setPendingDelete,
    setListingStatus,
    deleteListing,
  } = useListings();

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Annonces"
        description="Services et objets publiés par la communauté, avec les signalements en attente de décision."
        actions={
          <Button
            variant={filters.reportedOnly ? "primary" : "secondary"}
            onClick={toggleReportedOnly}
          >
            <Flag strokeWidth={1.6} />
            Signalées
            <span
              className={cn(
                "num ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                filters.reportedOnly ? "bg-white/20 text-white" : "bg-orange/[0.12] text-orange-dark",
              )}
            >
              {reportedCount}
            </span>
          </Button>
        }
      />

      <FilterBar
        query={filters.query}
        onQueryChange={(query) => patchFilters({ query })}
        placeholder="Rechercher un titre, un auteur, une ville…"
        filters={[
          {
            id: "status",
            label: "Statut",
            value: filters.status,
            options: LISTING_STATUS_OPTIONS,
            onChange: (status) => patchFilters({ status: status as typeof filters.status }),
          },
          {
            id: "category",
            label: "Catégorie",
            value: filters.category,
            options: categoryOptions,
            onChange: (category) => patchFilters({ category }),
          },
        ]}
      />

      <DataTable
        data={listings}
        columns={listingColumns}
        loading={loading}
        rowKey={(row) => row.id}
        onRowClick={setSelected}
        emptyLabel="Aucune annonce ne correspond à ces filtres."
        actions={(row) => (
          <>
            <RowAction
              icon={Eye}
              label="Voir l'annonce"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(row);
              }}
            />
            {row.status === "suspended" ? (
              <RowAction
                icon={CircleCheck}
                label="Republier"
                onClick={(event) => {
                  event.stopPropagation();
                  setListingStatus(row, "active");
                }}
              />
            ) : (
              <RowAction
                icon={Ban}
                label="Suspendre"
                onClick={(event) => {
                  event.stopPropagation();
                  setListingStatus(row, "suspended");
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
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-2">
              <p className="truncate font-medium text-ink">{row.title}</p>
              <StatusPill status={row.status} />
            </div>
            <p className="truncate text-[12px] text-muted">
              {row.author} · {row.city}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
              <StatusPill status={row.kind} dot={false} />
              <span>{row.category}</span>
              <span className="num">{formatNumber(row.views)} vues</span>
              {row.reports > 0 && (
                <span className="num font-semibold text-negative">{row.reports} signal.</span>
              )}
            </div>
          </div>
        )}
      />

      <ListingPanel
        listing={selected}
        onOpenChange={(open) => !open && setSelected(null)}
        onSuspend={(listing) => setListingStatus(listing, "suspended")}
        onRestore={(listing) => setListingStatus(listing, "active")}
        onDelete={(listing) => setPendingDelete(listing)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Supprimer cette annonce ?"
        description={`« ${pendingDelete?.title ?? ""} » sera retirée de la recherche et des favoris.`}
        confirmLabel="Supprimer l'annonce"
        onConfirm={() => pendingDelete && deleteListing(pendingDelete)}
      />
    </div>
  );
}
