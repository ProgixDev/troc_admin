import * as React from "react";

import { cn } from "@/lib/utils";

type Tone = "positive" | "warning" | "negative" | "brand" | "neutral" | "accent";

const tones: Record<Tone, string> = {
  positive: "bg-positive/[0.10] text-positive",
  warning: "bg-warning/[0.12] text-warning",
  negative: "bg-negative/[0.10] text-negative",
  brand: "bg-blue-soft text-navy",
  accent: "bg-orange-soft text-orange-dark",
  neutral: "bg-black/[0.045] text-muted",
};

const labels: Record<string, { label: string; tone: Tone }> = {
  active: { label: "Actif", tone: "positive" },
  pending: { label: "En attente", tone: "warning" },
  suspended: { label: "Suspendu", tone: "negative" },
  traded: { label: "Troqué", tone: "brand" },
  rejected: { label: "Refusée", tone: "negative" },
  approved: { label: "Acceptée", tone: "positive" },
  open: { label: "Ouvert", tone: "negative" },
  reviewing: { label: "En cours", tone: "warning" },
  resolved: { label: "Résolu", tone: "positive" },
  dismissed: { label: "Classé", tone: "neutral" },
  premium: { label: "Premium", tone: "accent" },
  freemium: { label: "Freemium", tone: "neutral" },
  service: { label: "Service", tone: "brand" },
  object: { label: "Objet", tone: "accent" },
  high: { label: "Élevée", tone: "negative" },
  medium: { label: "Moyenne", tone: "warning" },
  low: { label: "Faible", tone: "neutral" },
};

export function StatusPill({
  status,
  className,
  dot = true,
}: {
  status: string;
  className?: string;
  dot?: boolean;
}) {
  const entry = labels[status] ?? { label: status, tone: "neutral" as Tone };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium leading-none",
        tones[entry.tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current opacity-70" />}
      {entry.label}
    </span>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
