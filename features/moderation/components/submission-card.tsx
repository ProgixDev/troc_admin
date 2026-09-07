"use client";

import { Check, Clock, Images, MapPin, Repeat2, TriangleAlert, X } from "lucide-react";

import type { Submission } from "@/domain";
import { cn, storagePublicUrl } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { formatWaitDuration } from "../model";

export function SubmissionCard({
  submission,
  index = 0,
  onReview,
  onApprove,
  onReject,
}: {
  submission: Submission;
  index?: number;
  onReview: (submission: Submission) => void;
  onApprove: (submission: Submission) => void;
  onReject: (submission: Submission) => void;
}) {
  const pending = submission.status === "pending";

  return (
    <article
      style={{ animationDelay: `${index * 55}ms` }}
      className="enter card flex flex-col transition-[transform,box-shadow] duration-200 ease-brand will-change-transform hover:-translate-y-0.5 hover:shadow-lift"
    >
      <button
        onClick={() => onReview(submission)}
        className="focus-ring relative block h-28 w-full overflow-hidden bg-gradient-to-br from-blue-soft via-page to-orange-soft text-left"
      >
        {submission.photos[0] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={storagePublicUrl(submission.photos[0])}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <span className="absolute left-4 top-4 flex flex-wrap gap-2">
          <StatusPill status={submission.kind} dot={false} />
          {!pending && <StatusPill status={submission.status} />}
        </span>
        <span className="num absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full bg-page/80 px-2.5 py-1 text-[11.5px] font-medium text-muted backdrop-blur-sm">
          <Images strokeWidth={1.6} className="size-3.5" />
          {submission.photos.length}
        </span>
        {submission.flags?.length ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-warning/[0.14] px-2.5 py-1 text-[11.5px] font-medium text-warning">
            <TriangleAlert strokeWidth={1.7} className="size-3.5" />
            {submission.flags.length}
          </span>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <button onClick={() => onReview(submission)} className="focus-ring rounded text-left">
          <h3 className="line-clamp-2 font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink">
            {submission.title}
          </h3>
        </button>

        <div className="mt-2.5 flex items-center gap-2.5">
          <Avatar name={submission.author} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-medium text-ink">{submission.author}</p>
            <p className="flex items-center gap-1.5 truncate text-[11.5px] text-muted">
              <MapPin strokeWidth={1.6} className="size-3" />
              {submission.city} · {submission.category}
            </p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted">
          {submission.description}
        </p>

        <p className="mb-4 mt-3 flex items-start gap-2 rounded-xl bg-panel p-3 text-[12.5px] leading-relaxed text-muted">
          <Repeat2 strokeWidth={1.6} className="mt-0.5 size-3.5 shrink-0 text-navy/60" />
          <span className="line-clamp-2">{submission.wants}</span>
        </p>

        {submission.status === "rejected" && submission.rejectionReason && (
          <p className="mt-3 rounded-xl border border-negative/20 bg-negative/[0.04] p-3 text-[12.5px] leading-relaxed text-negative">
            Refusée — {submission.rejectionReason}
          </p>
        )}

        <div
          className={cn(
            "mt-auto flex items-center gap-2 border-t border-black/[0.06] pt-4",
            pending ? "justify-between" : "justify-end",
          )}
        >
          {pending ? (
            <>
              <span className="num inline-flex shrink-0 items-center gap-1.5 text-[11.5px] text-faint">
                <Clock strokeWidth={1.6} className="size-3.5" />
                {formatWaitDuration(submission.waitedHours)}
              </span>
              <span className="flex items-center gap-1.5">
                <Button variant="danger" size="sm" onClick={() => onReject(submission)}>
                  <X strokeWidth={1.8} />
                  Refuser
                </Button>
                <Button variant="primary" size="sm" onClick={() => onApprove(submission)}>
                  <Check strokeWidth={1.8} />
                  Accepter
                </Button>
              </span>
            </>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => onReview(submission)}>
              Voir le détail
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function SubmissionCardSkeleton() {
  return (
    <div className="card flex flex-col">
      <SkeletonShimmer className="h-28 rounded-none" />
      <div className="flex-1 p-5">
        <SkeletonShimmer className="h-3 w-[85%]" />
        <SkeletonShimmer className="mt-2 h-3 w-[55%]" />
        <div className="mt-3.5 flex items-center gap-2.5">
          <SkeletonShimmer className="size-7 shrink-0 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <SkeletonShimmer className="h-2.5 w-24" />
            <SkeletonShimmer className="h-2.5 w-32" />
          </div>
        </div>
        <SkeletonShimmer className="mt-4 h-2.5 w-full" />
        <SkeletonShimmer className="mt-2 h-2.5 w-[70%]" />
        <SkeletonShimmer className="mt-3 h-[52px] rounded-xl" />
        <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-4">
          <SkeletonShimmer className="h-2.5 w-16" />
          <div className="flex gap-1.5">
            <SkeletonShimmer className="h-8 w-24 rounded-xl" />
            <SkeletonShimmer className="h-8 w-24 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
