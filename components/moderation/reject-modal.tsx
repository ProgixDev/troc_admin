"use client";

import * as React from "react";
import { Check, Send } from "lucide-react";

import { rejectionReasons } from "@/lib/data";
import type { Submission } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";

/**
 * Refusal is never silent: a motif is mandatory and the exact text the member
 * will receive is previewed before the decision is sent.
 */
export function RejectModal({
  submission,
  onOpenChange,
  onConfirm,
}: {
  submission: Submission | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (submission: Submission, reason: string, detail: string) => void;
}) {
  const [reasonId, setReasonId] = React.useState<string | null>(null);
  const [detail, setDetail] = React.useState("");

  React.useEffect(() => {
    if (submission) {
      setReasonId(null);
      setDetail("");
    }
  }, [submission]);

  const reason = rejectionReasons.find((entry) => entry.id === reasonId);
  const needsDetail = reasonId === "other";
  const valid = Boolean(reason) && (!needsDetail || detail.trim().length > 0);

  return (
    <Modal
      open={Boolean(submission)}
      onOpenChange={onOpenChange}
      title="Refuser cette annonce"
      description={submission ? `« ${submission.title} » — ${submission.author}` : ""}
      className="max-w-[520px]"
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button
            variant="accent"
            disabled={!valid}
            onClick={() => {
              if (submission && reason) onConfirm(submission, reason.label, detail.trim());
            }}
          >
            <Send strokeWidth={1.6} />
            Envoyer le refus
          </Button>
        </>
      }
    >
      <fieldset>
        <legend className="mb-2 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
          Motif du refus
        </legend>

        <div className="space-y-1.5">
          {rejectionReasons.map((entry) => {
            const active = entry.id === reasonId;
            return (
              <label
                key={entry.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors duration-150",
                  active
                    ? "border-navy/25 bg-blue-soft/60"
                    : "border-black/[0.06] bg-page hover:bg-sunken",
                )}
              >
                <input
                  type="radio"
                  name="rejection-reason"
                  value={entry.id}
                  checked={active}
                  onChange={() => setReasonId(entry.id)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-150",
                    active ? "border-navy bg-navy text-white" : "border-black/20 bg-page",
                  )}
                >
                  {active && <Check strokeWidth={3} className="size-2.5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-medium text-ink">{entry.label}</span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">
                    {entry.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
          Précision {needsDetail ? "(obligatoire)" : "(facultative)"}
        </label>
        <Textarea
          rows={3}
          value={detail}
          onChange={(event) => setDetail(event.target.value)}
          placeholder="Ce texte est ajouté au message envoyé au membre."
        />
      </div>

      <div className="rounded-2xl border border-black/[0.06] bg-panel p-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
          Message reçu par le membre
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          {reason
            ? `Votre annonce « ${submission?.title} » n'a pas été publiée. Motif : ${reason.label.toLowerCase()}. ${detail.trim() || reason.hint}`
            : "Sélectionnez un motif pour prévisualiser le message."}
        </p>
      </div>
    </Modal>
  );
}
