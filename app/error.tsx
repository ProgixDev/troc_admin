"use client";

import { RefreshCw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Route-level boundary. Without it a runtime error in any page renders as a
 * bare white screen — the failure must always be visible and recoverable.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-10">
      <div className="card w-full max-w-[440px] p-6 text-center sm:p-8">
        <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-negative/[0.08] text-negative">
          <TriangleAlert strokeWidth={1.6} className="size-5" />
        </span>
        <h1 className="mt-4 font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">
          Cette section n&apos;a pas pu s&apos;afficher
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Une erreur est survenue pendant le rendu. Vous pouvez réessayer sans quitter
          l&apos;administration.
        </p>
        {error.message && (
          <p className="num mt-4 break-words rounded-xl bg-panel p-3 text-left text-[12px] leading-relaxed text-muted">
            {error.message}
          </p>
        )}
        <div className="mt-5 flex justify-center gap-2">
          <Button variant="secondary" onClick={() => window.location.reload()}>
            Recharger la page
          </Button>
          <Button variant="primary" onClick={reset}>
            <RefreshCw strokeWidth={1.6} />
            Réessayer
          </Button>
        </div>
      </div>
    </div>
  );
}
