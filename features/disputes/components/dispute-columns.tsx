import type { Dispute } from "@/domain";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { StatusPill } from "@/components/ui/status-pill";
import type { Column } from "@/components/data-table";
import { SEVERITY_RANK } from "../model";

/** Column definitions for the disputes table (presentation only). */
export const disputeColumns: Column<Dispute>[] = [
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
    sortValue: (row) => SEVERITY_RANK[row.severity],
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
