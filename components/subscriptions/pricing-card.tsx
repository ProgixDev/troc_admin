"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

import type { PricingPlan } from "@/lib/types";
import { cn, formatNumber, formatPrice } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";

import { Button } from "@/components/ui/button";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";

/** Inline-editable price card. Saving never reloads the page. */
export function PricingCard({
  plan,
  featured,
  onSave,
}: {
  plan: PricingPlan;
  featured?: boolean;
  onSave: (next: PricingPlan) => void;
}) {
  const [draft, setDraft] = React.useState(plan);
  const [price, setPrice] = React.useState(() => plan.price.toFixed(2).replace(".", ","));
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    setDraft(plan);
    setPrice(plan.price.toFixed(2).replace(".", ","));
  }, [plan]);

  const dirty =
    draft.price !== plan.price ||
    draft.trialDays !== plan.trialDays ||
    draft.freeListings !== plan.freeListings ||
    draft.active !== plan.active;

  const save = () => {
    onSave(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const monthlyEquivalent = plan.id === "annual" ? draft.price / 12 : draft.price;

  return (
    <section
      className={cn(
        "enter card relative flex flex-col p-5 transition-[transform,box-shadow] duration-200 ease-brand will-change-transform hover:-translate-y-0.5 hover:shadow-lift sm:p-6",
        featured && "ring-1 ring-inset ring-orange/25",
      )}
    >
      {featured && (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-orange-soft px-2.5 py-1 text-[11.5px] font-medium text-orange-dark sm:right-6 sm:top-6">
          <Sparkles strokeWidth={1.7} className="size-3.5" />
          Le plus choisi
        </span>
      )}

      <header>
        <p className="text-[12px] font-medium uppercase tracking-[0.09em] text-faint">
          Abonnement {plan.label.toLowerCase()}
        </p>
        <div className="mt-3 flex items-end gap-2">
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              value={price}
              onChange={(event) => {
                const raw = event.target.value.replace(/[^0-9.,]/g, "");
                setPrice(raw);
                setDraft({ ...draft, price: Number(raw.replace(",", ".")) || 0 });
              }}
              onBlur={() => setPrice(draft.price.toFixed(2).replace(".", ","))}
              aria-label={`Prix ${plan.label.toLowerCase()}`}
              className="num focus-ring h-[52px] w-[150px] rounded-2xl border border-black/[0.06] bg-panel px-3.5 pr-10 text-[30px] font-semibold tracking-[-0.03em] text-ink transition-colors duration-150 hover:border-black/[0.1] focus-visible:border-navy/30"
            />
            <span className="num pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[20px] font-medium text-faint">
              €
            </span>
          </div>
          <span className="pb-3 text-[14px] text-muted">/ {plan.period}</span>
        </div>
        {plan.id === "annual" && (
          <p className="num mt-2 text-[12.5px] text-muted">
            soit {formatPrice(monthlyEquivalent)} par mois
          </p>
        )}
      </header>

      <dl className="mb-5 mt-5 space-y-2.5">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-page px-3.5 py-2.5">
          <dt className="text-[13px] text-muted">Jours d&apos;essai offerts</dt>
          <dd>
            <input
              type="number"
              min={0}
              inputMode="numeric"
              value={draft.trialDays}
              onChange={(event) => setDraft({ ...draft, trialDays: Number(event.target.value) })}
              aria-label="Jours d'essai"
              className="num focus-ring h-8 w-16 rounded-lg border border-black/[0.06] bg-panel px-2 text-center text-[13.5px] font-semibold text-ink transition-colors duration-150 focus-visible:border-navy/30 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-page px-3.5 py-2.5">
          <dt className="text-[13px] text-muted">Annonces gratuites</dt>
          <dd>
            <input
              type="number"
              min={0}
              inputMode="numeric"
              value={draft.freeListings}
              onChange={(event) => setDraft({ ...draft, freeListings: Number(event.target.value) })}
              aria-label="Annonces gratuites"
              className="num focus-ring h-8 w-16 rounded-lg border border-black/[0.06] bg-panel px-2 text-center text-[13.5px] font-semibold text-ink transition-colors duration-150 focus-visible:border-navy/30 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-page px-3.5 py-2.5">
          <dt className="text-[13px] text-muted">Plan proposé dans l&apos;app</dt>
          <dd>
            <Switch
              checked={draft.active}
              onCheckedChange={(checked) => setDraft({ ...draft, active: checked })}
              ariaLabel="Activer le plan"
            />
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-black/[0.06] pt-5">
        <p className="text-[12.5px] text-muted">
          <span className="num font-semibold text-ink">{formatNumber(plan.subscribers)}</span> abonnés
        </p>

        <Button variant="primary" onClick={save} disabled={!dirty && !saved} className="min-w-[130px]">
          <AnimatePresence mode="wait" initial={false}>
            {saved ? (
              <motion.span
                key="saved"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={spring}
                className="inline-flex items-center gap-2"
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-[18px]"
                  initial={false}
                  aria-hidden
                >
                  <motion.path
                    d="M5 12.5 10 17.5 19 7"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, ease }}
                  />
                </motion.svg>
                Enregistré
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15, ease }}
              >
                <Check strokeWidth={1.8} className="mr-2 inline size-[18px] align-[-3px]" />
                Enregistrer
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </section>
  );
}

export function PricingCardSkeleton() {
  return (
    <div className="card p-5 sm:p-6">
      <SkeletonShimmer className="h-2.5 w-32" />
      <SkeletonShimmer className="mt-3.5 h-[52px] w-[150px] rounded-2xl" />
      <div className="mt-5 space-y-2.5">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonShimmer key={index} className="h-[46px] rounded-xl" />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-5">
        <SkeletonShimmer className="h-2.5 w-24" />
        <SkeletonShimmer className="h-10 w-[130px] rounded-xl" />
      </div>
    </div>
  );
}
