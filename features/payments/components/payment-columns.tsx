import type { AdminPayment } from "@/domain";
import { formatDate, formatPrice } from "@/lib/utils";
import { StatusPill } from "@/components/ui/status-pill";
import type { Column } from "@/components/data-table";

export const paymentColumns: Column<AdminPayment>[] = [
  {
    key: "user",
    header: "Membre",
    sortable: true,
    sortValue: (row) => row.user,
    className: "min-w-[200px]",
    cell: (row) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-ink">{row.user || "—"}</p>
        <p className="truncate text-[12px] text-muted">{row.email}</p>
      </div>
    ),
  },
  {
    key: "planLabel",
    header: "Formule",
    sortable: true,
    sortValue: (row) => row.planLabel,
    className: "hidden sm:table-cell text-muted",
    cell: (row) => row.planLabel,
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
    key: "method",
    header: "Méthode",
    className: "hidden md:table-cell text-muted",
    cell: (row) => row.method,
  },
  {
    key: "createdAt",
    header: "Date",
    sortable: true,
    sortValue: (row) => row.createdAt,
    className: "hidden lg:table-cell num text-muted whitespace-nowrap",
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
