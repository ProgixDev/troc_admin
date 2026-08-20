import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-10">
      <div className="card w-full max-w-[420px] p-6 text-center sm:p-8">
        <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-blue-soft text-navy">
          <Compass strokeWidth={1.6} className="size-5" />
        </span>
        <h1 className="num mt-4 font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-ink">
          404
        </h1>
        <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
          Cette page n&apos;existe pas dans l&apos;espace d&apos;administration.
        </p>
        <Button asChild variant="primary" className="mt-5">
          <Link href="/">Retour à la vue d&apos;ensemble</Link>
        </Button>
      </div>
    </div>
  );
}
