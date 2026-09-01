"use client";

import * as React from "react";

import { useToast } from "@/components/ui/toast";
import { settingsApi } from "./api";
import {
  DEFAULT_ADMIN_PROFILE,
  DEFAULT_MODERATION_RULES,
  DEFAULT_NOTIFICATION_PREFERENCES,
  type AdminProfile,
  type ModerationRules,
  type NotificationPreference,
} from "./model";

export function useSettings() {
  const { toast } = useToast();

  const [loading, setLoading] = React.useState(true);
  const [profile, setProfile] = React.useState<AdminProfile>(DEFAULT_ADMIN_PROFILE);
  const [notifications, setNotifications] = React.useState<NotificationPreference[]>(
    DEFAULT_NOTIFICATION_PREFERENCES,
  );
  const [moderation, setModeration] = React.useState<ModerationRules>(DEFAULT_MODERATION_RULES);

  React.useEffect(() => {
    let alive = true;
    settingsApi
      .load()
      .then((payload) => {
        if (!alive) return;
        setProfile(payload.profile);
        setNotifications(payload.notifications);
        setModeration(payload.moderation);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const patchProfile = React.useCallback(
    (patch: Partial<AdminProfile>) => setProfile((prev) => ({ ...prev, ...patch })),
    [],
  );

  const patchModeration = React.useCallback(
    (patch: Partial<ModerationRules>) => setModeration((prev) => ({ ...prev, ...patch })),
    [],
  );

  const toggleNotification = React.useCallback((id: string, value: boolean) => {
    setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, value } : item)));
  }, []);

  const save = React.useCallback(async () => {
    try {
      await settingsApi.save({ profile, notifications, moderation });
      toast({
        title: "Réglages enregistrés",
        description: "Appliqués à tout l'espace d'administration.",
      });
    } catch {
      toast({ title: "Enregistrement impossible", tone: "warning" });
    }
  }, [profile, notifications, moderation, toast]);

  return {
    loading,
    profile,
    patchProfile,
    notifications,
    toggleNotification,
    moderation,
    patchModeration,
    save,
  };
}
