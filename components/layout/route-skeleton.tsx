import { PageHeader } from "./page-header";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { TableSkeleton } from "@/components/data-table";

/**
 * Rendered by Next.js the instant a dashboard route is clicked (via each
 * route's `loading.tsx`) — before the destination page's own client bundle
 * has even mounted. Without this, a slow `admin_*` RPC left the *previous*
 * page frozen on screen with no feedback, which read as a dead click. Title
 * and description are real text, not shimmered — only what's actually
 * unknown yet (the action button, the data) shimmers.
 */
function RouteHeader({
  title,
  description,
  hasAction,
}: {
  title: string;
  description: string;
  hasAction?: boolean;
}) {
  return (
    <PageHeader
      title={title}
      description={description}
      actions={hasAction ? <SkeletonShimmer className="h-9 w-36" /> : undefined}
    />
  );
}

/** Matches `DataTable`'s own loading state (`FilterBar` + `TableSkeleton`). */
export function TableRouteSkeleton({
  title,
  description,
  hasAction,
  hasFilters = true,
  rows = 8,
}: {
  title: string;
  description: string;
  hasAction?: boolean;
  hasFilters?: boolean;
  rows?: number;
}) {
  return (
    <div className="space-y-5 pb-4">
      <RouteHeader title={title} description={description} hasAction={hasAction} />
      {hasFilters && <SkeletonShimmer className="h-11 w-full rounded-2xl" />}
      <div className="card overflow-hidden">
        <TableSkeleton rows={rows} />
      </div>
    </div>
  );
}

/** Matches the stacked-card list pages (badges, moderation, categories…). */
export function StackRouteSkeleton({
  title,
  description,
  hasAction,
  rows = 4,
  rowHeight = 72,
}: {
  title: string;
  description: string;
  hasAction?: boolean;
  rows?: number;
  rowHeight?: number;
}) {
  return (
    <div className="space-y-5 pb-4">
      <RouteHeader title={title} description={description} hasAction={hasAction} />
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, index) => (
          <SkeletonShimmer key={index} className="rounded-2xl" style={{ height: rowHeight }} />
        ))}
      </div>
    </div>
  );
}

/** Matches the KPI-tiles-then-detail pages (overview, subscriptions). */
export function StatsRouteSkeleton({
  title,
  description,
  hasAction,
  tiles = 4,
}: {
  title: string;
  description: string;
  hasAction?: boolean;
  tiles?: number;
}) {
  return (
    <div className="space-y-6 pb-4">
      <RouteHeader title={title} description={description} hasAction={hasAction} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: tiles }).map((_, index) => (
          <SkeletonShimmer key={index} className="h-[108px] rounded-2xl" />
        ))}
      </div>
      <SkeletonShimmer className="h-64 rounded-2xl" />
    </div>
  );
}
