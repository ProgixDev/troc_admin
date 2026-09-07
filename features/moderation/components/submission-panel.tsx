"use client";

import {
  Check,
  Clock,
  MapPin,
  Repeat2,
  Star,
  Tag,
  TriangleAlert,
  X,
} from "lucide-react";

import type { Submission } from "@/domain";
import { formatDate, formatDecimal, formatTime, storagePublicUrl } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SlideOverPanel } from "@/components/ui/slide-over";
import { StatusPill } from "@/components/ui/status-pill";

/** Full review of one submission before accepting or refusing it. */
export function SubmissionPanel({
  submission,
  onOpenChange,
  onApprove,
  onReject,
}: {
  submission: Submission | null;
  onOpenChange: (open: boolean) => void;
  onApprove: (submission: Submission) => void;
  onReject: (submission: Submission) => void;
}) {
  const pending = submission?.status === "pending";

  return (
    <SlideOverPanel
      open={Boolean(submission)}
      onOpenChange={onOpenChange}
      title={submission?.title ?? ""}
      subtitle={
        submission && (
          <span className="flex flex-wrap items-center gap-2">
            <StatusPill status={submission.status} />
            <StatusPill status={submission.kind} dot={false} />
            <span className="num text-[12px] text-faint">
              reçue le {formatDate(submission.submittedAt)} à {formatTime(submission.submittedAt)}
            </span>
          </span>
        )
      }
      footer={
        submission &&
        (pending ? (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="danger" onClick={() => onReject(submission)}>
              <X strokeWidth={1.8} />
              Refuser avec motif
            </Button>
            <Button variant="primary" onClick={() => onApprove(submission)}>
              <Check strokeWidth={1.8} />
              Accepter et publier
            </Button>
          </div>
        ) : (
          <p className="text-right text-[12.5px] text-muted">
            Décision prise par {submission.moderatedBy ?? "l'équipe"}.
          </p>
        ))
      }
    >
      {submission && (
        <div className="space-y-5">
          {submission.flags?.length ? (
            <section className="rounded-2xl border border-warning/25 bg-warning/[0.06] p-4">
              <h3 className="flex items-center gap-2 text-[13px] font-semibold text-warning">
                <TriangleAlert strokeWidth={1.7} className="size-4" />
                Points relevés automatiquement
              </h3>
              <ul className="mt-2 space-y-1.5">
                {submission.flags.map((flag) => (
                  <li key={flag} className="flex items-start gap-2 text-[13px] leading-relaxed text-muted">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-warning" />
                    {flag}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Photos envoyées ({submission.photos.length})
            </h3>
            {submission.photos.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {submission.photos.map((path) => (
                  <a
                    key={path}
                    href={storagePublicUrl(path)}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring block aspect-[4/3] overflow-hidden rounded-xl border border-black/[0.06] bg-panel"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={storagePublicUrl(path)}
                      alt=""
                      className="size-full object-cover"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-black/[0.06] bg-panel p-4 text-[13px] text-muted">
                Aucune photo jointe.
              </p>
            )}
          </section>

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Description
            </h3>
            <p className="rounded-2xl border border-black/[0.06] bg-page p-4 text-[13.5px] leading-relaxed text-muted">
              {submission.description}
            </p>
          </section>

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Souhaité en échange
            </h3>
            <p className="flex items-start gap-2.5 rounded-2xl border border-black/[0.06] bg-panel p-4 text-[13.5px] leading-relaxed text-muted">
              <Repeat2 strokeWidth={1.6} className="mt-0.5 size-4 shrink-0 text-navy/60" />
              {submission.wants}
            </p>
          </section>

          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-black/[0.06] bg-page p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                <Tag strokeWidth={1.6} className="size-3.5" />
                Catégorie
              </p>
              <p className="mt-2 text-[13.5px] font-medium text-ink">{submission.category}</p>
              <p className="text-[12px] text-muted">{submission.subCategory}</p>
            </div>
            <div className="rounded-2xl border border-black/[0.06] bg-page p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                <MapPin strokeWidth={1.6} className="size-3.5" />
                Ville
              </p>
              <p className="mt-2 text-[13.5px] font-medium text-ink">{submission.city}</p>
              <p className="num flex items-center gap-1.5 text-[12px] text-muted">
                <Clock strokeWidth={1.6} className="size-3" />
                {submission.waitedHours} h d&apos;attente
              </p>
            </div>
          </section>

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Auteur
            </h3>
            <div className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-panel p-4">
              <Avatar name={submission.author} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-ink">{submission.author}</p>
                <p className="num flex items-center gap-2 text-[12px] text-muted">
                  {submission.authorTrades} trocs
                  <span className="inline-flex items-center gap-1">
                    <Star strokeWidth={1.6} className="size-3 fill-orange text-orange" />
                    {submission.authorRating ? formatDecimal(submission.authorRating) : "—"}
                  </span>
                </p>
              </div>
              <StatusPill status={submission.authorPlan} dot={false} />
            </div>
          </section>

          {submission.status === "rejected" && (
            <section className="rounded-2xl border border-negative/20 bg-negative/[0.04] p-4">
              <h3 className="text-[13px] font-semibold text-negative">Motif du refus</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink">
                {submission.rejectionReason}
              </p>
              {submission.rejectionDetail && (
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {submission.rejectionDetail}
                </p>
              )}
            </section>
          )}
        </div>
      )}
    </SlideOverPanel>
  );
}
