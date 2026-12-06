import { supabase } from "@/lib/supabase/client";
import type { Enums, Json } from "@/lib/supabase/database.types";

type JsonValue = NonNullable<Json>;
import type { AdminProfile, ModerationRules, NotificationPreference } from "./model";
import { DEFAULT_MODERATION_RULES, DEFAULT_NOTIFICATION_PREFERENCES } from "./model";

export interface SettingsPayload {
  profile: AdminProfile;
  notifications: NotificationPreference[];
  moderation: ModerationRules;
}

export const settingsApi = {
  load: async (): Promise<SettingsPayload> => {
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id;

    const [{ data: admin }, { data: rows }] = await Promise.all([
      uid
        ? supabase.from("admins").select("name, role").eq("user_id", uid).maybeSingle()
        : Promise.resolve({ data: null }),
      supabase.from("admin_settings").select("key, value"),
    ]);

    const byKey = new Map((rows ?? []).map((row) => [row.key, row.value]));

    return {
      profile: {
        name: admin?.name || auth.user?.email || "",
        email: auth.user?.email ?? "",
        role: admin?.role ?? "moderator",
      },
      notifications:
        (byKey.get("notification_prefs") as unknown as NotificationPreference[] | undefined) ??
        DEFAULT_NOTIFICATION_PREFERENCES,
      moderation:
        (byKey.get("moderation_rules") as unknown as ModerationRules | undefined) ??
        DEFAULT_MODERATION_RULES,
    };
  },

  save: async (payload: {
    profile: AdminProfile;
    notifications: NotificationPreference[];
    moderation: ModerationRules;
  }): Promise<void> => {
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id;

    const prefs = await supabase
      .from("admin_settings")
      .upsert({ key: "notification_prefs", value: payload.notifications as unknown as JsonValue });
    if (prefs.error) throw prefs.error;

    const rules = await supabase
      .from("admin_settings")
      .upsert({ key: "moderation_rules", value: payload.moderation as unknown as JsonValue });
    if (rules.error) throw rules.error;

    if (uid) {
      const admin = await supabase
        .from("admins")
        .update({
          name: payload.profile.name,
          role: payload.profile.role as Enums<"admin_role">,
        })
        .eq("user_id", uid);
      if (admin.error) throw admin.error;
    }
  },
};
