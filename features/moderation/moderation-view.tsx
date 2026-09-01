"use client";

import { BadgeCheck, Clock, Inbox, X } from "lucide-react";

import type { SubmissionStatus } from "@/domain";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { Segmented } from "@/components/ui/segmented";
import { FilterBar } from "@/components/data-table";
import { RejectModal } from "./components/reject-modal";
import { SubmissionCard, SubmissionCardSkeleton } from "./components/submission-card";
import { SubmissionPanel } from "./components/submission-panel";
import { MODERATION_KIND_OPTIONS, MODERATION_SORT_OPTIONS } from "./model";
import { useModeration } from "./use-moderation";

export function ModerationView() {
  const {
    loading,
    tab,
    setTab,
    filters,
    patchFilters,
    counts,
    averageWait,
    submissions,
    reviewing,
    setReviewing,
    rejecting,
    setRejecting,
    approve,
    reject,
  } = useModeration();

  const stats = [
    { id: "pending", label: "En attente", value: `${counts.pending}`, icon: Inbox, tone: "text-warning" },
    { id: "approved", label: "Acceptées", value: `${counts.approved}`, icon: BadgeCheck, tone: "text-positive" },
    { id: "rejected", label: "Refusées", value: `${counts.rejected}`, icon: X, tone: "text-negative" },
    { id: "delay", label: "Attente moyenne", value: `${averageWait} h`, icon: Clock, tone: "text-ink" },
  ];

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Validation des annonces"
        description="Chaque annonce publiée depuis l'application mobile passe ici avant d'être visible. Acceptez-la pour la mettre en ligne, ou refusez-la avec un motif transmis à son auteur."
      />

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonShimmer key={index} className="h-[92px] rounded-2xl" />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="card flex items-center gap-3.5 p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sunken text-navy">
                <stat.icon strokeWidth={1.6} className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-medium uppercase tracking-[0.08em] text-faint">
                  {stat.label}
                </p>
                <p className={`num mt-1 text-[22px] font-semibold leading-none ${stat.tone}`}>
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SkeletonSwap>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: "pending" as SubmissionStatus, label: "En attente", count: counts.pending },
            { value: "approved" as SubmissionStatus, label: "Acceptées", count: counts.approved },
            { value: "rejected" as SubmissionStatus, label: "Refusées", count: counts.rejected },
          ]}
        />
        <p className="num text-[12.5px] text-muted">
          {submissions.length} annonce{submissions.length > 1 ? "s" : ""}
        </p>
      </div>

      <FilterBar
        query={filters.query}
        onQueryChange={(query) => patchFilters({ query })}
        placeholder="Rechercher un titre, un auteur, une catégorie…"
        filters={[
          {
            id: "kind",
            label: "Type",
            value: filters.kind,
            options: MODERATION_KIND_OPTIONS,
            onChange: (kind) => patchFilters({ kind: kind as typeof filters.kind }),
          },
          {
            id: "sort",
            label: "Tri",
            value: filters.sort,
            options: MODERATION_SORT_OPTIONS,
            onChange: (sort) => patchFilters({ sort: sort as typeof filters.sort }),
          },
        ]}
      />

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <SubmissionCardSkeleton key={index} />
            ))}
          </div>
        }
      >
        {submissions.length === 0 ? (
          <div className="card flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <span className="grid size-11 place-items-center rounded-2xl bg-sunken text-faint">
              <BadgeCheck strokeWidth={1.5} className="size-5" />
            </span>
            <p className="text-[13.5px] text-muted">
              {tab === "pending"
                ? "Aucune annonce en attente. La file est vide."
                : "Aucune annonce dans cette liste."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {submissions.map((submission, index) => (
              <SubmissionCard
                key={submission.id}
                submission={submission}
                index={index}
                onReview={setReviewing}
                onApprove={approve}
                onReject={setRejecting}
              />
            ))}
          </div>
        )}
      </SkeletonSwap>

      <SubmissionPanel
        submission={reviewing}
        onOpenChange={(open) => !open && setReviewing(null)}
        onApprove={approve}
        onReject={setRejecting}
      />

      <RejectModal
        submission={rejecting}
        onOpenChange={(open) => !open && setRejecting(null)}
        onConfirm={reject}
      />
    </div>
  );
}
