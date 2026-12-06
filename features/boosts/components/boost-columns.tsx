import type { ListingBoost } from "@/domain";
import { formatDate, formatPrice } from "@/lib/utils";
import { StatusPill } from "@/components/ui/status-pill";
import type { Column } from "@/components/data-table";

export const boostColumns: Column<ListingBoost>[] = [
  {
    key: "listingTitle",
    header: "Annonce",
    sortable: true,
    sortValue: (row) => row.listingTitle,
    className: "min-w-[200px]",
    cell: (row) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{row.listingTitle}</p>
        <p className="truncate text-[12px] text-muted">
          {row.userName || row.userEmail || "—"}
        </p>
      </div>
    ),
  },
  {
    key: "packageLabel",
    header: "Pack",
    sortable: true,
    sortValue: (row) => row.packageLabel,
    className: "hidden sm:table-cell text-muted",
    cell: (row) => row.packageLabel,
  },
  {
    key: "amount",
    header: "Montant",
    sortable: true,
    sortValue: (row) => row.amount,
    className: "num",
    cell: (row) => formatPrice(Number(row.amount)),
  },
  {
    key: "startsAt",
    header: "Début",
    sortable: true,
    sortValue: (row) => row.startsAt,
    className: "hidden md:table-cell num text-muted whitespace-nowrap",
    cell: (row) => formatDate(row.startsAt),
  },
  {
    key: "expiresAt",
    header: "Fin",
    sortable: true,
    sortValue: (row) => row.expiresAt,
    className: "hidden lg:table-cell num text-muted whitespace-nowrap",
    cell: (row) => formatDate(row.expiresAt),
  },
  {
    key: "status",
    header: "Statut",
    sortable: true,
    sortValue: (row) => row.status,
    cell: (row) => <StatusPill status={row.status} />,
  },
];
