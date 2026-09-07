"use client";

import { Ban, CircleCheck, Eye, Flag, MapPin, Tag, Trash2, User } from "lucide-react";

import type { Listing } from "@/domain";
import { formatDate, formatNumber, storagePublicUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SlideOverPanel } from "@/components/ui/slide-over";
import { StatusPill } from "@/components/ui/status-pill";

export function ListingPanel({
  listing,
  onOpenChange,
  onSuspend,
  onRestore,
  onDelete,
}: {
  listing: Listing | null;
  onOpenChange: (open: boolean) => void;
  onSuspend: (listing: Listing) => void;
  onRestore: (listing: Listing) => void;
  onDelete: (listing: Listing) => void;
}) {
  return (
    <SlideOverPanel
      open={Boolean(listing)}
      onOpenChange={onOpenChange}
      title={listing?.title ?? ""}
      subtitle={listing && <span className="num">{listing.id} · publiée le {formatDate(listing.createdAt)}</span>}
      footer={
        listing && (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="danger" onClick={() => onDelete(listing)}>
              <Trash2 strokeWidth={1.6} />
              Supprimer
            </Button>
            {listing.status === "suspended" ? (
              <Button variant="primary" onClick={() => onRestore(listing)}>
                <CircleCheck strokeWidth={1.6} />
                Republier
              </Button>
            ) : (
              <Button variant="accent" onClick={() => onSuspend(listing)}>
                <Ban strokeWidth={1.6} />
                Suspendre
              </Button>
            )}
          </div>
        )
      }
    >
      {listing && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06]">
            <div className="relative h-36 sm:h-44">
              {listing.photos[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={storagePublicUrl(listing.photos[0])}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                /* No photo on this listing — brand wash, no stock imagery. */
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-blue-soft via-page to-orange-soft">
                  <span className="font-display text-[13px] font-medium uppercase tracking-[0.14em] text-navy/40">
                    {listing.kind === "service" ? "Prestation" : "Objet"}
                  </span>
                </div>
              )}
              <div className="absolute left-4 top-4 flex gap-2">
                <StatusPill status={listing.status} />
                <StatusPill status={listing.kind} dot={false} />
              </div>
            </div>

            <div className="space-y-3 bg-panel p-4">
              <p className="font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                {listing.title}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <User strokeWidth={1.6} className="size-3.5 text-faint" />
                  {listing.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin strokeWidth={1.6} className="size-3.5 text-faint" />
                  {listing.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Tag strokeWidth={1.6} className="size-3.5 text-faint" />
                  {listing.category}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Vues", value: formatNumber(listing.views), icon: Eye },
              { label: "Signalements", value: formatNumber(listing.reports), icon: Flag },
              { label: "Statut", value: listing.status === "traded" ? "Troqué" : "En ligne", icon: CircleCheck },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-black/[0.06] bg-page p-3.5">
                <stat.icon strokeWidth={1.6} className="size-4 text-faint" />
                <p className="num mt-2 text-[18px] font-semibold leading-none text-ink">{stat.value}</p>
                <p className="mt-1.5 text-[11.5px] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          <section>
            <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
              Description publiée
            </h3>
            <p className="rounded-2xl border border-black/[0.06] bg-page p-4 text-[13.5px] leading-relaxed text-muted">
              {listing.description || "Aucune description fournie."}
            </p>
          </section>

          {listing.photos.length > 0 && (
            <section>
              <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                Photos ({listing.photos.length})
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {listing.photos.map((path) => (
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
            </section>
          )}

          {listing.status === "rejected" && listing.rejectionReason && (
            <section className="rounded-2xl border border-negative/20 bg-negative/[0.04] p-4">
              <h3 className="text-[13px] font-semibold text-negative">Refusée à la validation</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink">{listing.rejectionReason}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Le motif a été transmis à l&apos;auteur, qui peut corriger et republier depuis
                l&apos;application.
              </p>
            </section>
          )}

          {listing.reports > 0 && (
            <section className="rounded-2xl border border-negative/20 bg-negative/[0.04] p-4">
              <div className="flex items-center gap-2">
                <Flag strokeWidth={1.6} className="size-4 text-negative" />
                <h3 className="text-[13px] font-semibold text-negative">
                  {listing.reports} signalement(s)
                </h3>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Motifs récurrents : contenu trompeur, demande de paiement hors troc. Une décision de
                modération est attendue.
              </p>
            </section>
          )}
        </div>
      )}
    </SlideOverPanel>
  );
}
