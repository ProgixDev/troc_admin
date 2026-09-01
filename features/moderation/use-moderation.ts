"use client";

import * as React from "react";

import type { Submission, SubmissionStatus } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { moderationApi } from "./api";
import {
  averageWaitHours,
  countSubmissionsByStatus,
  DEFAULT_MODERATION_FILTERS,
  DEFAULT_MODERATION_TAB,
  MODERATOR_NAME,
  selectSubmissions,
  type ModerationFilters,
  type SubmissionTab,
} from "./model";

export function useModeration() {
  const { items, setItems, loading } = useCollectionResource<Submission>(moderationApi.list);
  const { toast } = useToast();

  const [tab, setTab] = React.useState<SubmissionTab>(DEFAULT_MODERATION_TAB);
  const [filters, setFilters] = React.useState<ModerationFilters>(DEFAULT_MODERATION_FILTERS);
  const [reviewing, setReviewing] = React.useState<Submission | null>(null);
  const [rejecting, setRejecting] = React.useState<Submission | null>(null);

  const patchFilters = React.useCallback(
    (patch: Partial<ModerationFilters>) => setFilters((prev) => ({ ...prev, ...patch })),
    [],
  );

  const counts = React.useMemo(() => countSubmissionsByStatus(items), [items]);
  const averageWait = React.useMemo(() => averageWaitHours(items), [items]);
  const visibleSubmissions = React.useMemo(
    () => selectSubmissions(items, tab, filters),
    [items, tab, filters],
  );

  const approve = React.useCallback(
    async (submission: Submission) => {
      setItems((prev) =>
        prev.map((row) =>
          row.id === submission.id
            ? {
                ...row,
                status: "approved" as SubmissionStatus,
                moderatedBy: MODERATOR_NAME,
                rejectionReason: undefined,
                rejectionDetail: undefined,
              }
            : row,
        ),
      );
      setReviewing(null);
      try {
        await moderationApi.approve(submission.id);
        toast({
          title: "Annonce publiée",
          description: `« ${submission.title} » est en ligne et visible dans la recherche.`,
        });
      } catch {
        setItems((prev) => prev.map((row) => (row.id === submission.id ? submission : row)));
        toast({ title: "Publication impossible", description: submission.title, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  const reject = React.useCallback(
    async (submission: Submission, reason: string, detail: string) => {
      setItems((prev) =>
        prev.map((row) =>
          row.id === submission.id
            ? {
                ...row,
                status: "rejected" as SubmissionStatus,
                rejectionReason: reason,
                rejectionDetail: detail || undefined,
                moderatedBy: MODERATOR_NAME,
              }
            : row,
        ),
      );
      setRejecting(null);
      setReviewing(null);
      try {
        await moderationApi.reject(submission.id, reason, detail);
        toast({
          title: "Annonce refusée",
          description: `${submission.author} reçoit le motif : ${reason.toLowerCase()}.`,
          tone: "warning",
        });
      } catch {
        setItems((prev) => prev.map((row) => (row.id === submission.id ? submission : row)));
        toast({ title: "Refus impossible", description: submission.title, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    tab,
    setTab,
    filters,
    patchFilters,
    counts,
    averageWait,
    submissions: visibleSubmissions,
    reviewing,
    setReviewing,
    rejecting,
    setRejecting,
    approve,
    reject,
  };
}
