"use client";

import * as React from "react";
import { Ban, CircleCheck, Eye, Flag, Trash2 } from "lucide-react";

import { categories as referential, fetchListings } from "@/lib/data";
import type { Listing } from "@/lib/types";
import { useAsyncData } from "@/lib/use-async-data";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { StatusPill } from "@/components/ui/status-pill";
import { useToast } from "@/components/ui/toast";
import { DataTable, type Column } from "@/components/tables/data-table";
import { FilterBar } from "@/components/tables/filter-bar";
import { RowAction } from "@/components/tables/row-action";
import { ListingPanel } from "@/components/listings/listing-panel";

const statusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "active", label: "En ligne" },
  { value: "pending", label: "En attente" },
  { value: "suspended", label: "Suspendues" },
  { value: "rejected", label: "Refusées" },
  { value: "traded", label: "Troquées" },
];

const categoryOptions = [
  { value: "all", label: "Toutes catégories" },
  ...referential.map((category) => ({ value: category.label, label: category.label })),
];

export default function ListingsPage() {
  const { data, loading } = useAsyncData(fetchListings, []);
  const { toast } = useToast();

  const [rows, setRows] = React.useState<Listing[]>([]);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [category, setCategory] = React.useState("all");
  const [reportedOnly, setReportedOnly] = React.useState(false);
  const [selected, setSelected] = React.useState<Listing | null>(null);
  const [pendingDelete, setPendingDelete] = React.useState<Listing | null>(null);

  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((listing) => {
      const matchesQuery =
        !q ||
        listing.title.toLowerCase().includes(q) ||
        listing.author.toLowerCase().includes(q) ||
        listing.city.toLowerCase().includes(q);
      const matchesStatus = status === "all" || listing.status === status;
      const matchesCategory = category === "all" || listing.category === category;
      const matchesReports = !reportedOnly || listing.reports > 0;
      return matchesQuery && matchesStatus && matchesCategory && matchesReports;
    });
  }, [rows, query, status, category, reportedOnly]);

  const setListingStatus = (listing: Listing, next: Listing["status"]) => {
    setRows((prev) => prev.map((row) => (row.id === listing.id ? { ...row, status: next } : row)));
    setSelected((prev) => (prev && prev.id === listing.id ? { ...prev, status: next } : prev));
    toast({
      title: next === "suspended" ? "Annonce suspendue" : "Annonce republiée",
      description: listing.title,
      tone: next === "suspended" ? "warning" : "success",
    });
  };

  const deleteListing = (listing: Listing) => {
    setRows((prev) => prev.filter((row) => row.id !== listing.id));
    setSelected(null);
    toast({ title: "Annonce supprimée", description: listing.title, tone: "warning" });
  };

  const columns: Column<Listing>[] = [
    {
      key: "title",
      header: "Annonce",
      sortable: true,
      sortValue: (row) => row.title,
      className: "min-w-[240px]",
      cell: (row) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-ink">{row.title}</p>
          <p className="truncate text-[12px] text-muted">
            {row.author} · {row.city}
          </p>
        </div>
      ),
    },
    {
      key: "kind",
      header: "Type",
      sortable: true,
      sortValue: (row) => row.kind,
      className: "hidden md:table-cell",
      cell: (row) => <StatusPill status={row.kind} dot={false} />,
    },
    {
      key: "category",
      header: "Catégorie",
      sortable: true,
      sortValue: (row) => row.category,
      className: "hidden sm:table-cell text-muted whitespace-nowrap",
      cell: (row) => row.category,
    },
    {
      key: "views",
      header: "Vues",
      sortable: true,
      sortValue: (row) => row.views,
      className: "hidden lg:table-cell num text-muted",
      cell: (row) => formatNumber(row.views),
    },
    {
      key: "reports",
      header: "Signal.",
      sortable: true,
      sortValue: (row) => row.reports,
      className: "hidden sm:table-cell",
      cell: (row) => (
        <span
          className={cn(
            "num inline-flex items-center gap-1.5 text-[13px]",
            row.reports > 0 ? "font-semibold text-negative" : "text-faint",
          )}
        >
          {row.reports > 0 && <Flag strokeWidth={1.8} className="size-3.5" />}
          {row.reports}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Publiée",
      sortable: true,
      sortValue: (row) => row.createdAt,
      className: "hidden xl:table-cell num text-muted whitespace-nowrap",
      cell: (row) => formatDate(row.createdAt),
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
        title="Annonces"
        description="Services et objets publiés par la communauté, avec les signalements en attente de décision."
        actions={
          <Button
            variant={reportedOnly ? "primary" : "secondary"}
            onClick={() => setReportedOnly((prev) => !prev)}
          >
            <Flag strokeWidth={1.6} />
            Signalées
            <span
              className={cn(
                "num ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                reportedOnly ? "bg-white/20 text-white" : "bg-orange/[0.12] text-orange-dark",
              )}
            >
              {rows.filter((row) => row.reports > 0).length}
            </span>
          </Button>
        }
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Rechercher un titre, un auteur, une ville…"
        filters={[
          { id: "status", label: "Statut", value: status, options: statusOptions, onChange: setStatus },
          {
            id: "category",
            label: "Catégorie",
            value: category,
            options: categoryOptions,
            onChange: setCategory,
          },
        ]}
      />

      <DataTable
        data={filtered}
        columns={columns}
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
