"use client";

import * as React from "react";

import { NAV_ITEMS } from "@/config/navigation";
import type { AdminUser, Dispute, Listing, Submission } from "@/domain";
import { disputesApi } from "@/features/disputes/api";
import { listingsApi } from "@/features/listings/api";
import { moderationApi } from "@/features/moderation/api";
import { usersApi } from "@/features/users/api";

export interface Command {
  id: string;
  label: string;
  hint: string;
  group: string;
  href: string;
}

export const COMMAND_NAVIGATION_GROUP = "Navigation";

const NAVIGATION_COMMANDS: Command[] = NAV_ITEMS.map((item) => ({
  id: `nav-${item.href}`,
  label: item.label,
  hint: "Section",
  group: COMMAND_NAVIGATION_GROUP,
  href: item.href,
}));

function buildEntityCommands(
  users: AdminUser[],
  listings: Listing[],
  submissions: Submission[],
  disputes: Dispute[],
): Command[] {
  return [
    ...users.slice(0, 12).map((user) => ({
      id: `user-${user.id}`,
      label: user.name,
      hint: `${user.city} · ${user.plan === "premium" ? "Premium" : "Freemium"}`,
      group: "Utilisateurs",
      href: "/users",
    })),
    ...listings.slice(0, 12).map((listing) => ({
      id: `listing-${listing.id}`,
      label: listing.title,
      hint: `${listing.category} · ${listing.city}`,
      group: "Annonces",
      href: "/listings",
    })),
    ...submissions
      .filter((submission) => submission.status === "pending")
      .map((submission) => ({
        id: `submission-${submission.id}`,
        label: submission.title,
        hint: `${submission.author} · en attente de validation`,
        group: "Validation",
        href: "/moderation",
      })),
    ...disputes.map((dispute) => ({
      id: `dispute-${dispute.id}`,
      label: `${dispute.reference} — ${dispute.reason}`,
      hint: `${dispute.reporter} → ${dispute.reported}`,
      group: "Litiges",
      href: "/disputes",
    })),
  ];
}

let cache: Promise<Command[]> | null = null;

function loadEntityCommands(): Promise<Command[]> {
  if (!cache) {
    cache = Promise.all([
      usersApi.list(),
      listingsApi.list(),
      moderationApi.list(),
      disputesApi.list(),
    ])
      .then(([u, l, s, d]) => buildEntityCommands(u, l, s, d))
      .catch(() => {
        cache = null;
        return [];
      });
  }
  return cache;
}

/**
 * Flattened global-search index for the command palette: navigation entries
 * immediately, then the records an admin hunts for once the four list RPCs
 * resolve (fetched once, then memoised for the session).
 */
export function useCommandIndex(): Command[] {
  const [entities, setEntities] = React.useState<Command[]>([]);

  React.useEffect(() => {
    let alive = true;
    loadEntityCommands().then((commands) => {
      if (alive) setEntities(commands);
    });
    return () => {
      alive = false;
    };
  }, []);

  return React.useMemo(() => [...NAVIGATION_COMMANDS, ...entities], [entities]);
}
