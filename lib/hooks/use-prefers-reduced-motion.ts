"use client";

import { useMediaQuery } from "./use-media-query";

/** Live subscription to the OS "reduce motion" accessibility preference. */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
