"use client";

import { useEffect, useState } from "react";
import type { Transition } from "framer-motion";

/** Spring used by every panel/pill entrance. Transform + opacity only. */
export const spring: Transition = { type: "spring", stiffness: 420, damping: 38, mass: 0.9 };
export const softSpring: Transition = { type: "spring", stiffness: 260, damping: 30 };
export const ease = [0.22, 1, 0.36, 1] as const;

/** Live subscription to the OS reduced-motion preference. */
export function useReducedMotionPref() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduced;
}

/** Fade + slight vertical shift — the shared page-transition signature. */
export const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

/** Staggered list entrance used by feeds, tables and card grids. */
export const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.04 } },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};
