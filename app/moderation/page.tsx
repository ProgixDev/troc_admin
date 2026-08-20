"use client";

import * as React from "react";
import { BadgeCheck, Clock, Inbox, X } from "lucide-react";

import { fetchSubmissions } from "@/lib/data";
import type { Submission, SubmissionStatus } from "@/lib/types";
import { useAsyncData } from "@/lib/use-async-data";
import { PageHeader } from "@/components/layout/page-header";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { Segmented } from "@/components/categories/segmented";
import { FilterBar } from "@/components/tables/filter-bar";
import { RejectModal } from "@/components/moderation/reject-modal";
import { SubmissionCard, SubmissionCardSkeleton } from "@/components/moderation/submission-card";
import { SubmissionPanel } from "@/components/moderation/submission-panel";

const kindOptions = [
  { value: "all", label: "Services et objets" },
  { value: "service", label: "Services" },
  { value: "object", label: "Objets" },
];

const sortOptions = [
  { value: "oldest", label: "Les plus anciennes" },
  { value: "newest", label: "Les plus récentes" },
  { value: "flagged", label: "Points relevés" },
];

export default function ModerationPage() {
  const { data, loading } = useAsyncData(fetchSubmissions, []);
  const { toast } = useToast();

  const [rows, setRows] = React.useState<Submission[]>([]);
  const [tab, setTab] = React.useState<SubmissionStatus>("pending");
  const [query, setQuery] = React.useState("");
  const [kind, setKind] = React.useState("all");
  const [sort, setSort] = React.useState("oldest");
  const [reviewing, setReviewing] = React.useState<Submission | null>(null);
  const [rejecting, setRejecting] = React.useState<Submission | null>(null);

  React.useEffect(() => {
    if (data) setRows(data);
  }, [data]);

  const counts = {
    pending: rows.filter((row) => row.status === "pending").length,
    approved: rows.filter((row) => row.status === "approved").length,
    rejected: rows.filter((row) => row.status === "rejected").length,
  };

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter((row) => {
      const matchesTab = row.status === tab;
      const matchesKind = kind === "all" || row.kind === kind;
      const matchesQuery =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.author.toLowerCase().includes(q) ||
        row.city.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q);
      return matchesTab && matchesKind && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sort === "flagged") return (b.flags?.length ?? 0) - (a.flags?.length ?? 0);
      if (sort === "newest") return a.waitedHours - b.waitedHours;
      return b.waitedHours - a.waitedHours;
    });
  }, [rows, tab, kind, query, sort]);

  const approve = (submission: Submission) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === submission.id
          ? {
              ...row,
              status: "approved" as SubmissionStatus,
              moderatedBy: "Sonia Amrani",
              rejectionReason: undefined,
              rejectionDetail: undefined,
            }
          : row,
      ),
    );
    setReviewing(null);
    toast({
      title: "Annonce publiée",
      description: `« ${submission.title} » est en ligne et visible dans la recherche.`,
    });
  };

  const reject = (submission: Submission, reason: string, detail: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === submission.id
          ? {
              ...row,
              status: "rejected" as SubmissionStatus,
              rejectionReason: reason,
              rejectionDetail: detail || undefined,
              moderatedBy: "Sonia Amrani",
            }
          : row,
      ),
    );
    setRejecting(null);
    setReviewing(null);
    toast({
      title: "Annonce refusée",
      description: `${submission.author} reçoit le motif : ${reason.toLowerCase()}.`,
      tone: "warning",
    });
  };

  const averageWait = counts.pending
    ? Math.round(
        rows
          .filter((row) => row.status === "pending")
          .reduce((sum, row) => sum + row.waitedHours, 0) / counts.pending,
      )
    : 0;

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
          {visible.length} annonce{visible.length > 1 ? "s" : ""}
        </p>
      </div>

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Rechercher un titre, un auteur, une catégorie…"
        filters={[
          { id: "kind", label: "Type", value: kind, options: kindOptions, onChange: setKind },
          { id: "sort", label: "Tri", value: sort, options: sortOptions, onChange: setSort },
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
        {visible.length === 0 ? (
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
            {visible.map((submission, index) => (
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
