import { supabase } from "@/lib/supabase/client";
import type { Badge, UserBadge } from "@/domain";
import { slugify, type BadgeInput } from "./model";

export const badgesApi = {
  list: async (): Promise<Badge[]> => {
    const { data, error } = await supabase.rpc("admin_badges");
    if (error) throw error;
    return (data as unknown as Badge[]) ?? [];
  },

  create: async (input: BadgeInput): Promise<void> => {
    const base = slugify(input.name) || "badge";

    const { data: maxRow } = await supabase
      .from("badges")
      .select("position")
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();

    const { error } = await supabase.from("badges").insert({
      slug: `${base}-${Date.now().toString(36)}`,
      name: input.name.trim(),
      description: input.description.trim(),
      icon: input.icon,
      criteria: input.criteria.trim(),
      active: input.active,
      position: (maxRow?.position ?? -1) + 1,
    });
    if (error) throw error;
  },

  update: async (id: string, input: BadgeInput): Promise<void> => {
    const { error } = await supabase
      .from("badges")
      .update({
        name: input.name.trim(),
        description: input.description.trim(),
        icon: input.icon,
        criteria: input.criteria.trim(),
        active: input.active,
      })
      .eq("id", id);
    if (error) throw error;
  },

  setActive: async (id: string, active: boolean): Promise<void> => {
    const { error } = await supabase.from("badges").update({ active }).eq("id", id);
    if (error) throw error;
  },

  remove: async (id: string): Promise<void> => {
    const { error } = await supabase.from("badges").delete().eq("id", id);
    if (error) throw error;
  },

  /** Badges held by one member, for the user panel. */
  listForUser: async (userId: string): Promise<UserBadge[]> => {
    const { data, error } = await supabase
      .from("user_badges")
      .select("badge_id, awarded_at, badges(slug, name, icon)")
      .eq("user_id", userId)
      .order("awarded_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => {
      const badge = (row.badges ?? {}) as { slug?: string; name?: string; icon?: string };
      return {
        badgeId: row.badge_id as string,
        slug: badge.slug ?? "",
        name: badge.name ?? "",
        icon: badge.icon ?? "trophy",
        awardedAt: row.awarded_at as string,
      };
    });
  },

  assign: async (userId: string, badgeId: string): Promise<void> => {
    const { data: auth } = await supabase.auth.getUser();
    const { error } = await supabase.from("user_badges").insert({
      user_id: userId,
      badge_id: badgeId,
      awarded_by: auth.user?.id ?? null,
    });
    if (error) throw error;
  },

  unassign: async (userId: string, badgeId: string): Promise<void> => {
    const { error } = await supabase
      .from("user_badges")
      .delete()
      .eq("user_id", userId)
      .eq("badge_id", badgeId);
    if (error) throw error;
  },
};
