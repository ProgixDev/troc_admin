import type { AdminUser } from "@/domain";
import { formatDate, formatNumber } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { StatusPill } from "@/components/ui/status-pill";
import type { Column } from "@/components/data-table";

/** Column definitions for the users table (presentation only). */
export const userColumns: Column<AdminUser>[] = [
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
