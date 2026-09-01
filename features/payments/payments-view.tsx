"use client";

import { CheckCircle2, RefreshCcw, Wallet } from "lucide-react";

import { formatNumber, formatPrice } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable, FilterBar, RowAction } from "@/components/data-table";
import { paymentColumns } from "./components/payment-columns";
import { PAYMENT_STATUS_OPTIONS } from "./model";
import { usePayments } from "./use-payments";

export function PaymentsView() {
  const { loading, payments, collected, count, filters, patchFilters, setStatus } =
    usePayments();

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Paiements"
        description="Transactions d'abonnement enregistrées par l'application. Aucune donnée fictive : chaque ligne correspond à un abonnement réellement souscrit."
      />

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <SkeletonShimmer key={i} className="h-[92px] rounded-2xl" />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="card flex items-center gap-4 p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken text-navy">
              <Wallet strokeWidth={1.6} className="size-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                Revenu encaissé
              </p>
              <p className="num mt-1.5 text-[24px] font-semibold leading-none text-ink">
                {formatPrice(collected)}
              </p>
            </div>
          </div>
          <div className="card flex items-center gap-4 p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken text-navy">
              <CheckCircle2 strokeWidth={1.6} className="size-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                Transactions
              </p>
              <p className="num mt-1.5 text-[24px] font-semibold leading-none text-ink">
                {formatNumber(count)}
              </p>
            </div>
          </div>
        </div>
      </SkeletonSwap>

      <FilterBar
        query={filters.query}
        onQueryChange={(query) => patchFilters({ query })}
        placeholder="Rechercher un membre, une formule, une référence…"
        filters={[
          {
            id: "status",
            label: "Statut",
            value: filters.status,
            options: PAYMENT_STATUS_OPTIONS,
            onChange: (status) =>
              patchFilters({ status: status as typeof filters.status }),
          },
        ]}
      />

      <DataTable
        data={payments}
        columns={paymentColumns}
        loading={loading}
        rowKey={(row) => row.id}
        emptyLabel="Aucun paiement enregistré pour le moment."
        actions={(row) => (
          <>
            {row.status !== "paid" && (
              <RowAction
                icon={CheckCircle2}
                label="Marquer encaissé"
                onClick={() => setStatus(row, "paid")}
              />
            )}
            {row.status === "paid" && (
              <RowAction
                icon={RefreshCcw}
                label="Rembourser"
                onClick={() => setStatus(row, "refunded")}
              />
            )}
          </>
        )}
        mobileCard={(row) => (
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-medium text-ink">{row.user || "—"}</p>
              <p className="truncate text-[12px] text-muted">
                {row.planLabel} · {row.method}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <span className="num font-semibold text-ink">
                {formatPrice(Number(row.amount))}
              </span>
              <StatusPill status={row.status} />
            </div>
          </div>
        )}
      />
    </div>
  );
}
