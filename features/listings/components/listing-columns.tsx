import { Flag } from "lucide-react";

import type { Listing } from "@/domain";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import { StatusPill } from "@/components/ui/status-pill";
import type { Column } from "@/components/data-table";

/** Column definitions for the listings table (presentation only). */
export const listingColumns: Column<Listing>[] = [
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
