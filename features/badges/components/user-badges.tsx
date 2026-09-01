"use client";

import * as React from "react";
import { Plus, X } from "lucide-react";

import type { Badge, UserBadge } from "@/domain";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { badgesApi } from "../api";

/**
 * Badge assignment for one member, embedded in the user slide-over. Loads
 * its own data so `useUsers` stays focused on moderation.
 */
export function UserBadges({ userId }: { userId: string }) {
  const { toast } = useToast();
  const [all, setAll] = React.useState<Badge[]>([]);
  const [held, setHeld] = React.useState<UserBadge[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [picking, setPicking] = React.useState("");
  const alive = React.useRef(true);

  const reload = React.useCallback(() => {
    setLoading(true);
    Promise.all([badgesApi.list(), badgesApi.listForUser(userId)])
      .then(([badges, userBadges]) => {
        if (!alive.current) return;
        setAll(badges);
        setHeld(userBadges);
      })
      .catch(() => alive.current && toast({ title: "Chargement des badges impossible", tone: "warning" }))
      .finally(() => alive.current && setLoading(false));
  }, [userId, toast]);

  React.useEffect(() => {
    alive.current = true;
    reload();
    return () => {
      alive.current = false;
    };
  }, [reload]);

  const heldIds = new Set(held.map((badge) => badge.badgeId));
  const assignable = all.filter((badge) => badge.active && !heldIds.has(badge.id));

  const assign = async (badgeId: string) => {
    const badge = all.find((row) => row.id === badgeId);
    setPicking("");
    try {
      await badgesApi.assign(userId, badgeId);
      toast({ title: "Badge attribué", description: badge?.name });
      reload();
    } catch {
      toast({ title: "Attribution impossible", description: badge?.name, tone: "warning" });
    }
  };

  const unassign = async (badge: UserBadge) => {
    setHeld((prev) => prev.filter((row) => row.badgeId !== badge.badgeId));
    try {
      await badgesApi.unassign(userId, badge.badgeId);
      toast({ title: "Badge retiré", description: badge.name, tone: "warning" });
    } catch {
      setHeld((prev) => [badge, ...prev]);
      toast({ title: "Retrait impossible", description: badge.name, tone: "warning" });
    }
  };

  return (
    <section>
      <h3 className="mb-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
        Badges
      </h3>

      {loading ? (
        <p className="text-[13px] text-muted">Chargement…</p>
      ) : (
        <div className="space-y-2.5">
          {held.length === 0 ? (
            <p className="rounded-xl border border-black/[0.06] bg-page px-4 py-3 text-[13px] text-muted">
              Aucun badge attribué.
            </p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {held.map((badge) => (
                <li
                  key={badge.badgeId}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-blue-soft py-1 pl-3 pr-1.5 text-[12.5px] font-medium text-navy"
                >
                  {badge.name}
                  <button
                    onClick={() => unassign(badge)}
                    aria-label={`Retirer ${badge.name}`}
                    className="focus-ring grid size-5 place-items-center rounded-full text-navy/60 transition-colors hover:bg-navy/10 hover:text-navy"
                  >
                    <X strokeWidth={2} className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {assignable.length > 0 && (
            <div className="flex items-center gap-2">
              <Plus strokeWidth={1.8} className="size-4 shrink-0 text-faint" />
              <Select
                value={picking}
                onValueChange={assign}
                placeholder="Attribuer un badge…"
                ariaLabel="Attribuer un badge"
                options={assignable.map((badge) => ({ value: badge.id, label: badge.name }))}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
