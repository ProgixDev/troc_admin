"use client";

import { Ban, CircleCheck, Mail, MapPin, Star, Trash2 } from "lucide-react";

import type { AdminUser } from "@/domain";
import { formatDate, formatDecimal, formatNumber } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SlideOverPanel } from "@/components/ui/slide-over";
import { StatusPill } from "@/components/ui/status-pill";
import { UserBadges } from "@/features/badges/components/user-badges";

export function UserPanel({
  user,
  onOpenChange,
  onSuspend,
  onReinstate,
  onDelete,
}: {
  user: AdminUser | null;
  onOpenChange: (open: boolean) => void;
  onSuspend: (user: AdminUser) => void;
  onReinstate: (user: AdminUser) => void;
  onDelete: (user: AdminUser) => void;
}) {
  return (
    <SlideOverPanel
      open={Boolean(user)}
      onOpenChange={onOpenChange}
      title={user?.name ?? ""}
      subtitle={
        user && (
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Mail strokeWidth={1.6} className="size-3.5 text-faint" />
              {user.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin strokeWidth={1.6} className="size-3.5 text-faint" />
              {user.city}
            </span>
          </span>
        )
      }
      footer={
        user && (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="danger" onClick={() => onDelete(user)}>
              <Trash2 strokeWidth={1.6} />
              Supprimer
            </Button>
            {user.status === "suspended" ? (
              <Button variant="primary" onClick={() => onReinstate(user)}>
                <CircleCheck strokeWidth={1.6} />
                Réactiver
              </Button>
            ) : (
              <Button variant="accent" onClick={() => onSuspend(user)}>
                <Ban strokeWidth={1.6} />
                Suspendre
              </Button>
            )}
          </div>
        )
      }
    >
      {user && (
        <div className="space-y-5">
          <div className="flex items-center gap-4 rounded-2xl border border-black/[0.06] bg-panel p-4">
            <Avatar name={user.name} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
                {user.name}
              </p>
              <p className="num text-[12px] text-muted">
                {user.id} · inscrit le {formatDate(user.joinedAt)}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <StatusPill status={user.status} />
              <StatusPill status={user.plan} dot={false} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Annonces", value: formatNumber(user.listings) },
              { label: "Trocs", value: formatNumber(user.trades) },
              {
                label: "Note",
                value: user.rating ? formatDecimal(user.rating) : "—",
              },
              { label: "Signalements", value: formatNumber(user.reports) },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-black/[0.06] bg-page p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                  {stat.label}
                </p>
                <p className="num mt-1.5 text-[20px] font-semibold leading-none text-ink">{stat.value}</p>
              </div>
            ))}
          </div>

          <UserBadges userId={user.id} />

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Modération
            </h3>
            <div className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-page px-4 py-3">
              {user.reports > 0 ? (
                <span className="text-[13px] font-medium text-negative">
                  {user.reports} litige(s) ouvert(s) impliquant ce membre
                </span>
              ) : (
                <span className="text-[13px] font-medium text-positive">
                  Aucun litige ouvert
                </span>
              )}
              <span className="num text-[12px] text-faint">
                membre depuis {formatDate(user.joinedAt)}
              </span>
            </div>
          </section>

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Réputation
            </h3>
            <div className="flex items-center gap-1.5 rounded-2xl border border-black/[0.06] bg-page px-4 py-3.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  strokeWidth={1.6}
                  className={
                    index < Math.round(user.rating)
                      ? "size-4 fill-orange text-orange"
                      : "size-4 text-black/[0.14]"
                  }
                />
              ))}
              <span className="num ml-2 text-[13px] font-medium text-ink">
                {user.rating ? formatDecimal(user.rating) : "—"}
              </span>
              <span className="ml-auto text-[12px] text-muted">{user.trades} évaluations</span>
            </div>
          </section>
        </div>
      )}
    </SlideOverPanel>
  );
}
