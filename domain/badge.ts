export interface Badge {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Icon name shared with the member app's `TrocIcon` set. */
  icon: string;
  /** Achievement / criteria description, shown to admins only. */
  criteria: string;
  active: boolean;
  /** Number of members who currently hold this badge. */
  holders: number;
}

/** A badge as held by one member (for the user panel). */
export interface UserBadge {
  badgeId: string;
  slug: string;
  name: string;
  icon: string;
  awardedAt: string;
}
