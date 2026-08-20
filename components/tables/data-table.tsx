"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from "lucide-react";

import { cn } from "@/lib/utils";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { Pagination } from "./pagination";

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  /** Applied to both the header cell and the body cell (widths, alignment, `hidden lg:table-cell`…). */
  className?: string;
  cell: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  loading?: boolean;
  pageSize?: number;
  /** Hover-revealed action cluster, right-aligned in its own column. */
  actions?: (row: T) => React.ReactNode;
  onRowClick?: (row: T) => void;
  /** Stacked card rendering below `sm`, where a 7-column table can't breathe. */
  mobileCard?: (row: T) => React.ReactNode;
  emptyLabel?: string;
  initialSort?: { key: string; direction: "asc" | "desc" };
}

export function DataTable<T>({
  data,
  columns,
  rowKey,
  loading = false,
  pageSize = 8,
  actions,
  onRowClick,
  mobileCard,
  emptyLabel = "Aucun résultat.",
  initialSort,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState(initialSort ?? null);
  const [page, setPage] = React.useState(1);

  React.useEffect(() => setPage(1), [data.length]);

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const column = columns.find((candidate) => candidate.key === sort.key);
    if (!column?.sortValue) return data;
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...data].sort((a, b) => {
      const left = column.sortValue!(a);
      const right = column.sortValue!(b);
      if (typeof left === "number" && typeof right === "number") return (left - right) * factor;
      return String(left).localeCompare(String(right), "fr") * factor;
    });
  }, [data, sort, columns]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pages);
  const slice = sorted.slice((current - 1) * pageSize, current * pageSize);

  const toggleSort = (key: string) =>
    setSort((prev) =>
      prev?.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );

  return (
    <div className="card overflow-hidden">
      <SkeletonSwap
        loading={loading}
        skeleton={<TableSkeleton columns={columns.length + (actions ? 1 : 0)} rows={pageSize} />}
      >
        {slice.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <span className="grid size-11 place-items-center rounded-2xl bg-sunken text-faint">
              <Inbox strokeWidth={1.5} className="size-5" />
            </span>
            <p className="text-[13.5px] text-muted">{emptyLabel}</p>
          </div>
        ) : (
          <>
            {/* ≥sm — the real table */}
            <div
              className={cn(
                "max-h-[min(70vh,620px)] overflow-auto",
                mobileCard ? "hidden sm:block" : "block",
              )}
            >
              <table className="w-full border-collapse text-left">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-panel/95 backdrop-blur-md">
                    {columns.map((column) => (
                      <th
                        key={column.key}
                        scope="col"
                        className={cn(
                          "whitespace-nowrap border-b border-black/[0.06] px-4 py-3 text-[11.5px] font-medium uppercase tracking-[0.08em] text-faint first:pl-5",
                          column.className,
                        )}
                      >
                        {column.sortable ? (
                          <button
                            onClick={() => toggleSort(column.key)}
                            className="focus-ring group inline-flex items-center gap-1.5 rounded uppercase tracking-[0.08em] transition-colors duration-150 hover:text-ink"
                          >
                            {column.header}
                            {sort?.key === column.key ? (
                              sort.direction === "asc" ? (
                                <ArrowUp strokeWidth={2} className="size-3 text-navy" />
                              ) : (
                                <ArrowDown strokeWidth={2} className="size-3 text-navy" />
                              )
                            ) : (
                              <ChevronsUpDown
                                strokeWidth={1.8}
                                className="size-3 opacity-0 transition-opacity duration-150 group-hover:opacity-60"
                              />
                            )}
                          </button>
                        ) : (
                          column.header
                        )}
                      </th>
                    ))}
                    {actions && (
                      <th className="w-[1%] border-b border-black/[0.06] px-4 py-3 pr-5">
                        <span className="sr-only">Actions</span>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody key={`page-${current}`}>
                  {slice.map((row, index) => (
                    <tr
                      key={rowKey(row)}
                      style={{ animationDelay: `${Math.min(index * 20, 160)}ms` }}
                      onClick={() => onRowClick?.(row)}
                      className={cn(
                        "enter-fade group border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-sunken/60",
                        onRowClick && "cursor-pointer",
                      )}
                    >
                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className={cn("px-4 py-3 align-middle text-[13.5px] first:pl-5", column.className)}
                        >
                          {column.cell(row)}
                        </td>
                      ))}
                      {actions && (
                        <td className="px-4 py-3 pr-5 text-right align-middle">
                          <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity duration-200 ease-brand focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                            {actions(row)}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* <sm — stacked cards */}
            {mobileCard && (
              <ul key={`page-m-${current}`} className="divide-y divide-black/[0.04] sm:hidden">
                {slice.map((row, index) => (
                  <li
                    key={rowKey(row)}
                    style={{ animationDelay: `${Math.min(index * 25, 160)}ms` }}
                    onClick={() => onRowClick?.(row)}
                    className={cn("enter-fade p-4", onRowClick && "cursor-pointer active:bg-sunken/70")}
                  >
                    {mobileCard(row)}
                    {actions && <div className="mt-3 flex items-center gap-1.5">{actions(row)}</div>}
                  </li>
                ))}
              </ul>
            )}

            <Pagination
              page={current}
              pages={pages}
              total={sorted.length}
              from={(current - 1) * pageSize + 1}
              to={Math.min(current * pageSize, sorted.length)}
              onPageChange={setPage}
            />
          </>
        )}
      </SkeletonSwap>
    </div>
  );
}

/** Skeleton mirrors the header + row rhythm so nothing shifts on resolve. */
export function TableSkeleton({ columns = 5, rows = 8 }: { columns?: number; rows?: number }) {
  return (
    <div>
      <div className="flex items-center gap-4 border-b border-black/[0.06] bg-panel/95 px-5 py-3.5">
        {Array.from({ length: columns }).map((_, index) => (
          <SkeletonShimmer key={index} className={cn("h-2.5", index === 0 ? "w-28" : "w-20")} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex items-center gap-4 border-b border-black/[0.04] px-5 py-[15px] last:border-b-0"
        >
          <SkeletonShimmer className="size-9 shrink-0 rounded-full" />
          <SkeletonShimmer className="h-2.5 w-[22%]" />
          <SkeletonShimmer className="hidden h-2.5 w-[14%] sm:block" />
          <SkeletonShimmer className="hidden h-2.5 w-[12%] md:block" />
          <SkeletonShimmer className="hidden h-2.5 w-[10%] lg:block" />
          <SkeletonShimmer className="ml-auto h-6 w-20 rounded-full" />
        </div>
      ))}
      <div className="flex items-center justify-between px-5 py-3.5">
        <SkeletonShimmer className="h-2.5 w-24" />
        <SkeletonShimmer className="h-8 w-40 rounded-xl" />
      </div>
    </div>
  );
}
