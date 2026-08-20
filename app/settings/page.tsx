"use client";

import * as React from "react";
import { Bell, ShieldAlert, SlidersHorizontal, UserCog } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

interface Preference {
  id: string;
  label: string;
  hint: string;
  value: boolean;
}

export default function SettingsPage() {
  const { toast } = useToast();

  const [profile, setProfile] = React.useState({
    name: "Sonia Amrani",
    email: "sonia.amrani@troctravail.fr",
    role: "super-admin",
  });

  const [notifications, setNotifications] = React.useState<Preference[]>([
    {
      id: "disputes",
      label: "Nouveau litige",
      hint: "Alerte immédiate dès qu'un membre signale un profil ou une annonce.",
      value: true,
    },
    {
      id: "reports",
      label: "Seuil de signalements atteint",
      hint: "Notification quand une annonce dépasse le seuil de suspension automatique.",
      value: true,
    },
    {
      id: "digest",
      label: "Résumé quotidien",
      hint: "Un e-mail chaque matin avec les indicateurs de la veille.",
      value: false,
    },
  ]);

  const [moderation, setModeration] = React.useState({
    threshold: "3",
    retention: "12",
    autoSuspend: true,
  });

  const save = () => toast({ title: "Réglages enregistrés", description: "Appliqués à tout l'espace d'administration." });

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Réglages"
        description="Profil administrateur, alertes et règles de modération automatique."
        actions={
          <Button variant="primary" onClick={save}>
            Enregistrer
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <section className="card p-5 sm:p-6 xl:col-span-2">
          <header className="flex items-center gap-2.5">
            <UserCog strokeWidth={1.6} className="size-[18px] text-navy" />
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
              Profil administrateur
            </h2>
          </header>

          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-black/[0.06] bg-panel p-4">
            <Avatar name={profile.name} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-medium text-ink">{profile.name}</p>
              <p className="truncate text-[12.5px] text-muted">{profile.email}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nom affiché">
              <Input
                value={profile.name}
                onChange={(event) => setProfile({ ...profile, name: event.target.value })}
              />
            </Field>
            <Field label="Adresse e-mail">
              <Input
                type="email"
                value={profile.email}
                onChange={(event) => setProfile({ ...profile, email: event.target.value })}
              />
            </Field>
            <Field label="Rôle" className="sm:col-span-2">
              <Select
                value={profile.role}
                onValueChange={(role) => setProfile({ ...profile, role })}
                options={[
                  { value: "super-admin", label: "Super-admin — accès complet" },
                  { value: "moderator", label: "Modérateur — annonces et litiges" },
                  { value: "analyst", label: "Analyste — lecture seule" },
                ]}
                ariaLabel="Rôle"
              />
            </Field>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <header className="flex items-center gap-2.5">
            <Bell strokeWidth={1.6} className="size-[18px] text-navy" />
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
              Notifications
            </h2>
          </header>

          <ul className="mt-5 space-y-3">
            {notifications.map((preference) => (
              <li
                key={preference.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-black/[0.06] bg-page p-4"
              >
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-ink">{preference.label}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">{preference.hint}</p>
                </div>
                <Switch
                  checked={preference.value}
                  ariaLabel={preference.label}
                  onCheckedChange={(value) =>
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === preference.id ? { ...item, value } : item)),
                    )
                  }
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5 sm:p-6 xl:col-span-3">
          <header className="flex items-center gap-2.5">
            <ShieldAlert strokeWidth={1.6} className="size-[18px] text-navy" />
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
              Règles de modération
            </h2>
          </header>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Field
              label="Seuil de signalements"
              hint="Nombre de signalements avant mise en file de modération."
            >
              <Input
                type="number"
                min={1}
                inputMode="numeric"
                value={moderation.threshold}
                onChange={(event) => setModeration({ ...moderation, threshold: event.target.value })}
                className="num"
              />
            </Field>

            <Field label="Conservation des conversations" hint="En mois, pour les litiges clos.">
              <Input
                type="number"
                min={1}
                inputMode="numeric"
                value={moderation.retention}
                onChange={(event) => setModeration({ ...moderation, retention: event.target.value })}
                className="num"
              />
            </Field>

            <div className="flex items-start justify-between gap-3 rounded-2xl border border-black/[0.06] bg-panel p-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
                  <SlidersHorizontal strokeWidth={1.6} className="size-4 text-faint" />
                  Suspension automatique
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Suspend l&apos;annonce dès que le seuil est atteint, en attendant une décision humaine.
                </p>
              </div>
              <Switch
                checked={moderation.autoSuspend}
                ariaLabel="Suspension automatique"
                onCheckedChange={(autoSuspend) => setModeration({ ...moderation, autoSuspend })}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
