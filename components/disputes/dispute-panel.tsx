"use client";

import * as React from "react";
import { Ban, CircleSlash, MapPin, MessageSquare, Tag, TriangleAlert } from "lucide-react";

import type { Dispute } from "@/lib/types";
import { cn, formatDate, formatTime } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SlideOverPanel } from "@/components/ui/slide-over";
import { StatusPill } from "@/components/ui/status-pill";

export type DisputeAction = "warn" | "suspend" | "dismiss";

/**
 * Moderation detail: the full conversation history that triggered the report,
 * the listing snapshot it concerns, and the three decisions a moderator can take.
 */
export function DisputePanel({
  dispute,
  onOpenChange,
  onAction,
}: {
  dispute: Dispute | null;
  onOpenChange: (open: boolean) => void;
  onAction: (dispute: Dispute, action: DisputeAction) => void;
}) {
  return (
    <SlideOverPanel
      open={Boolean(dispute)}
      onOpenChange={onOpenChange}
      title={dispute ? `${dispute.reference} — ${dispute.reason}` : ""}
      subtitle={
        dispute && (
          <span className="flex flex-wrap items-center gap-2">
            <StatusPill status={dispute.status} />
            <StatusPill status={dispute.severity} dot={false} />
            <span className="num text-[12px] text-faint">
              ouvert le {formatDate(dispute.openedAt)}
            </span>
          </span>
        )
      }
      footer={
        dispute && (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => onAction(dispute, "dismiss")}>
              <CircleSlash strokeWidth={1.6} />
              Classer
            </Button>
            <Button variant="secondary" onClick={() => onAction(dispute, "warn")}>
              <TriangleAlert strokeWidth={1.6} />
              Avertir
            </Button>
            <Button variant="accent" onClick={() => onAction(dispute, "suspend")}>
              <Ban strokeWidth={1.6} />
              Suspendre
            </Button>
          </div>
        )
      }
    >
      {dispute && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-black/[0.06] bg-panel p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                Signalé par
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <Avatar name={dispute.reporter} size="sm" />
                <p className="truncate text-[13px] font-medium text-ink">{dispute.reporter}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-negative/20 bg-negative/[0.04] p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-negative/80">
                Mis en cause
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <Avatar name={dispute.reported} size="sm" />
                <p className="truncate text-[13px] font-medium text-ink">{dispute.reported}</p>
              </div>
            </div>
          </div>

          <section className="rounded-2xl border border-black/[0.06] bg-page p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
              Annonce concernée
            </p>
            <p className="mt-2 font-display text-[14px] font-semibold leading-snug tracking-[-0.01em] text-ink">
              {dispute.listingTitle}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Tag strokeWidth={1.6} className="size-3.5 text-faint" />
                {dispute.listingCategory}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin strokeWidth={1.6} className="size-3.5 text-faint" />
                {dispute.listingCity}
              </span>
            </div>
          </section>

          <section>
            <h3 className="mb-3 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              <MessageSquare strokeWidth={1.6} className="size-3.5" />
              Historique de la conversation
            </h3>

            <ul className="space-y-3">
              {dispute.thread.map((message, index) => (
                <li
                  key={message.id}
                  style={{ animationDelay: `${index * 45}ms` }}
                  className={cn(
                    "enter flex gap-2.5",
                    message.self ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  <Avatar name={message.author} size="sm" className="mt-0.5" />
                  <div className={cn("max-w-[78%]", message.self ? "items-end" : "items-start")}>
                    <div
                      className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                        message.self
                          ? "rounded-br-md bg-navy text-white/95"
                          : "rounded-bl-md border border-black/[0.06] bg-panel text-ink",
                      )}
                    >
                      {message.body}
                    </div>
                    <p
                      className={cn(
                        "num mt-1 text-[11px] text-faint",
                        message.self ? "text-right" : "text-left",
                      )}
                    >
                      {message.author} · {formatDate(message.at)} {formatTime(message.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </SlideOverPanel>
  );
}
