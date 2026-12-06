"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

import type { BoostPackage } from "@/domain";
import { formatDecimal } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";

import { Button } from "@/components/ui/button";
import { SkeletonShimmer } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";

/** Inline-editable boost pack price. Mirrors `PricingCard`. */
export function BoostPackageCard({
  pkg,
  onSave,
}: {
  pkg: BoostPackage;
  onSave: (next: BoostPackage) => void;
}) {
  const [draft, setDraft] = React.useState(pkg);
  const [price, setPrice] = React.useState(() => formatDecimal(pkg.price, 2));
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    setDraft(pkg);
    setPrice(formatDecimal(pkg.price, 2));
  }, [pkg]);

  const dirty = draft.price !== pkg.price || draft.active !== pkg.active;

  const save = () => {
    onSave(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <section className="enter card relative flex flex-col p-5 transition-[transform,box-shadow] duration-200 ease-brand will-change-transform hover:-translate-y-0.5 hover:shadow-lift sm:p-6">
      <header className="flex items-center gap-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark">
          <Zap strokeWidth={1.7} className="size-4" />
        </span>
        <p className="text-[12px] font-medium uppercase tracking-[0.09em] text-faint">
          Boost {pkg.label}
        </p>
      </header>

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
            onBlur={() => setPrice(formatDecimal(draft.price, 2))}
            aria-label={`Prix boost ${pkg.label}`}
            className="num focus-ring h-[52px] w-[130px] rounded-2xl border border-black/[0.06] bg-panel px-3.5 pr-10 text-[28px] font-semibold tracking-[-0.03em] text-ink transition-colors duration-150 hover:border-black/[0.1] focus-visible:border-navy/30"
          />
          <span className="num pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[18px] font-medium text-faint">
            €
          </span>
        </div>
        <span className="pb-3 text-[14px] text-muted">/ {pkg.durationHours} h</span>
      </div>

      <div className="mb-5 mt-5 flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-page px-3.5 py-2.5">
        <p className="text-[13px] text-muted">Proposé dans l&apos;app</p>
        <Switch
          checked={draft.active}
          onCheckedChange={(checked) => setDraft({ ...draft, active: checked })}
          ariaLabel={`Activer le pack ${pkg.label}`}
        />
      </div>

      <Button
        variant="primary"
        onClick={save}
        disabled={!dirty && !saved}
        className="mt-auto w-full"
      >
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
              <motion.svg viewBox="0 0 24 24" fill="none" className="size-[18px]" aria-hidden>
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
    </section>
  );
}

export function BoostPackageCardSkeleton() {
  return (
    <div className="card p-5 sm:p-6">
      <SkeletonShimmer className="h-2.5 w-28" />
      <SkeletonShimmer className="mt-3.5 h-[52px] w-[130px] rounded-2xl" />
      <SkeletonShimmer className="mt-5 h-[46px] rounded-xl" />
      <SkeletonShimmer className="mt-3 h-10 w-full rounded-xl" />
    </div>
  );
}
