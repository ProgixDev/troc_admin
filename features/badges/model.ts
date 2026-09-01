import type { Badge } from "@/domain";

/** Icon names that ship as SVGs in the member app (`assets/icons/*.svg`). */
export const BADGE_ICONS = [
  "trophy",
  "star",
  "bolt",
  "swap",
  "heart",
  "user",
  "bell",
  "send",
] as const;

export type BadgeIcon = (typeof BADGE_ICONS)[number];

export interface BadgeInput {
  name: string;
  description: string;
  icon: string;
  criteria: string;
  active: boolean;
}

export const EMPTY_BADGE_INPUT: BadgeInput = {
  name: "",
  description: "",
  icon: "trophy",
  criteria: "",
  active: true,
};

export function toBadgeInput(badge: Badge): BadgeInput {
  return {
    name: badge.name,
    description: badge.description,
    icon: badge.icon,
    criteria: badge.criteria,
    active: badge.active,
  };
}

/** `Top Échangeur` → `top-echangeur`. */
export function slugify(label: string): string {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function totalHolders(badges: Badge[]): number {
  return badges.reduce((sum, badge) => sum + badge.holders, 0);
}
