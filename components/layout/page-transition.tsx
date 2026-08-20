"use client";

import { usePathname } from "next/navigation";

/**
 * Soft crossfade + slight vertical shift between dashboard sections.
 *
 * Deliberately NOT `AnimatePresence mode="wait"`: that holds the incoming page
 * out of the DOM until the outgoing one finishes exiting, and a transition that
 * never completes (tab restored from bfcache, interrupted rAF loop) leaves a
 * blank white screen. Re-keying a CSS animation on the pathname has no such
 * failure mode — the animation's end state is the element's natural state.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="enter">
      {children}
    </div>
  );
}
