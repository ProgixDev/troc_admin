"use client";

import { Award, Plus } from "lucide-react";

import { formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SkeletonShimmer, SkeletonSwap } from "@/components/ui/skeleton";
import { BadgeModal } from "./components/badge-modal";
import { BadgeRow } from "./components/badge-row";
import { toBadgeInput } from "./model";
import { useBadges } from "./use-badges";

export function BadgesView() {
  const {
    loading,
    badges,
    holders,
    editing,
    setEditing,
    creating,
    setCreating,
    pendingDelete,
    setPendingDelete,
    create,
    update,
    toggle,
    remove,
  } = useBadges();

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Badges"
        description="Distinctions attribuées par un administrateur selon les accomplissements d'un membre (ex. « Top Échangeur » après 5 échanges). Un profil n'affiche que les badges qui lui ont été attribués ici."
        actions={
          <Button variant="primary" onClick={() => setCreating(true)}>
            <Plus strokeWidth={1.8} />
            <span className="hidden sm:inline">Nouveau badge</span>
            <span className="sm:hidden">Ajouter</span>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
        <Award strokeWidth={1.6} className="size-4 text-navy/60" />
        <span>
          {formatNumber(badges.length)} badge(s) · {formatNumber(holders)} attribution(s)
        </span>
      </div>

      <SkeletonSwap
        loading={loading}
        skeleton={
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonShimmer key={index} className="h-[64px] rounded-2xl" />
            ))}
          </div>
        }
      >
        {badges.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-black/[0.12] bg-panel p-8 text-center text-[13px] text-muted">
            Aucun badge défini. Créez-en un pour pouvoir l'attribuer depuis la fiche d'un membre.
          </div>
        ) : (
          <div className="space-y-2">
            {badges.map((badge) => (
              <BadgeRow
                key={badge.id}
                badge={badge}
                onEdit={setEditing}
                onToggle={toggle}
                onDelete={setPendingDelete}
              />
            ))}
          </div>
        )}
      </SkeletonSwap>

      <BadgeModal open={creating} onOpenChange={setCreating} onSubmit={create} />

      <BadgeModal
        open={Boolean(editing)}
        onOpenChange={(open) => !open && setEditing(null)}
        initial={editing ? toBadgeInput(editing) : undefined}
        onSubmit={(input) => editing && update(editing.id, input)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Supprimer ce badge ?"
        description={`« ${pendingDelete?.name ?? ""} » sera retiré de tous les profils qui le portent (${formatNumber(
          pendingDelete?.holders ?? 0,
        )} membre(s)).`}
        confirmLabel="Supprimer"
        onConfirm={() => pendingDelete && remove(pendingDelete)}
      />
    </div>
  );
}
